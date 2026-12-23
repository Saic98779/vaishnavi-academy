/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        marigold: '#F2B01E',
        maroon:   { DEFAULT: '#7A1022', dark: '#5E0C1A' },
        ink:      '#1B1B1F',
        muted:    '#55555F',
        surface:  '#F4F4F6',
        border:   '#E5E5EA',
      },
      fontFamily: {
        heading:    ['"Anek Latin"', 'system-ui', 'sans-serif'],
        sans:       ['Inter', 'system-ui', 'sans-serif'],
        // Legacy keys used by some existing components
        body:       ['Inter', 'system-ui', 'sans-serif'],
        serif:      ['"Anek Latin"', 'Georgia', 'sans-serif'],
        devanagari: ['"Anek Devanagari"', 'sans-serif'],
        telugu:     ['"Anek Telugu"', 'sans-serif'],
      },
      maxWidth: {
        content: '1240px',
      },
      boxShadow: {
        menu:  '0 8px 24px rgba(0,0,0,0.12)',
        popup: '0 24px 64px rgba(0,0,0,0.18)',
      },
    },
  },
  plugins: [],
}
