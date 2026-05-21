/** True if `text` appears to contain HTML tags (for choosing dSIH vs plain React children). */
export function looksLikeHtmlMarkup(text: string): boolean {
  return /<[a-z][\s/>]/i.test(text)
}
