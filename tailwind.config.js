/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Art direction (Prompt 1): a quiet gallery. Gallery-white page, soft gray bands, near-black text,
        // graphite for every action and selected state, film amber for small highlights only.
        page: '#FAFAF8',
        band: '#EFEEEA',
        ink: { DEFAULT: '#1A1918', muted: '#5A5752', soft: '#66625C' },
        primary: { DEFAULT: '#33312E', dark: '#1F1E1C', deep: '#1A1918', tint: '#E9E7E2' },
        // Amber as a fill or a rule; accent-ink is an amber dark enough for text on the page and bands.
        accent: { DEFAULT: '#C08A3E', soft: '#F4EBDD', ink: '#85591C' },
        line: '#E1DFD9',
        field: '#8E8A83',
        danger: { DEFAULT: '#A32727', soft: '#FBECEC' },
        warn: { DEFAULT: '#8A5300', soft: '#FFF4E0' },
      },
      fontFamily: {
        display: ['Spectral', 'Georgia', 'serif'],
        sans: ['"Work Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26,25,24,0.04), 0 8px 24px -12px rgba(26,25,24,0.10)',
        lift: '0 2px 4px rgba(26,25,24,0.06), 0 24px 48px -24px rgba(26,25,24,0.26)',
      },
      maxWidth: { site: '78rem' },
      keyframes: {
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        slidein: { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        fade: 'fade 200ms ease-out',
        slidein: 'slidein 200ms ease-out',
      },
    },
  },
  plugins: [],
}
