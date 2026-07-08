/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6EE",
        husk: "#F0E6D2",
        soil: {
          50: "#F7F2EC",
          100: "#E9DECE",
          400: "#8A7259",
          600: "#5C4632",
          800: "#3D2B1F",
          900: "#2A1C13",
        },
        leaf: {
          50: "#EEF3EA",
          100: "#D6E3CC",
          300: "#9DBB88",
          500: "#5C8552",
          600: "#4A7C59",
          700: "#3A6144",
          800: "#2B4A33",
        },
        harvest: {
          100: "#F6E3C2",
          300: "#E5B36A",
          400: "#DFA24E",
          500: "#C97B2E",
          600: "#A8611F",
        },
        rust: {
          100: "#F3D9CE",
          400: "#C56A47",
          500: "#B3452C",
          600: "#8F3620",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["'Work Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(61, 43, 31, 0.08)",
        card: "0 1px 3px rgba(61, 43, 31, 0.1), 0 4px 14px rgba(61, 43, 31, 0.06)",
      },
    },
  },
  plugins: [],
};
