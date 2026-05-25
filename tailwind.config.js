/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#007bff',
          hover: '#0056b3',
          light: '#6200ee',
          dark: '#bb86fc',
        },
        secondary: {
          DEFAULT: '#6c757d',
          hover: '#495057',
          light: '#03dac6',
          dark: '#03dac6',
        },
        success: '#28a745',
        danger: '#dc3545',
        warning: '#ffc107',
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
