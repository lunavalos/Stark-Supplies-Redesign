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
        stark: {
          blue: {
            DEFAULT: "#1B578E",
            50: "#f0f6fc",
            100: "#e1eef9",
            200: "#c3def3",
            300: "#94c5eb",
            400: "#5da7df",
            500: "#3688cf",
            600: "#1B578E",
            700: "#164573",
            800: "#13385e",
            900: "#102f4e",
            950: "#091c30",
          },
          gold: {
            DEFAULT: "#F9B233",
            50: "#fefbf2",
            100: "#fdf4de",
            200: "#fbe6b7",
            300: "#f9d385",
            400: "#f9b233",
            500: "#f19a16",
            600: "#d67c0c",
            700: "#af580d",
            800: "#8c4412",
            900: "#733912",
          },
          dark: {
            DEFAULT: "#070c14",
            card: "#0d1624",
            cardHover: "#121d30",
            border: "#18263e",
            muted: "#1e304e"
          }
        },
        primary: "#1B578E",
        secondary: "#F9B233",
        accent: "#F9B233",
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "Roboto", "sans-serif"],
      },
      animation: {
        "marquee": "marquee 28s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        }
      }
    },
  },
  plugins: [],
};

export default config;
