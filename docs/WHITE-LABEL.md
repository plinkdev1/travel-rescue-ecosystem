# White-label & rebranding

Travel Rescue is white-label from the ground up. A client becomes their own branded marketplace by
configuring a **tenant** — not by editing code.

## What's themable (runtime, per tenant)

- **Colour tokens** (brand, surfaces, text, accents), **typography** (font families), **button shape**
  (pill / rounded / square), **radii**.
- **Brand assets** — wordmark, icon, splash logo, favicon.
- **Name + locales** — display name and the active language set (16 languages, RTL-aware).
- **Markets** — countries (toggle on/off) and cities/regions with polygonal geofences.

Apps read the theme + brand from the backend at runtime, so flipping a tenant's theme reskins the customer,
admin, partner, servicer and driver surfaces **live**.

## Rebrand checklist (per client)

1. Create the tenant + set `theme` (tokens / typography / buttonStyle / logos) and `name`.
2. Choose `defaultLocale` + `supportedLocales`.
3. Enter keys in **Admin → Integrations** (payments, maps, email, push, OAuth) — all optional; missing keys
   fall back to labelled test mode.
4. Pick the active **payment provider** (one) + Merchant-of-Record settings.
5. Set **fees & payouts**, **monetization**, **markets**, **roles**, and provision **user accounts**.
6. (Optional) Rebrand the marketing site (`travel-rescue-website`) via its branding config.

## Internal naming note

User-facing surfaces carry the tenant's brand only. Internal package scopes / storage keys are
implementation details and never shown to end users.
