/**
 * Ops Insights engine — answer plain-language questions about the platform from
 * the live/sample snapshot, with cited numbers. Deterministic intent matching
 * (no model, no network), so it works the same offline and in the demo.
 */
import {
  Snapshot,
  Tenant,
  PROVIDER_LABEL,
  Provider,
  money,
  pct,
  num,
  platformNetMinor,
  health,
  totals,
  supplyTotal,
} from "./platformData";

export type Answer = { text: string; cites: string[] };

export const SUGGESTED: string[] = [
  "What's our total GMV this month?",
  "What's the platform net and blended take rate?",
  "Which tenant is most at risk?",
  "Who's our biggest tenant?",
  "How many open incidents right now?",
  "Is any tenant running two payment providers?",
  "What's the average fulfilment SLA?",
  "How much supply is onboarded?",
];

type Intent = { test: RegExp; run: (s: Snapshot) => Answer };

const sortGmv = (s: Snapshot) => [...s.tenants].sort((a, b) => b.gmvMinor - a.gmvMinor);
const cur = (s: Snapshot) => s.currency || "EUR";
const cite = (t: Tenant, v: string) => `${t.name} — ${v}`;

const INTENTS: Intent[] = [
  // help
  {
    test: /(help|what can (i|you)|how do i use|examples?)/,
    run: () => ({
      text:
        "Ask about GMV, platform net & take-rate, tenant health (who's at risk / healthiest), payment providers (single-provider check), open incidents, fulfilment SLA, deposit disputes, active reservations, or onboarded supply. Tap a suggestion below to try one.",
      cites: [],
    }),
  },
  // incidents
  {
    test: /incident|outage|sev\b|sev[123]/,
    run: (s) => {
      const t = totals(s);
      const withInc = s.tenants.filter((x) => x.openIncidents > 0);
      return {
        text: t.openIncidents
          ? `${t.openIncidents} open incident(s) across ${withInc.length} tenant(s). Triage the worst-health one first; see Incident Commander to classify + draft comms.`
          : "No open incidents right now. ✅",
        cites: withInc.map((x) => cite(x, `${x.openIncidents} open · health ${health(x).score} (${health(x).label})`)),
      };
    },
  },
  // SLA / fulfilment
  {
    test: /sla|fulfil|on[- ]?time|handover|return rate/,
    run: (s) => {
      const t = totals(s);
      const worst = [...s.tenants].sort((a, b) => a.fulfilmentSlaPct - b.fulfilmentSlaPct)[0];
      return {
        text: `Average fulfilment SLA is ${pct(t.avgSla)}. Lowest is ${worst.name} at ${pct(worst.fulfilmentSlaPct)} — anything under ~95% is worth a coaching nudge.`,
        cites: [...s.tenants]
          .sort((a, b) => a.fulfilmentSlaPct - b.fulfilmentSlaPct)
          .map((x) => cite(x, pct(x.fulfilmentSlaPct))),
      };
    },
  },
  // disputes / deposits
  {
    test: /dispute|deposit|chargeback|refund/,
    run: (s) => {
      const t = totals(s);
      const worst = [...s.tenants].sort((a, b) => b.depositDisputes - a.depositDisputes)[0];
      return {
        text: `${t.depositDisputes} open deposit dispute(s) platform-wide. Most are at ${worst.name} (${worst.depositDisputes}). Captures need evidence (photos + servicer inspection); unresolved stay in \`disputed\`.`,
        cites: s.tenants.filter((x) => x.depositDisputes > 0).map((x) => cite(x, `${x.depositDisputes} dispute(s)`)),
      };
    },
  },
  // payment providers (single-provider rule)
  {
    test: /payment|provider(s)?\b.*(stripe|paypal|lemon|two|dual|single|switch)|stripe|paypal|lemon|merchant of record|\bmor\b|duplicate payout/,
    run: (s) => {
      const counts: Record<Provider, number> = { lemonsqueezy: 0, stripe: 0, paypal: 0 };
      s.tenants.forEach((x) => (counts[x.provider] += 1));
      return {
        text:
          "Exactly one active payment provider per tenant — structurally enforced, so no tenant can run two (that's the duplicate-payout guard). Current split: " +
          `Lemon Squeezy ${counts.lemonsqueezy} · Stripe ${counts.stripe} · PayPal ${counts.paypal}.`,
        cites: s.tenants.map((x) => cite(x, PROVIDER_LABEL[x.provider])),
      };
    },
  },
  // supply / onboarding
  {
    test: /supply|onboard|agents?|hosts?|drivers?|servicers?|providers onboarded|coverage/,
    run: (s) => {
      const t = totals(s);
      const agents = s.tenants.reduce((a, x) => a + x.supply.agents, 0);
      const hosts = s.tenants.reduce((a, x) => a + x.supply.hosts, 0);
      const drivers = s.tenants.reduce((a, x) => a + x.supply.drivers, 0);
      const servicers = s.tenants.reduce((a, x) => a + x.supply.servicers, 0);
      return {
        text: `${num(t.supply)} supply-side accounts onboarded: ${agents} agents/spots · ${hosts} renting-spot hosts · ${drivers} drivers · ${servicers} servicers.`,
        cites: [...s.tenants]
          .sort((a, b) => supplyTotal(b.supply) - supplyTotal(a.supply))
          .map((x) => cite(x, `${num(supplyTotal(x.supply))} (${x.supply.hosts} hosts)`)),
      };
    },
  },
  // net / take rate / margin
  {
    test: /\bnet\b|take[- ]?rate|margin|commission|profit|platform (cut|fee)/,
    run: (s) => {
      const t = totals(s);
      return {
        text: `Platform net this month is ${money(t.netMinor, cur(s))} on ${money(t.gmvMinor, cur(s))} GMV — a blended take-rate of ${pct(t.blendedTakePct)}.`,
        cites: sortGmv(s).map((x) => cite(x, `${money(platformNetMinor(x), x.currency)} net @ ${pct(x.takeRatePct, 0)}`)),
      };
    },
  },
  // biggest / largest
  {
    test: /biggest|largest|top tenant|highest gmv|most gmv|leader|number one|#1/,
    run: (s) => {
      const top = sortGmv(s)[0];
      return {
        text: `${top.name} (${top.market}) is the biggest tenant — ${money(top.gmvMinor, top.currency)} GMV this month, ${num(top.reservations30d)} reservations in 30 days.`,
        cites: sortGmv(s)
          .slice(0, 3)
          .map((x, i) => cite(x, `#${i + 1} · ${money(x.gmvMinor, x.currency)}`)),
      };
    },
  },
  // healthiest / best
  {
    test: /healthiest|best (tenant|performing)|strongest|doing well|top performer/,
    run: (s) => {
      const best = [...s.tenants].sort((a, b) => health(b).score - health(a).score)[0];
      const h = health(best);
      return {
        text: `${best.name} is the healthiest tenant — score ${h.score}/100 (${h.label}): ${pct(best.fulfilmentSlaPct)} SLA, ${best.ratingAvg.toFixed(1)}★, ${best.openIncidents} incidents.`,
        cites: [...s.tenants].sort((a, b) => health(b).score - health(a).score).map((x) => cite(x, `${health(x).score} (${health(x).label})`)),
      };
    },
  },
  // at-risk / health / worst
  {
    test: /at[- ]?risk|worst|unhealthy|risk|trouble|problem|struggling|red|attention|watch/,
    run: (s) => {
      const ranked = [...s.tenants].sort((a, b) => health(a).score - health(b).score);
      const worst = ranked[0];
      const h = health(worst);
      const reasons: string[] = [];
      if (worst.fulfilmentSlaPct < 95) reasons.push(`${pct(worst.fulfilmentSlaPct)} SLA`);
      if (worst.openIncidents) reasons.push(`${worst.openIncidents} open incident(s)`);
      if (worst.depositDisputes >= 5) reasons.push(`${worst.depositDisputes} disputes`);
      if (worst.ratingAvg < 4.5) reasons.push(`${worst.ratingAvg.toFixed(1)}★ rating`);
      return {
        text: `${worst.name} is most at risk — health ${h.score}/100 (${h.label})${reasons.length ? `: ${reasons.join(", ")}` : ""}. Open Tenant Health for the full board.`,
        cites: ranked.map((x) => cite(x, `${health(x).score} (${health(x).label})`)),
      };
    },
  },
  // count tenants
  {
    test: /how many tenant|number of tenant|tenant count|how many client|markets? (live|are)/,
    run: (s) => ({
      text: `${s.tenants.length} live tenants across ${new Set(s.tenants.map((x) => x.market.split(",").pop()?.trim())).size} countries.`,
      cites: s.tenants.map((x) => cite(x, x.market)),
    }),
  },
  // reservations / active / volume
  {
    test: /reservation|active|booking|volume|busy|orders?/,
    run: (s) => {
      const t = totals(s);
      return {
        text: `${num(t.activeReservations)} active reservations right now; ${num(t.reservations30d)} in the last 30 days.`,
        cites: [...s.tenants]
          .sort((a, b) => b.activeReservations - a.activeReservations)
          .map((x) => cite(x, `${num(x.activeReservations)} active · ${num(x.reservations30d)}/30d`)),
      };
    },
  },
  // gmv / revenue / sales
  {
    test: /gmv|revenue|sales|turnover|gross|earning|money|how much/,
    run: (s) => {
      const t = totals(s);
      return {
        text: `Total GMV this month is ${money(t.gmvMinor, cur(s))} across ${s.tenants.length} tenants (platform net ${money(t.netMinor, cur(s))} @ ${pct(t.blendedTakePct)}).`,
        cites: sortGmv(s).map((x) => cite(x, money(x.gmvMinor, x.currency))),
      };
    },
  },
];

export function ask(qRaw: string, s: Snapshot): Answer {
  const q = qRaw.toLowerCase().trim();
  if (!q) return { text: "Ask me anything about the platform — GMV, net, tenant health, incidents, SLA, payment providers, or supply.", cites: [] };
  for (const it of INTENTS) if (it.test.test(q)) return it.run(s);
  return {
    text:
      "I read from the metrics snapshot. I can answer GMV, platform net & take-rate, tenant health (at-risk / healthiest), payment providers, open incidents, fulfilment SLA, deposit disputes, reservations, or onboarded supply. Try one of the suggestions below.",
    cites: [],
  };
}
