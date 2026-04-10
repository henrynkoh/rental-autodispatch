import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PLAYBOOK_IMAGE_BASE, PLAYBOOK_SECTIONS } from "@/lib/playbook-data";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visual playbook",
  description:
    "Eight reference panels: department automations, curriculum, bonus items, tool mix, and autonomous multi-agent dispatch — companion to Rental Management Hub.",
};

export default function VisualPlaybookPage() {
  return (
    <main className="min-w-0 border-b border-white/10 bg-zinc-950 pb-20">
      <div className="border-b border-white/10 bg-gradient-to-br from-cyan-500/10 via-zinc-950 to-violet-500/10 px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300/90">Separated reference</p>
          <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Visual playbook · eight panels
          </h1>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-zinc-400">
            Full transcript of the graphics used in this cohort fork of {SITE_NAME}. Main site content stays on{" "}
            <Link href="/" className="font-medium text-teal-300 underline-offset-4 hover:underline">
              Home
            </Link>
            ; this page holds the detailed diagrams, Korean copy, and implementation notes in one place.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/#ai-methods"
              className="inline-flex rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Jump to summary on Home
            </Link>
            <Link
              href="/prompts"
              className="inline-flex rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/20"
            >
              Prompt library
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-20 px-4 py-16 sm:px-6">
        {PLAYBOOK_SECTIONS.map((section, idx) => (
          <article
            key={section.slug}
            id={section.slug}
            className="scroll-mt-24 rounded-3xl border border-white/10 bg-zinc-900/40 p-6 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.8)] sm:p-8"
          >
            <header className="border-b border-white/10 pb-6">
              <p className="font-mono text-xs text-zinc-500">
                Panel {String(idx + 1).padStart(2, "0")} · {section.slug}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">{section.title}</h2>
              <p className="mt-2 text-sm text-zinc-400">{section.subtitle}</p>
            </header>

            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
              <Image
                src={`${PLAYBOOK_IMAGE_BASE}/${section.imageFile}`}
                alt=""
                width={1600}
                height={900}
                className="h-auto w-full"
                sizes="(max-width: 896px) 100vw, 896px"
                priority={idx === 0}
              />
            </div>

            <div className="mt-8 space-y-6">
              {section.blocks.map((b) => (
                <div key={b.heading}>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-teal-300/90">{b.heading}</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-300">
                    {b.items.map((item) => (
                      <li key={item} className="flex gap-2 border-l-2 border-teal-500/35 pl-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
