import type { Config } from 'tailwindcss'
// line-clamp plugin is built-in since Tailwind CSS v3.3

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      rotate: {
        '1': '1deg',
        '2': '2deg',
      },
      colors: {
        sanguine: {
          500: '#DC2626',
          600: '#B91C1C',
        },
        // Convenience aliases — Tailwind already includes these, but
        // keep them explicit for clarity in this design system.
        red: {
          900: '#7f1d1d',
          800: '#991b1b',
        },
        amber: {
          300: '#fcd34d',
          400: '#fbbf24',
        },
        neutral: {
          900: '#171717',
          800: '#262626',
          700: '#404040',
          600: '#525252',
        },
      },
      fontFamily: {
        mono: ["Courier New", "Courier", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "monospace"],
      },
      boxShadow: {
        'paper': '0 4px 10px rgba(0,0,0,0.3)',
        'paper-lg': '0 10px 25px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}

export default config
