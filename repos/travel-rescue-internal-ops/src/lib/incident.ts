/**
 * Incident Commander logic — classify severity from impact × scope, then emit the
 * response runbook, a customer/status comms draft, and a postmortem scaffold.
 * Mirrors docs/INCIDENT-RESPONSE.md + docs/ON-CALL.md.
 */

export type Impact = "funds" | "data" | "availability" | "degraded" | "cosmetic";
export type Scope = "one" | "several" | "all";
export type Sev = "SEV1" | "SEV2" | "SEV3";

export const IMPACT_LABEL: Record<Impact, string> = {
  funds: "Money movement — payments / payouts / deposits affected",
  data: "Data integrity or a privacy/security concern",
  availability: "Platform or an app is down / unusable",
  degraded: "Degraded — slow or partially broken",
  cosmetic: "Cosmetic / low-impact",
};

export const SCOPE_LABEL: Record<Scope, string> = {
  one: "A single tenant / region",
  several: "Several tenants",
  all: "All tenants (platform-wide)",
};

export function severity(impact: Impact, scope: Scope): Sev {
  if (impact === "funds" || impact === "data") return scope === "one" ? "SEV2" : "SEV1";
  if (impact === "availability") return scope === "all" ? "SEV1" : "SEV2";
  if (impact === "degraded") return scope === "all" ? "SEV2" : "SEV3";
  return "SEV3";
}

export const SEV_META: Record<Sev, { label: string; target: string; tone: "bad" | "warn" | "ok" }> = {
  SEV1: { label: "Critical — all hands", target: "Ack < 15 min · updates every 30 min", tone: "bad" },
  SEV2: { label: "Major — on-call owns", target: "Ack < 30 min · updates every 60 min", tone: "warn" },
  SEV3: { label: "Minor — next business day", target: "Ack < 4 h · resolve in normal flow", tone: "ok" },
};

export function runbook(sev: Sev, impact: Impact): string[] {
  const steps: string[] = [
    "DETECT — confirm the signal (alert, support spike, dashboard). Note start time.",
    `DECLARE — open an incident channel; assign an Incident Commander. Severity: ${sev}.`,
  ];
  if (impact === "funds") {
    steps.push("CONTAIN — pause the affected tenant's payouts; verify single active provider; stop double-processing.");
    steps.push("VERIFY — reconcile the multi-party ledger (handler/returner/delivery/pickup/storage/servicer/host/platform).");
  } else if (impact === "data") {
    steps.push("CONTAIN — revoke/rotate exposed keys (Admin → Integrations); restrict access; preserve logs.");
    steps.push("ASSESS — scope the data touched; if personal data, start the breach clock (GDPR 72h).");
  } else if (impact === "availability" || impact === "degraded") {
    steps.push("CONTAIN — check Convex backend health; roll back the last deploy if correlated; scale/restart.");
    steps.push("MITIGATE — degrade gracefully (test-mode banners, queue retries) to keep the loop usable.");
  } else {
    steps.push("CONTAIN — limit blast radius; schedule a normal-priority fix.");
  }
  steps.push("COMMUNICATE — post the status update below; notify affected tenants/customers.");
  steps.push("RESOLVE — apply the fix; confirm metrics recover; refund/credit if warranted.");
  steps.push("REVIEW — write the postmortem below within 48h; file action items with owners.");
  return steps;
}

export function comms(sev: Sev, service: string, eta: string): string {
  const svc = service.trim() || "the platform";
  const when = eta.trim() || "shortly";
  const headline =
    sev === "SEV1"
      ? `We're aware of a major issue affecting ${svc} and are working on it with top priority.`
      : sev === "SEV2"
        ? `We're investigating an issue affecting ${svc}.`
        : `We're looking into a minor issue affecting ${svc}.`;
  return [
    `**[${sev}] Status update — ${svc}**`,
    "",
    headline,
    "",
    `- **Impact:** _describe what customers/tenants see_`,
    `- **Status:** Investigating / Identified / Monitoring`,
    `- **Next update:** ${when}`,
    "",
    "We'll keep this thread updated until resolved. Thanks for your patience.",
  ].join("\n");
}

export function postmortem(title: string, sev: Sev): string {
  const t = title.trim() || "Incident";
  return `# Postmortem — ${t} (${sev})

**Date:** ${new Date().toISOString().slice(0, 10)}  ·  **Severity:** ${sev}  ·  **Owner:** _name_

## Summary
_One paragraph: what happened, who was affected, for how long._

## Impact
- Tenants/regions affected:
- Customers affected (approx):
- Money movement affected? (payouts/deposits):
- Data/privacy affected?:

## Timeline (UTC)
- **T0** — detected via …
- **T+** — declared ${sev}, IC assigned
- **T+** — contained
- **T+** — resolved

## Root cause
_The actual cause — not just the symptom._

## What went well / what didn't
- Went well:
- Didn't:

## Action items
- [ ] _Fix / guard rail_ — owner — due
- [ ] _Detection / alert_ — owner — due
- [ ] _Process / doc update_ — owner — due
`;
}
