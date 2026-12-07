const forms = require("@tailwindcss/forms");
const containerQueries = require("@tailwindcss/container-queries");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./writing/**/*.html"],
  theme: {
    extend: {
      colors: {
        paper: "#fafaf8",
        ink: "#141619",
        "ink-muted": "#525866",
        "ink-subtle": "#626875",
        hairline: "#e6e4df"
      },
      fontFamily: {
        serif: ["Newsreader", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: [forms, containerQueries]
};
