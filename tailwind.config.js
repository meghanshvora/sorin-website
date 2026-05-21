/** @type {import('tailwindcss').Config} */
export default {
  corePlugins: {
    // Webflow export ships its own base typography + normalize; keep utilities/components.
    preflight: false,
  },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sorin: {
          main: '#0f3063',
          white: '#ffffff',
          'menu-bg': '#f7f7f4',
        },
      },
      fontFamily: {
        mohave: ['Mohave', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '105rem',
      },
      borderRadius: {
        'nav-pill': '3rem',
      },
    },
  },
  // Omit @tailwindcss/typography: `prose` utilities fight Webflow `w-richtext` (use `w-richtext` in markup).
  plugins: [],
}
