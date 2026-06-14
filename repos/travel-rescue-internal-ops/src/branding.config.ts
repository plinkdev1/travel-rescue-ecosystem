/**
 * White-label config — rebrand the whole console in one place (≈10 minutes).
 * Change these values + the matching colours in `tailwind.config.js`, drop a logo
 * in `public/`, and you're done. No other file needs editing.
 *
 * This is the CREATORS' internal console — the client-facing equivalent is the
 * separate `travel-rescue-operator-toolkit` repo.
 */
export const branding = {
  productName: "Travel Rescue",
  appName: "Internal Ops",
  tagline: "Run the platform — live insights, tenant health, releases and incidents in one staff console.",
  audience: "INTERNAL · staff only",
  supportEmail: "ops@travelrescue.app",
  // Optional logo in /public; falls back to a monogram if empty.
  logoSrc: "",
  monogram: "TR",
};

export type Branding = typeof branding;
