/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { brand: { teal: '#52d4bd', blue: '#7b93ff', navy: '#0a1530', ink: '#03060c' } },
    fontFamily: { display: ['var(--font-manrope)', 'sans-serif'], body: ['var(--font-dm)', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
};
