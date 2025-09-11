/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        golden: "#ffbb00",   // Dorado
        brown: "#281f14",    // Marrón oscuro
        dark: "#000000",     // Negro
        light: "#ffffff",    // Blanco
      },
      fontFamily: {
        primary: ["Roboto", "sans-serif"], // Fuente global
      },
    },
  },
  plugins: [],
}
