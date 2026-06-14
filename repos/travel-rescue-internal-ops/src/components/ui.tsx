import { ReactNode, useState } from "react";

export type Tone = "ok" | "warn" | "bad" | "brand" | "neutral";

const PILL_TONE: Record<Tone, string> = {
  ok: "bg-oksoft text-ok",
  warn: "bg-warnsoft text-warn",
  bad: "bg-dangersoft text-danger",
  brand: "bg-brandsoft text-brand",
  neutral: "bg-canvas text-subtle",
};

export function Pill({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-bold ${PILL_TONE[tone]}`}>{children}</span>;
}

export function Card({ title, right, children, className = "" }: { title?: ReactNode; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-tile border border-line bg-white p-5 ${className}`}>
      {(title || right) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title ? <h2 className="text-base font-extrabold">{title}</h2> : <span />}
          {right}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, tone }: { label: string; value: ReactNode; tone?: "ok" | "warn" | "bad" }) {
  const color = tone === "ok" ? "text-ok" : tone === "warn" ? "text-warn" : tone === "bad" ? "text-danger" : "text-ink";
  return (
    <div className="rounded-tile bg-canvas p-3">
      <p className="text-[11px] font-bold uppercase tracking-wide text-subtle">{label}</p>
      <p className={`mt-0.5 text-lg font-extrabold ${color}`}>{value}</p>
    </div>
  );
}

export function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block text-xs font-semibold text-subtle">
      {label}
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-tile border border-line bg-canvas px-3 py-2 text-sm font-bold text-ink outline-none focus:border-brand"
      />
    </label>
  );
}

export function Select<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <label className="block text-xs font-semibold text-subtle">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="mt-1 w-full rounded-tile border border-line bg-canvas px-3 py-2 text-sm font-bold text-ink outline-none focus:border-brand"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function copyText(text: string) {
  try {
    navigator.clipboard?.writeText(text);
  } catch {
    /* clipboard may be blocked; ignore */
  }
}

export function downloadText(filename: string, text: string, type = "text/plain") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        copyText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
      className="rounded-pill bg-brandsoft px-3 py-1 text-xs font-bold text-brand transition hover:brightness-95"
    >
      {done ? "Copied ✓" : label}
    </button>
  );
}

/** Monospace output block used by the release + incident generators. */
export function CodeBlock({ text, max = "20rem" }: { text: string; max?: string }) {
  return (
    <pre className="scroll-thin overflow-auto whitespace-pre-wrap rounded-tile border border-line bg-canvas p-3 text-[11px] leading-snug text-ink" style={{ maxHeight: max }}>
      {text}
    </pre>
  );
}
