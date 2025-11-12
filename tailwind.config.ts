import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-gold": "#D4AF37",
        "brand-charcoal": "#0A0A0A",
        "brand-cream": "#F5F5F5",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
      },
      boxShadow: {
        "glow-gold": "0 20px 80px rgba(212, 175, 55, 0.35)",
        "glow-charcoal": "0 25px 70px rgba(10, 10, 10, 0.55)",
      },
      backgroundImage: {
        "studio-radial":
          "radial-gradient(circle at top, rgba(212, 175, 55, 0.15), transparent 55%)",
        "studio-linear":
          "linear-gradient(135deg, rgba(212, 175, 55, 0.08), rgba(10, 10, 10, 0.85))",
      },
    },
  },
  plugins: [],
};

export default config;

