/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Mirrors src/branding.config.ts — change there to rebrand.
        brand: "#4F46E5",
        brandsoft: "#EEF0FF",
        ink: "#0B0B12",
        subtle: "#6B6B76",
        line: "#E7E7EE",
        canvas: "#F5F6FA",
        panel: "#16161A",
        confidential: "#9A2C2C",
        ok: "#1E8A5F",
        oksoft: "#E7F4EE",
        warn: "#B45309",
        warnsoft: "#FBF0E2",
        danger: "#B42318",
        dangersoft: "#FBEAE8",
      },
      borderRadius: { tile: "14px", pill: "999px" },
    },
  },
  plugins: [],
};
