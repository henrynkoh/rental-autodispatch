"use client";

import { useMemo, useState } from "react";

import { AI_METHODS_EXPANDED } from "@/lib/playbook-data";

export function AIMethodsInteractive() {
  const [activeId, setActiveId] = useState<string>(AI_METHODS_EXPANDED[0]?.id ?? "");
  const active = useMemo(
    () => AI_METHODS_EXPANDED.find((m) => m.id === activeId) ?? AI_METHODS_EXPANDED[0],
    [activeId],
  );

  return (
    <div className="mt-10">
      <ul className="grid gap-4 sm:grid-cols-2">
        {AI_METHODS_EXPANDED.map((row) => {
          const isActive = row.id === active?.id;
          return (
            <li key={row.id}>
              <button
                type="button"
                onClick={() => setActiveId(row.id)}
                className={`group w-full rounded-2xl border p-6 text-left transition ${
                  isActive
                    ? "border-lime-400/55 bg-gradient-to-br from-lime-500/20 via-zinc-900/70 to-cyan-500/20 shadow-[0_18px_50px_-20px_rgba(132,204,22,0.45)]"
                    : "border-lime-500/25 bg-gradient-to-br from-lime-500/10 via-zinc-900/50 to-cyan-500/10 hover:border-lime-300/45 hover:from-lime-500/15"
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-wide text-lime-300/90">{row.title}</p>
                <p className="mt-2 text-xs uppercase tracking-wider text-cyan-300/80">{row.tag}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{row.desc}</p>
                <p className="mt-4 text-xs font-semibold text-zinc-400 group-hover:text-zinc-200">
                  {isActive ? "Expanded below" : "Click to expand full automation plan"}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      {active ? (
        <article className="mt-6 rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-zinc-950/95 via-zinc-900/90 to-cyan-950/25 p-6 shadow-[0_26px_90px_-45px_rgba(6,182,212,0.45)] sm:p-8">
          <header className="border-b border-white/10 pb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300/90">{active.tag}</p>
            <h3 className="mt-2 text-2xl font-bold text-white">{active.title}</h3>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-zinc-300">{active.desc}</p>
          </header>

          <section className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-lime-300/90">Allocated agent set</h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {active.agentRoster.map((agent) => (
                <li key={agent} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-200">
                  {agent}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-lime-300/90">Department functions & handoffs</h4>
            <div className="mt-3 grid gap-4 lg:grid-cols-3">
              {active.departmentWorkstreams.map((w) => (
                <div key={w.department} className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
                  <p className="text-sm font-semibold text-white">{w.department}</p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{w.mission}</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-zinc-300">
                    {w.activities.map((a) => (
                      <li key={a} className="border-l border-cyan-500/30 pl-2.5">
                        {a}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-cyan-300/80">Dispatch events</p>
                  <ul className="mt-2 space-y-1 text-[11px] text-cyan-100/90">
                    {w.handoffEvents.map((e) => (
                      <li key={e} className="font-mono">
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-lime-300/90">Autonomous dispatch sequence</h4>
              <ol className="mt-3 space-y-2 text-sm text-zinc-300">
                {active.dispatchSequence.map((s) => (
                  <li key={s} className="border-l-2 border-lime-500/35 pl-3">
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-lime-300/90">Automation backlog (next 30 days)</h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                {active.automationBacklog.map((b) => (
                  <li key={b} className="border-l-2 border-cyan-500/35 pl-3">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-8 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-lime-300/90">KPIs</h4>
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                {active.kpis.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-lime-300/90">Guardrails</h4>
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                {active.guardrails.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-lime-300/90">Deliverables</h4>
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                {active.outputs.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      ) : null}
    </div>
  );
}
