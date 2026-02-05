import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "'IBM Plex Sans'", "sans-serif"],
        body: ["'IBM Plex Sans'", "'Space Grotesk'", "sans-serif"]
      },
      colors: {
        ink: "#0b1020",
        night: "#0f172a",
        slate: "#1f2937",
        haze: "#8aa2c1",
        mist: "#d6e2f4",
        electric: "#00d2d2",
        ember: "#ff7a59",
        aurora: "#7cdbff",
        glow: "#fbe272",
        steel: "#1b2437"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(0,210,210,0.4), 0 18px 45px -20px rgba(0,210,210,0.7)",
        card: "0 20px 60px -35px rgba(15, 23, 42, 0.6)",
        inset: "inset 0 0 0 1px rgba(148,163,184,0.2)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(1200px 500px at 20% 10%, rgba(124,219,255,0.18), transparent 60%), radial-gradient(900px 600px at 90% 20%, rgba(0,210,210,0.16), transparent 55%)",
        "grid": "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
        "footer-glow": "radial-gradient(450px 160px at 50% 0%, rgba(255,122,89,0.25), transparent 70%)"
      }
    }
  },
  plugins: []
};

export default config;
