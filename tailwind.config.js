/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 保留自訂顏色名稱以備未來使用，但主要使用 Tailwind 內建顏色
      }
    },
  },
  plugins: [],
}

