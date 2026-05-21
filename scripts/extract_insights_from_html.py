#!/usr/bin/env python3
"""Extract insight articles from mirrored Webflow HTML into JSON + Markdown."""

from __future__ import annotations

import json
import re
from pathlib import Path

from bs4 import BeautifulSoup
from markdownify import markdownify as html_to_md

ROOT = Path(__file__).resolve().parents[2]
INSIGHTS_HTML = ROOT / "insights"
OUT_JSON = ROOT / "sorin-investments" / "src" / "data" / "insights.json"
OUT_MD_DIR = ROOT / "sorin-investments" / "src" / "content" / "insights"


def parse_published(raw: str | None) -> str | None:
    if not raw:
        return None
    raw = raw.strip()
    m = re.match(r"^(\d{1,2})/(\d{1,2})/(\d{2,4})$", raw)
    if not m:
        return raw
    d, mo, y = int(m.group(1)), int(m.group(2)), int(m.group(3))
    if y < 100:
        y += 2000
    return f"{y:04d}-{mo:02d}-{d:02d}"


def infer_category(slug: str, title: str) -> str:
    s, t = slug.lower(), title.lower()
    if title.startswith("Reports by Sorin") or s.startswith("reports-by-sorin"):
        return "Reports by Sorin"
    if "sorin sentinel" in t or ("newsletter" in t and "sentinel" in s):
        return "Newsletter"
    if s.endswith("-thesis") or (t.rstrip().endswith("thesis") and "reports by sorin" not in t):
        return "Thesis"
    if s.startswith("why-we-invested") or s.startswith("our-thesis-on-investment"):
        return "Portfolio"
    return "Insights"


def strip_title_suffix(title: str) -> str:
    return re.sub(r"\s*-\s*Sorin Investments\s*$", "", title, flags=re.I).strip()


def extract_published_from_dl(soup: BeautifulSoup) -> str | None:
    dl = soup.select_one("dl.post_meta")
    if not dl:
        return None
    for item in dl.select(".insight_meta-item"):
        dt = item.find("dt")
        if not dt:
            continue
        label = dt.get_text(strip=True).lower()
        if label != "published":
            continue
        dd = item.find("dd")
        if dd:
            return parse_published(dd.get_text(strip=True))
    return None


def prepare_body_clone(body_el) -> BeautifulSoup:
    """Clone article body; replace iframes with link paragraphs for markdownify."""
    clone = BeautifulSoup(str(body_el), "html.parser")
    root = clone.find()
    if not root:
        return clone
    for iframe in list(root.find_all("iframe")):
        src = (iframe.get("src") or "").strip()
        a = clone.new_tag("a", href=src or "#")
        a.string = "View PDF document" if "pdf" in src.lower() else "View embedded content"
        p = clone.new_tag("p")
        p.append(a)
        iframe.replace_with(p)
    for tag in list(root.find_all(["script", "style"])):
        tag.decompose()
    return clone


def body_inner_html_to_markdown(prepared_root) -> str:
    if not prepared_root or not prepared_root.find():
        return ""
    root = prepared_root.find()
    md = html_to_md(
        str(root),
        heading_style="ATX",
        bullets="-",
        strip=["script", "style"],
    )
    md = re.sub(r"\n{3,}", "\n\n", md).strip()
    return md


def plain_from_markdown(md: str) -> str:
    """Turn common Markdown patterns into plain text for excerpts."""
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", md)
    s = re.sub(r"!\[([^\]]*)\]\([^)]+\)", r"\1", s)
    s = re.sub(r"[#>*_`]+", " ", s)
    return s


def excerpt_from_text(text: str, limit: int = 200) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return text
    return text[: limit - 1].rstrip() + "…"


