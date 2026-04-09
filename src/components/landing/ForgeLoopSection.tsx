"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import { ELEVEN_AGENTS, RENTAL_SERVICE_LINES } from "@/lib/curriculum-days";
import {
  ELEVEN_AGENT_SLUGS,
  FORGE_LOOP_DETAILS,
  type ForgeLoopDetail,
} from "@/lib/forge-loop-details";

const PHASE_ROWS = [
  {
    key: "evaluate",
    label: "Evaluate",
    blurb: "Score listing or packet readiness — rubrics you own; agents never replace counsel, courts, or vendors.",
  },
  {
    key: "implement",
    label: "Implement",
    blurb: "Draft checklists, templates, and repo artifacts from redacted inputs; critic blocks scope creep.",
  },
  {
    key: "critique",
    label: "Critique",
    blurb: "Reviewers + security catch PII risks and weak citations before anything leaves your vault.",
  },
  {
    key: "retro",
    label: "Retro",
    blurb: "Capture what failed in prompts; update skills and hooks after each cohort week.",
  },
] as const;

function DetailBody({ detail, titleId }: { detail: ForgeLoopDetail; titleId: string }) {
  return (
    <div className="prose-sb max-w-none">
      <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400/90">{detail.eyebrow}</p>
      <h2 id={titleId} className="mt-2 text-xl font-bold text-white sm:text-2xl">
        {detail.title}
      </h2>
      <div className="mt-6 space-y-8">
        {detail.sections.map((section, si) => (
          <section key={`${detail.id}-${si}-${section.heading}`}>
            <h3 className="text-base font-semibold text-zinc-200">{section.heading}</h3>
            {(section.paragraphs ?? []).map((p, pi) => (
              <p key={`${section.heading}-${pi}`} className="mt-3 text-sm leading-relaxed text-zinc-400">
                {p}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-zinc-400">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
            {section.links && section.links.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-teal-400 underline-offset-4 hover:text-teal-300 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </div>
  );
}

export function ForgeLoopSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const openKey = useCallback((key: string) => {
    if (!FORGE_LOOP_DETAILS[key]) return;
    setActiveKey(key);
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    const onClose = () => setActiveKey(null);
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el || !activeKey) return;
    if (!FORGE_LOOP_DETAILS[activeKey]) return;
    if (typeof el.showModal !== "function") return;
    if (!el.open) {
      el.showModal();
    }
  }, [activeKey]);

  const detail = activeKey ? FORGE_LOOP_DETAILS[activeKey] : null;

  return (
    <>
      <section id="forge-loop" className="landing-section border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-cyan-400/90">Forge loop</h2>
          <p className="mt-2 text-3xl font-bold text-white">Five service lines · eleven agent roles</p>
          <p className="mt-3 max-w-3xl text-zinc-400">
            Same stack as the Forge reference build: specialized agents, slash commands, skills, and MCP — mapped here to
            listings, screening, leases, rent/reminders, and visits/maintenance/comms. Humans approve money movement,
            notices, and tenant-facing messages.{" "}
            <span className="text-zinc-500">Click any card or tag below for a full guide.</span>
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RENTAL_SERVICE_LINES.map((line) => (
              <button
                key={line.id}
                type="button"
                onClick={() => openKey(line.id)}
                className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-zinc-900/60 p-5 text-left transition hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-cyan-300">{line.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-zinc-400">{line.blurb}</span>
                <span className="mt-3 inline-block text-xs font-medium text-teal-400/90">Open full guide →</span>
              </button>
            ))}
          </div>

          <p className="mt-10 text-xs font-semibold uppercase tracking-widest text-zinc-500">Forge agent roles (unchanged)</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {ELEVEN_AGENTS.map((name, i) => {
              const slug = ELEVEN_AGENT_SLUGS[i];
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => openKey(slug)}
                  className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-left text-xs font-medium text-cyan-100 transition hover:border-cyan-400/60 hover:bg-cyan-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  {name}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PHASE_ROWS.map((row) => (
              <button
                key={row.key}
                type="button"
                onClick={() => openKey(row.key)}
                className="rounded-2xl border border-cyan-500/25 bg-zinc-900/50 p-5 text-left transition hover:border-cyan-400/45 hover:bg-zinc-900/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-cyan-300">{row.label}</span>
                <span className="mt-2 block text-sm text-zinc-400">{row.blurb}</span>
                <span className="mt-3 inline-block text-xs font-medium text-teal-400/90">Details →</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="forge-loop-dialog max-h-[min(90vh,48rem)] w-[min(100%,42rem)] max-w-[100vw] overflow-hidden rounded-2xl border border-cyan-500/30 bg-zinc-950 p-0 text-zinc-100 shadow-2xl shadow-black/60 backdrop:bg-black/75"
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {detail ? (
          <div className="flex max-h-[min(90vh,48rem)] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={close}
                className="ml-auto shrink-0 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Close
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-4 sm:px-6 sm:pb-8">
              <DetailBody detail={detail} titleId={titleId} />
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
