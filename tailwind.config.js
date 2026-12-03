/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spider: {
          primary:   '#6D28D9',
          hover:     '#5B21B6',
          deep:      '#4C1D95',
          lavender:  '#F3E8FF',
          soft:      '#F5F3FF',
          bg:        '#FCFAFF',
          surface:   '#FFFFFF',
          elevated:  '#FFFFFF',
          border:    '#E9DDF7',
          text:      '#2E2438',
          muted:     '#6B6275',
          subtle:    '#958BA3',
          success:   '#22C55E',
          danger:    '#EF4444',
          warning:   '#F59E0B',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'spider-sm':   '0 2px 8px rgba(76,29,149,0.08)',
        'spider-md':   '0 8px 24px rgba(76,29,149,0.12)',
        'spider-lg':   '0 16px 48px rgba(76,29,149,0.16)',
        'spider-glow': '0 0 24px rgba(109,40,217,0.18)',
        'purple-glow': '0 0 32px rgba(109,40,217,0.18)',
      }
    },
  },
  plugins: [],
}
