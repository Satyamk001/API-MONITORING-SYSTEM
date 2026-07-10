import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#f0ede8',
        surface: '#ffffff',
        'surface-alt': '#f7f4f0',
        border: '#e2ddd8',
        'border-strong': '#c8c4be',
        accent: '#e84a2d',
        'accent-deep': '#c73d25',
        'accent-blue': '#007AFF',
        'chart-success': '#ff6b4a',
        'chart-error': '#e55353',
        'status-online': '#10b981',
        'status-warning': '#f59e0b',
        'text-primary': '#1a1a1a',
        'text-secondary': '#6b6b60',
        'text-muted': '#9a9896',
        'dark-panel': '#141414',
        'dark-panel-text': '#e0e0d8',
        'dark-panel-border': '#2a2a2a',
      },
      fontFamily: {
        display: ['Barlow Condensed', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'card-hover': '0 4px 24px rgba(0,0,0,0.08)',
        panel: 'inset 0 0 0 1px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;
