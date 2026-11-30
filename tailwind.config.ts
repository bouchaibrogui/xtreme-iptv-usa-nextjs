import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Bolt theme: navy + electric blue for Xtreme IPTV USA.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#eff6ff',
        brand: { DEFAULT: '#2563eb', light: '#38bdf8', dark: '#1d4ed8' },
        navy: { DEFAULT: '#0a1a3a', light: '#122a5c', deep: '#06122e' },
        electric: { DEFAULT: '#2563eb', light: '#38bdf8', dark: '#1d4ed8' },
      },
      fontFamily: {
        display: ['Archivo', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
