/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        security: {
          bg: '#0a0d14',
          card: '#121722',
          border: '#1f293d',
          accent: '#2563eb',
          alert: '#ef4444',
          warning: '#f59e0b',
          success: '#10b981',
          muted: '#64748b'
        }
      }
    },
  },
  plugins: [],
}
