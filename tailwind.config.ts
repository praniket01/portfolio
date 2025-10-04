
export default {
  darkMode: ["class"],
  theme: {
    extend: {
      backgroundImage: {
        "light-gradient": "linear-gradient(to right, #fff7ae, #ffe259)",
        "dark-gradient": "linear-gradient(to right, #4e1b91, #6a11cb)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
