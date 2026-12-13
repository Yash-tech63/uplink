/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          charcoal: '#171717',
          ink: '#222222',
          offwhite: '#F5F2EA',
          surface: '#EDE9DF',
          gold: '#D6A84B',
          'gold-bright': '#E2BA64',
          'gold-deep': '#A87C24',
          'gold-soft': '#FBF4E4',
          muted: '#595854',
          subtle: '#787670',
          border: '#E7E5E0',
          'border-strong': '#D5D2CA',
        },
      },
      fontFamily: {
        display: ['var(--font-manrope)', 'sans-serif'],
        body: ['var(--font-dm)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23, 23, 23, 0.04), 0 8px 24px -12px rgba(23, 23, 23, 0.07)',
        'card-hover': '0 4px 14px rgba(23, 23, 23, 0.06), 0 18px 36px -16px rgba(23, 23, 23, 0.12)',
        gold: '0 6px 20px -6px rgba(214, 168, 75, 0.45)',
      },
    },
  },
  plugins: [],
};
