import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "light-gradient": "linear-gradient(to right, #fff7ae, #ffe259)", // yellow
        "dark-gradient": "linear-gradient(to right, #4e1b91, #6a11cb)", // purple
      },
    },
  },
  plugins: [],
};

export default config;
