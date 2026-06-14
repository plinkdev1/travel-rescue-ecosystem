# Runbooks

## Bring up the backend (local / cloud session)
```bash
cd packages/backend
CONVEX_AGENT_MODE=anonymous npx convex dev      # persistent: serves 127.0.0.1:3210 + watches files
```
The dev backend is **ephemeral** in cloud sessions — if the container is reclaimed (e.g. after a long idle
gap), the backend is gone and apps show "Loading…". Re-run the command above, then reseed.

## Reseed demo data
```bash
cd packages/backend
CONVEX_AGENT_MODE=anonymous npx convex run seed:run '{}'
```
Populates a fully-alive tenant (two regions, providers incl. a host, reservations across states, payouts,
notifications, etc.).

## Point an app at the backend
- Expo apps: `EXPO_PUBLIC_CONVEX_URL=http://127.0.0.1:3210 npx expo export -p web`
- Admin (Next.js): `NEXT_PUBLIC_CONVEX_URL=http://127.0.0.1:3210 npx next build && npx next start -p 3031`

## Onboard a new B2B tenant
1. Create the tenant (name, slug, theme, defaultLocale/supportedLocales, defaultCurrency, enabledCountries).
2. **Admin → Integrations**: enter the client's keys (payments, maps, email, push, OAuth). All optional → test mode until set.
3. **Admin → Payments**: pick the single active provider + MoR settings.
4. **Admin → Fees & payouts / Monetization / Markets / Roles**.
5. **Admin → Users & access**: provision the owner/admin + staff (no self-signup).
6. Rebrand `travel-rescue-website` via its branding config; share the operator-toolkit.

## Rotate a key
Admin → Integrations → update the secret (encrypted at rest). No redeploy needed.

## Verify the single-provider invariant
Admin → Payments shows exactly one active provider; switching disables the others' keys. Never override in DB.
