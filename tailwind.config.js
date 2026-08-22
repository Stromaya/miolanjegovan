/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          light: '#eef8fa',
          card: '#ffffff',
          sidebar: '#f3fafb',
          subtle: '#e2f2f5',
        },
        brand: {
          primary: '#00d285', // vibrant green CTA
          primaryHover: '#00ba76',
          cyan: '#00e5be', // turquoise cyan
          cyanDark: '#0891b2',
          purple: '#a855f7',
          purpleLight: '#c084fc',
          gold: '#f59e0b',
          dark: '#0f172a',
          text: '#1e293b',
          muted: '#64748b',
          border: '#dbeafe',
          cardBorder: '#e2e8f0',
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 150, 180, 0.08)',
        'card': '0 2px 10px rgba(0, 0, 0, 0.04)',
        'hover': '0 10px 25px -5px rgba(0, 210, 133, 0.25)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
