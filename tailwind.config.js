/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        // Surfaces
        ink: {
          950: '#07080f',
          900: '#0b0d16',
          800: '#10131e',
          700: '#171b29',
        },
        // Text. muted/subtle both clear WCAG AA on ink-950.
        fg: '#f4f5fa',
        muted: '#a6abc2',
        subtle: '#8a90aa',
      },
      maxWidth: {
        page: '76rem',
      },
      boxShadow: {
        glow: '0 30px 80px -30px rgba(99, 102, 241, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.04)',
        card: '0 1px 0 0 rgba(255, 255, 255, 0.04) inset, 0 20px 50px -30px rgba(0, 0, 0, 0.8)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
