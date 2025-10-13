import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class", // or "media"
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        card: "#1a1a1a",               // card background
        "card-foreground": "#e5e5e5",  // text on card
        background: "#0f0f0f",         // page background
        foreground: "#f5f5f5",         // global text color
        border: "#2a2a2a",             // subtle borders
        "muted-foreground": "#b3b3b3", // for descriptions
      },
    },
  },
  plugins: [],
}

export default config
