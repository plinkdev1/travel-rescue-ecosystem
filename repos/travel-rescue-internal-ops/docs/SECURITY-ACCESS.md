# Security & access

## Secrets
- All third-party keys live **encrypted** in the Admin Integrations store, read server-side only.
- **Never** put keys in code, this repo, chat, or screenshots. Rotate via Admin (no redeploy).

## Access control
- **RBAC**, least-privilege: `owner` (tenant superadmin) · `admin` · `merchant` · provider roles
  (`spot_owner`/`agent`/`driver`/`servicer`/`host`) · `customer`. Enforced server-side on every privileged call.
- **No self-signup** — accounts are provisioned by owner/admin (Admin → Users & access).
- Console nav is permission-scoped; a merchant sees only the brand portal, etc.

## Money safety
- Exactly **one** active payment provider per tenant (no duplicate payouts) — structurally enforced.
- The platform never custodies funds; deposits/payouts ride the regulated providers.

## Data / GDPR
- Location is **sensitive personal data** — minimise, retain tightly, honour data-subject requests promptly.
- Privacy-by-design is a Premium-tier selling point; the DPO owns breach response (see INCIDENT-RESPONSE).

## Repo hygiene
- The local Convex dev DB (`.convex/`, `*.sqlite3`) and `node_modules`/`dist` are git-ignored and excluded
  from release ZIPs. No third-party trademarks or reference imagery in any repo.
