/** @type {import('tailwindcss').Config} */
export default {
  content: {
    relative: true,
    files: [
      './app/**/*.{js,ts,jsx,tsx,mdx}',
      './pages/**/*.{js,ts,jsx,tsx,mdx}',
      './components/**/*.{js,ts,jsx,tsx,mdx}',
      './layout/**/*.{js,ts,jsx,tsx,mdx}',
    ],
  },
  theme: {
    extend: {},
  },
  plugins: [],
}
