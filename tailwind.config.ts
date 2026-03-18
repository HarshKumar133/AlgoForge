import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Urbanist'", "'Manrope'", "sans-serif"],
        body: ["'Manrope'", "'Urbanist'", "sans-serif"]
      },
      colors: {
        ink: "#070b14",
        night: "#0d1322",
        slate: "#1b263d",
        haze: "#8ea3c5",
        mist: "#e9eefb",
        electric: "#5bc0ff",
        ember: "#f6b56a",
        aurora: "#9de7ff",
        glow: "#d8f3ff",
        steel: "#111a2f"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(91,192,255,0.42), 0 20px 42px -24px rgba(91,192,255,0.62)",
        card: "0 26px 62px -42px rgba(2, 6, 18, 0.88)",
        inset: "inset 0 0 0 1px rgba(159,177,209,0.22)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(1150px 520px at 18% 8%, rgba(157,231,255,0.17), transparent 60%), radial-gradient(860px 610px at 88% 18%, rgba(91,192,255,0.13), transparent 56%)",
        "grid": "linear-gradient(to right, rgba(159,177,209,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(159,177,209,0.07) 1px, transparent 1px)",
        "footer-glow": "radial-gradient(460px 180px at 50% 0%, rgba(91,192,255,0.17), transparent 72%)"
      }
    }
  },
  plugins: []
};

export default config;
