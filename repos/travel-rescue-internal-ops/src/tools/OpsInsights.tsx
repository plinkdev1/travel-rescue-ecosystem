import { useEffect, useRef, useState } from "react";
import { Snapshot, SnapshotSource } from "../lib/platformData";
import { ask, SUGGESTED, Answer } from "../lib/insights";
import { Pill } from "../components/ui";

type Msg = { role: "user" | "ops"; text: string; cites?: string[] };

export default function OpsInsights({ snapshot, source }: { snapshot: Snapshot; source: SnapshotSource }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ops",
      text:
        "Ops Insights — ask about the platform in plain language and I'll answer with live numbers from the metrics snapshot. Try a suggestion below, or ask your own.",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (q: string) => {
    const question = q.trim();
    if (!question) return;
    const a: Answer = ask(question, snapshot);
    setMessages((m) => [...m, { role: "user", text: question }, { role: "ops", text: a.text, cites: a.cites }]);
    setInput("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
      <div className="flex h-[34rem] flex-col rounded-tile border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 className="text-base font-extrabold">Ops Insights</h2>
          <Pill tone={source === "live" ? "ok" : "neutral"}>
            {source === "live" ? "live data" : "sample snapshot"} · {snapshot.tenants.length} tenants
          </Pill>
        </div>

        <div className="scroll-thin flex-1 space-y-3 overflow-auto px-5 py-4">
          {messages.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div
                className={`max-w-[85%] rounded-tile px-3 py-2 text-sm ${
                  m.role === "user" ? "bg-brand text-white" : "bg-canvas text-ink"
                }`}
              >
                <p className="whitespace-pre-wrap leading-snug">{m.text}</p>
                {m.cites && m.cites.length > 0 && (
                  <ul className="mt-2 space-y-0.5 border-t border-line/70 pt-2 text-xs text-subtle">
                    {m.cites.map((c, j) => (
                      <li key={j}>• {c}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2 border-t border-line px-5 py-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about GMV, health, incidents, providers…"
            className="flex-1 rounded-pill border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink outline-none focus:border-brand"
          />
          <button type="submit" className="rounded-pill bg-brand px-4 py-2 text-sm font-bold text-white">
            Ask
          </button>
        </form>
      </div>

      <aside className="rounded-tile border border-line bg-white p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-subtle">Try asking</p>
        <div className="mt-3 flex flex-col gap-2">
          {SUGGESTED.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-tile border border-line bg-canvas px-3 py-2 text-left text-xs font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              {s}
            </button>
          ))}
        </div>
        <p className="mt-4 text-[11px] leading-snug text-subtle">
          Answers are computed from the snapshot — deterministic, no data leaves the page. Set{" "}
          <code className="rounded bg-canvas px-1">VITE_METRICS_URL</code> to read live numbers.
        </p>
      </aside>
    </div>
  );
}
