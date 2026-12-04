/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Nunito"', '"Varela Round"', 'system-ui', 'sans-serif'],
        display: ['"Varela Round"', '"Nunito"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        smoke: 'rgb(var(--ea-smoke) / <alpha-value>)',
        silver: 'rgb(var(--ea-silver) / <alpha-value>)',
        marigold: 'rgb(var(--ea-marigold) / <alpha-value>)',
        'marigold-hover': 'rgb(var(--ea-marigold-hover) / <alpha-value>)',
        'slate-nav': 'rgb(var(--ea-slate) / <alpha-value>)',
        anthracite: 'rgb(var(--ea-anthracite) / <alpha-value>)',
        surface: 'rgb(var(--ea-surface) / <alpha-value>)',
        brand: {
          50: 'rgb(var(--ea-smoke) / <alpha-value>)',
          100: 'rgb(var(--ea-smoke-deep) / <alpha-value>)',
          400: 'rgb(var(--ea-marigold) / <alpha-value>)',
          500: 'rgb(var(--ea-marigold) / <alpha-value>)',
          600: 'rgb(var(--ea-marigold-hover) / <alpha-value>)',
          700: 'rgb(var(--ea-anthracite) / <alpha-value>)',
        },
        slate: {
          50: 'rgb(var(--ea-smoke) / <alpha-value>)',
          100: 'rgb(var(--ea-smoke-deep) / <alpha-value>)',
          200: 'rgb(var(--ea-silver) / <alpha-value>)',
          300: 'rgb(var(--ea-silver) / <alpha-value>)',
          400: 'rgb(var(--ea-slate) / <alpha-value>)',
          500: 'rgb(var(--ea-slate) / <alpha-value>)',
          600: 'rgb(var(--ea-slate) / <alpha-value>)',
          700: 'rgb(var(--ea-anthracite) / <alpha-value>)',
          800: 'rgb(var(--ea-anthracite) / <alpha-value>)',
          900: 'rgb(var(--ea-anthracite) / <alpha-value>)',
        },
      },
      boxShadow: {
        'ea-sm': '0 2px 6px rgba(34, 44, 53, 0.06)',
        'ea-md': '0 8px 24px rgba(34, 44, 53, 0.09)',
        'ea-lg': '0 16px 36px rgba(34, 44, 53, 0.14)',
      },
    },
  },
  plugins: [],
};
