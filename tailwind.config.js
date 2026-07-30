/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './projects/showcase/src/**/*.{html,ts}',
    './projects/ui-components/src/**/*.{html,ts}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'var(--shk-primary-50)',
          100: 'var(--shk-primary-100)',
          200: 'var(--shk-primary-200)',
          300: 'var(--shk-primary-300)',
          400: 'var(--shk-primary-400)',
          500: 'var(--shk-primary-500)',
          600: 'var(--shk-primary-600)',
          700: 'var(--shk-primary-700)',
          800: 'var(--shk-primary-800)',
          900: 'var(--shk-primary-900)',
          950: 'var(--shk-primary-950)',
        },
      },
    },
  },
  plugins: [],
};