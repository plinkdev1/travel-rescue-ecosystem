import { useMemo, useState } from "react";
import { Snapshot, money, pct } from "../lib/platformData";
import { DEFAULT_FEE_CONFIG, Parties, Role, ROLE_COLOR, computeSplit } from "../lib/settlements";
import { Card, Stat, Pill } from "../components/ui";

const TOGGLES: { key: keyof Omit<Parties, "storageDays">; label: string }[] = [
  { key: "handler", label: "Handler" },
  { key: "returner", label: "Returner" },
  { key: "delivery", label: "Delivery driver" },
  { key: "pickup", label: "Return driver" },
  { key: "servicer", label: "Servicer" },
];

export default function Settlements({ snapshot }: { snapshot: Snapshot }) {
  const currency = snapshot.currency || "EUR";
  const [rentalMajor, setRentalMajor] = useState(45);
  const [parties, setParties] = useState<Parties>({
    handler: true,
    returner: true,
    delivery: true,
    pickup: false,
    servicer: true,
    storageDays: 2,
  });

  const split = useMemo(
    () => computeSplit(Math.round(rentalMajor * 100), DEFAULT_FEE_CONFIG, parties),
    [rentalMajor, parties],
  );
  const toggle = (k: keyof Omit<Parties, "storageDays">) => setParties((p) => ({ ...p, [k]: !p[k] }));

  const segments = [
    ...split.lines.map((l) => ({ key: l.role as Role | "platform", label: l.label, amountMinor: l.amountMinor })),
    { key: "platform" as const, label: "Platform net", amountMinor: split.platformNetMinor },
  ];
  const denom = Math.max(split.rentalMinor, 1);

  return (
    <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
      <Card title="Model a rental">
        <div className="space-y-4">
          <label className="block text-xs font-semibold text-subtle">
            Rental value ({currency})
            <div className="mt-1 flex items-center rounded-tile border border-line bg-canvas px-3">
              <input
                type="number"
                min={0}
                step={1}
                value={rentalMajor}
                onChange={(e) => setRentalMajor(Number(e.target.value) || 0)}
                className="w-full bg-transparent py-2 text-sm font-bold text-ink outline-none"
              />
            </div>
          </label>

          <div>
            <p className="text-xs font-semibold text-subtle">Parties</p>
            <div className="mt-2 space-y-1.5">
              {TOGGLES.map((t) => (
                <button
                  key={t.key}
                  onClick={() => toggle(t.key)}
                  className={`flex w-full items-center justify-between rounded-tile border px-3 py-2 text-sm font-bold transition ${
                    parties[t.key] ? "border-brand bg-brandsoft text-brand" : "border-line bg-canvas text-subtle"
                  }`}
                >
                  {t.label}
                  <span>{parties[t.key] ? "on" : "off"}</span>
                </button>
              ))}
            </div>
          </div>

          <label className="block text-xs font-semibold text-subtle">
            Storage days
            <input
              type="number"
              min={0}
              value={parties.storageDays}
              onChange={(e) => setParties((p) => ({ ...p, storageDays: Math.max(0, Number(e.target.value) || 0) }))}
              className="mt-1 w-full rounded-tile border border-line bg-canvas px-3 py-2 text-sm font-bold text-ink outline-none focus:border-brand"
            />
          </label>

          <p className="text-[11px] leading-snug text-subtle">
            Mirrors the backend fee engine (<code className="rounded bg-canvas px-1">lib/fees.ts</code>). A
            renting-spot host earns the handler + returner cut — toggle both.
          </p>
        </div>
      </Card>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Rental" value={money(split.rentalMinor, currency)} />
          <Stat label="To providers" value={money(split.providerTotalMinor, currency)} />
          <Stat label="Platform net" value={money(split.platformNetMinor, currency)} tone="ok" />
          <Stat label="Take rate" value={pct(split.takeRatePct)} tone={split.overAllocated ? "bad" : undefined} />
        </div>

        <Card title="Split of the rental">
          <div className="flex h-6 w-full overflow-hidden rounded-pill">
            {segments.map((s, i) => (
              <div
                key={i}
                title={`${s.label}: ${money(s.amountMinor, currency)}`}
                style={{ width: `${(s.amountMinor / denom) * 100}%`, background: ROLE_COLOR[s.key] }}
              />
            ))}
          </div>

          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-subtle">
                <th className="py-1 font-bold">Party</th>
                <th className="py-1 text-right font-bold">Amount</th>
                <th className="py-1 text-right font-bold">Share</th>
              </tr>
            </thead>
            <tbody>
              {segments.map((s, i) => (
                <tr key={i} className="border-t border-line/70">
                  <td className="py-1.5">
                    <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: ROLE_COLOR[s.key] }} />
                    {s.label}
                  </td>
                  <td className="py-1.5 text-right font-semibold">{money(s.amountMinor, currency)}</td>
                  <td className="py-1.5 text-right text-subtle">{pct((s.amountMinor / denom) * 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {split.overAllocated ? (
            <p className="mt-3"><Pill tone="bad">Over-allocated — provider fees exceed the rental; tighten the config.</Pill></p>
          ) : (
            <p className="mt-3 text-xs text-subtle">Exactly one payment provider settles this (single-provider rule) — no duplicate payouts.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
