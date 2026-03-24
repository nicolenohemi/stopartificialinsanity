import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        timeline: {
          line: 'rgba(255, 255, 255, 0.15)',
          dot: 'rgba(255, 255, 255, 0.4)',
          date: 'rgba(255, 255, 255, 0.5)',
        },
      },
    },
  },
  plugins: [],
}
export default config
