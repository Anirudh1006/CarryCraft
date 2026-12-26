/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#EDE6D6",
        canvasDark: "#DDD3BC",
        ink: "#211D1A",
        saddle: "#6B4226",
        saddleDark: "#4E2F1B",
        brass: "#B08D57",
        rust: "#A8461F",
        olive: "#48583F",
        cream: "#F7F3EA",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        tag: "2px 3px 0 0 rgba(33,29,26,0.15)",
      },
    },
  },
  plugins: [],
};
