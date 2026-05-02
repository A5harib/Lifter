import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gym: {
          'bg-main': '#0a0a0a',
          'bg-card': '#111111',
          'bg-input': '#1a1a1a',
          'accent': '#ffffff',
          'accent-dim': '#404040',
          'text-primary': '#fafafa',
          'text-secondary': '#737373',
          'data-highlight': '#e5e5e5',
          'alert': '#ef4444',
        },
        cat: {
          chest: '#3b82f6',
          back: '#10b981',
          legs: '#f59e0b',
          shoulders: '#8b5cf6',
          arms: '#ec4899',
          abs: '#ef4444',
          cardio: '#06b6d4',
          other: '#404040'
        }
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"],
      },
    },
  },
  plugins: [],
};
export default config;
