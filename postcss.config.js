// postcss.config.js
export default {
  plugins: {
    '@tailwindcss/postcss': {}, // ✅ este es el correcto
    autoprefixer: {},
  },
}
