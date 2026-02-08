import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "deep-dark": "#222831",
        "dark-grey": "#393E46",
        "cyber-cyan": "#00ADB5",
        "light-grey": "#EEEEEE",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        unbounded: ["var(--font-unbounded)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
