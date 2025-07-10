import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'mono': ['"Lucida Console"', 'Monaco', 'monospace'],
      },
      colors: {
        'red-accent': '#dc2626',
        'black-text': '#000000',
        'gray-description': '#4b5563',
        'light-gray': '#6b7280',
        'background-white': '#ffffff',
      },
    },
  },
}

export default config
