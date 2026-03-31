import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        urvan: {
          50: "#e6f7ff",
          100: "#b3e6ff",
          200: "#33CCFF",
          300: "#2699E6",
          400: "#1A66CC",
          500: "#0D33B3",
          600: "#000099",
          700: "#000080",
          800: "#000066",
          900: "#00004d",
        },
        cyber: {
          green: "#00ff41",
          dark: "#0a0f0d",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)"],
        body: ["var(--font-dm-sans)"],
        mono: ["var(--font-jetbrains-mono)"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "gradient": "gradient 8s ease infinite",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.5s ease-out",
        "fade-in": "fadeIn 0.5s ease-out",
        "glow": "glow 2s ease-in-out infinite alternate",
        "typing": "typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite",
        "scan": "scan 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px #33CCFF, 0 0 10px #33CCFF, 0 0 15px #33CCFF" },
          "100%": { boxShadow: "0 0 10px #2699E6, 0 0 20px #2699E6, 0 0 30px #2699E6" },
        },
        typing: {
          "from": { width: "0" },
          "to": { width: "100%" },
        },
        "blink-caret": {
          "from, to": { borderColor: "transparent" },
          "50%": { borderColor: "#33CCFF" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(rgba(51, 204, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(51, 204, 255, 0.03) 1px, transparent 1px)",
        "cyber-gradient": "linear-gradient(135deg, #000099 0%, #0D33B3 25%, #1A66CC 50%, #2699E6 75%, #33CCFF 100%)",
      },
    },
  },
  plugins: [],
};

export default config;




