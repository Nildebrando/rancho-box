import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        rancho: {
          gold: "#C2A36B",
          brown: "#4A2F23",
          green: "#224229"
        }
      }
    }
  },
  plugins: []
};
export default config;
