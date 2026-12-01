/** Colors read from CSS variables (see src/styles/index.css) so light/dark share one palette. */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', md: '2rem' }, screens: { xl: '1200px' } },
    extend: {
      colors: {
        page: v('page'),
        surface: v('surface'),
        sand: v('sand'),
        sand2: v('sand2'),
        ink: v('ink'),
        muted: v('muted'),
        line: v('line'),
        gold: v('gold'),
        goldsoft: v('goldsoft'),
        navy: v('navy'),
        night: '#070b1a',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        slab: ['"Bitter Variable"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(15 23 42 / .04), 0 12px 32px -12px rgb(15 23 42 / .12)',
        lift: '0 2px 4px rgb(15 23 42 / .05), 0 24px 48px -16px rgb(15 23 42 / .22)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        dash: { to: { strokeDashoffset: '-24' } },
        pop: { from: { opacity: 0, transform: 'translateY(8px) scale(.96)' }, to: { opacity: 1, transform: 'none' } },
        dots: { '0%,80%,100%': { opacity: 0.25 }, '40%': { opacity: 1 } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        dash: 'dash 1.4s linear infinite',
        pop: 'pop .5s cubic-bezier(.2,.8,.2,1) both',
        dots: 'dots 1.2s infinite',
      },
    },
  },
  plugins: [],
}
