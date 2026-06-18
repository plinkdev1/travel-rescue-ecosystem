import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static SPA — runs entirely client-side. Deploy `dist/` behind staff access (SSO/VPN).
// Optional live metrics endpoint is read at runtime (see src/lib/platformData.ts).
export default defineConfig({
  plugins: [react()],
  base: "./",
  server: { port: 5310 },
  preview: { port: 5310 },
});
