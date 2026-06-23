import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Light & Clean — bright ivory, sharp black, deep gold accent
        ink: '#17130E', // near-black: text, black buttons, footer
        cocoa: '#221C15', // dark band (newsletter / alt dark surfaces)
        ivory: '#FCFAF6', // page background (bright)
        sand: '#F3EEE4', // light alt section / subtle panel
        line: '#E7E0D1', // light borders
        gold: '#A9842B', // deep gold accent (readable on white)
        goldDark: '#8A6B1F', // accent hover
        muted: '#6E6456', // secondary text on light
        oud: '#7A5733', // bronze secondary
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      maxWidth: { container: '80rem' },
      boxShadow: {
        card: '0 1px 2px 0 rgba(23,19,14,0.04), 0 18px 40px -28px rgba(23,19,14,0.35)',
        gold: '0 12px 30px -14px rgba(169,132,43,0.55)',
      },
    },
  },
  plugins: [],
} satisfies Config;
