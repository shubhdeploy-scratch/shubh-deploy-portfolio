import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // Fixed: Uses string instead of array
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Custom variables for glassmorphism and theming
        card: "var(--card-background)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        accent: "var(--accent)",
      },
      animation: {
        // Floating blobs for background
        blob: "blob 7s infinite",
        // Smooth infinite scroll for Tech Stack Marquee
        scroll: "scroll 30s linear infinite",
        // Entrance animation for cards
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
        // Animated text gradients
        'gradient-x': 'gradientX 3s ease infinite',
        // Shine effect on hover buttons
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
        // Moves the long list exactly 50% to the left to create a seamless loop
        scroll: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gradientX: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        shimmer: {
          from: { "backgroundPosition": "0 0" },
          to: { "backgroundPosition": "-200% 0" }
        }
      },
    },
  },
  plugins: [],
};
export default config;