def process_file(path: Path) -> tuple[dict, str, str]:
    raw = path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(raw, "html.parser")
    html_root = soup.find("html")
    slug = (html_root.get("data-wf-item-slug") if html_root else None) or path.stem

    title_el = soup.select_one("h1#main-content-start") or soup.find("title")
    title = strip_title_suffix(title_el.get_text(strip=True) if title_el else slug)

    og = soup.find("meta", property="og:title")
    if og and og.get("content"):
        title = strip_title_suffix(og["content"].strip())

    category = infer_category(slug, title)

    cover = None
    header = soup.select_one("section.section_header_insight")
    if header:
        img = header.select_one("img.image-absolute-background") or header.find("img")
        if img and img.get("src"):
            cover = img["src"]

    if not cover:
        og_img = soup.find("meta", property="og:image")
        if og_img and og_img.get("content"):
            cover = og_img["content"].strip()

    published_at = extract_published_from_dl(soup)

    body_el = soup.select_one("div.text-rich-text-insight.w-richtext")
    if not body_el:
        body_el = soup.select_one("div.content_wrap div.w-richtext")

    plain_for_excerpt = ""
    body_html_fragment = ""
    md_body = ""

    if body_el:
        for noise in body_el.find_all(["script", "style"]):
            noise.decompose()
        body_html_fragment = "".join(str(c) for c in body_el.children).strip()
        plain_for_excerpt = body_el.get_text(separator=" ", strip=True)
        prep = prepare_body_clone(body_el)
        md_body = body_inner_html_to_markdown(prep)

    meta_desc = soup.find("meta", attrs={"name": "description"})
    desc = (meta_desc.get("content") or "").strip() if meta_desc else ""

    if not md_body.strip():
        if cover:
            md_body = f"![{title}]({cover})\n\n"
        md_body += (
            "_This page was exported without article HTML in the static mirror "
            "(common for gated PDF reports). See the live Sorin site for the full asset._"
        )

    if not plain_for_excerpt or len(plain_for_excerpt) < 20:
        plain_for_excerpt = desc or plain_for_excerpt or title
    if len(plain_for_excerpt) < 20:
        plain_for_excerpt = plain_from_markdown(md_body)
        plain_for_excerpt = re.sub(r"\s+", " ", plain_for_excerpt).strip() or plain_for_excerpt

    excerpt = excerpt_from_text(plain_from_markdown(plain_for_excerpt))

    meta = {
        "slug": slug,
        "title": title,
        "category": category,
        "excerpt": excerpt,
        "coverImage": cover,
        "publishedAt": published_at,
    }
    meta = {k: v for k, v in meta.items() if v is not None}

    return meta, md_body, body_html_fragment


def yaml_frontmatter(meta: dict) -> str:
    """Emit stable frontmatter: JSON-style quoted strings avoid broken URLs and wrapped excerpts."""
    lines: list[str] = []
    for k, v in meta.items():
        if v is None:
            continue
        if isinstance(v, str):
            lines.append(f"{k}: {json.dumps(v, ensure_ascii=False)}")
        elif isinstance(v, bool):
            lines.append(f"{k}: {'true' if v else 'false'}")
        else:
            lines.append(f"{k}: {json.dumps(v, ensure_ascii=False)}")
    return "\n".join(lines)


def main() -> None:
    files = sorted(INSIGHTS_HTML.glob("*.html"))
    if not files:
        raise SystemExit(f"No HTML under {INSIGHTS_HTML}")

    OUT_MD_DIR.mkdir(parents=True, exist_ok=True)
    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)

    metas: list[dict] = []
    for path in files:
        meta, md_body, body_html = process_file(path)
        metas.append(meta)

        fm = yaml_frontmatter(meta)
        md_path = OUT_MD_DIR / f"{meta['slug']}.md"
        md_path.write_text(f"---\n{fm}\n---\n\n{md_body}\n", encoding="utf-8")

        # Optional: keep bodyHtml alongside for debugging (not written to JSON per spec)

    OUT_JSON.write_text(json.dumps(metas, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {len(metas)} entries to {OUT_JSON}")
    print(f"Wrote {len(metas)} markdown files under {OUT_MD_DIR}")


if __name__ == "__main__":
    main()
