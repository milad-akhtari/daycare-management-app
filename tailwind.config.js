/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#f8fafc",
        ink: "#1f2937",
        "argon-primary": "#5e72e4",
        "argon-primary-2": "#3b4ce2",
        "argon-info": "#11cdef",
        "argon-success": "#2dce89",
        "argon-warning": "#fb6340",
        "argon-danger": "#f5365c",
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        // Argon-like soft lift
        soft:
          "0 12px 32px -12px rgba(15, 23, 42, 0.25), 0 8px 16px -14px rgba(15, 23, 42, 0.18)",
        "inner-soft": "inset 0 2px 6px rgba(15, 23, 42, 0.06)",
        "card-argon":
          "0 0 2rem 0 rgba(136, 152, 170, 0.15), 0 0.5rem 1rem rgba(136, 152, 170, 0.2)",
      },
      fontFamily: {
        sans: ["\"Open Sans\"", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
