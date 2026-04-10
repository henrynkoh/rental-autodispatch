"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

import { getEventsForDay, getEventsForMonth } from "@/lib/rental/calendar-events";
import { computeHQMetrics, getPropertyById, RENTAL_PROPERTIES } from "@/lib/rental/demo-data";
import type { ActivityFilter, HQCalendarEvent } from "@/lib/rental/types";

const FILTERS: { key: ActivityFilter; label: string; sub: string }[] = [
  { key: "all", label: "All activity", sub: "Portfolio-wide" },
  { key: "rent", label: "Rent & collections", sub: "Due dates, reminders, delinquency" },
  { key: "leasing", label: "Leasing & renewals", sub: "Pipeline, expirations, move flow" },
  { key: "maintenance", label: "Maintenance & turns", sub: "Work orders, inspections, vendors" },
  { key: "compliance", label: "Compliance & notices", sub: "Audits, statutory windows" },
  { key: "reporting", label: "Owner & HQ reporting", sub: "Rollups, distributions" },
];

function pad2(n: number) {
  return n < 10 ? `0${n}` : String(n);
}

function toISODate(y: number, m: number, d: number) {
  return `${y}-${pad2(m + 1)}-${pad2(d)}`;
}

function categoryIcon(cat: HQCalendarEvent["category"]): string {
  switch (cat) {
    case "rent":
      return "◆";
    case "leasing":
      return "◇";
    case "maintenance":
      return "!";
    case "compliance":
      return "◎";
    case "reporting":
      return "★";
    default:
      return "•";
  }
}

function categoryColor(cat: HQCalendarEvent["category"]): string {
  switch (cat) {
    case "rent":
      return "text-amber-400";
    case "leasing":
      return "text-violet-400";
    case "maintenance":
      return "text-orange-400";
    case "compliance":
      return "text-cyan-400";
    case "reporting":
      return "text-fuchsia-400";
    default:
      return "text-zinc-400";
  }
}

type Props = {
  /** When true (e.g. iframe on home), emphasize “Open as page”. */
  embed?: boolean;
};

export function RentalHQ({ embed = false }: Props) {
  const today = new Date();
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [filter, setFilter] = useState<ActivityFilter>("all");
  const [selectedDay, setSelectedDay] = useState<string | null>(() =>
    toISODate(today.getFullYear(), today.getMonth(), today.getDate()),
  );

  const year = cursor.getFullYear();
  const monthIndex = cursor.getMonth();
  const monthLabel = cursor.toLocaleString("en-US", { month: "long", year: "numeric" });

  const eventsInMonth = useMemo(
    () => getEventsForMonth(year, monthIndex, filter),
    [year, monthIndex, filter],
  );

  const eventsByDay = useMemo(() => {
    const m = new Map<string, HQCalendarEvent[]>();
    for (const e of eventsInMonth) {
      const list = m.get(e.date) ?? [];
      list.push(e);
      m.set(e.date, list);
    }
    return m;
  }, [eventsInMonth]);

  const firstDow = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const weeks = useMemo(() => {
    const cells: ({ day: number } | null)[] = [];
    for (let i = 0; i < firstDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d });
    while (cells.length % 7 !== 0) cells.push(null);
    const rows: ({ day: number } | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
    return rows;
  }, [firstDow, daysInMonth]);

  const dayEvents = selectedDay ? getEventsForDay(selectedDay, filter) : [];

  const metrics = useMemo(() => computeHQMetrics(), []);

  const openDashboardPage = useCallback(() => {
    window.open("/dashboard", "_blank", "noopener,noreferrer");
  }, []);

  return (
    <div className="min-h-0 bg-gradient-to-b from-slate-950 via-zinc-950 to-slate-950 text-zinc-100">
      <div className="border-b border-white/10 bg-slate-950/90 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-white">Rental HQ</h1>
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
              Strategic command
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={openDashboardPage}
              className="rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 py-2 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/25"
            >
              Open as page
            </button>
            <Link
              href="/"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/10"
            >
              ← Site home
            </Link>
          </div>
        </div>
        {embed ? (
          <p className="mx-auto mt-3 max-w-7xl text-xs text-zinc-500">
            Preview embed — use <strong className="text-zinc-400">Open as page</strong> for the full dashboard in a new tab.
          </p>
        ) : null}
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <MetricCard label="Units" value={String(metrics.units)} valueClass="text-white" />
          <MetricCard label="Occupancy" value={`${metrics.occupancyPct.toFixed(1)}%`} valueClass="text-emerald-400" />
          <MetricCard label="Rent collected" value={`${metrics.rentCollectedPct}%`} valueClass="text-amber-300" />
          <MetricCard
            label="Open work orders"
            value={`${metrics.openWorkOrders}`}
            sub={metrics.openWorkOrdersCritical > 0 ? `${metrics.openWorkOrdersCritical} crit` : undefined}
            valueClass="text-orange-400"
          />
          <MetricCard label="Renewals 90d" value={String(metrics.renewals90d)} valueClass="text-violet-300" />
        </div>

        <div className="mt-8">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Headquarters functions</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`max-w-full rounded-2xl border px-4 py-3 text-left transition ${
                  filter === f.key
                    ? "border-sky-500/60 bg-sky-500/10 ring-1 ring-sky-500/30"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20"
                }`}
              >
                <span className="block text-sm font-semibold text-white">{f.label}</span>
                <span className="mt-0.5 block text-xs text-zinc-500">{f.sub}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4 shadow-xl shadow-black/40">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h2 className="text-lg font-semibold text-white">{monthLabel}</h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous month"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-zinc-300 hover:bg-white/5"
                    onClick={() => setCursor(new Date(year, monthIndex - 1, 1))}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/5"
                    onClick={() => {
                      const n = new Date();
                      setCursor(new Date(n.getFullYear(), n.getMonth(), 1));
                      setSelectedDay(toISODate(n.getFullYear(), n.getMonth(), n.getDate()));
                    }}
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    aria-label="Next month"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-zinc-300 hover:bg-white/5"
                    onClick={() => setCursor(new Date(year, monthIndex + 1, 1))}
                  >
                    →
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-wide text-zinc-500">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="py-2">
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid gap-1">
                {weeks.map((row, wi) => (
                  <div key={wi} className="grid grid-cols-7 gap-1">
                    {row.map((cell, ci) => {
                      if (!cell) return <div key={ci} className="min-h-[4.5rem] rounded-xl bg-transparent" />;
                      const iso = toISODate(year, monthIndex, cell.day);
                      const dayEv = eventsByDay.get(iso) ?? [];
                      const isSelected = selectedDay === iso;
                      return (
                        <button
                          key={iso}
                          type="button"
                          onClick={() => setSelectedDay(iso)}
                          className={`flex min-h-[4.5rem] flex-col rounded-xl border p-1.5 text-left transition ${
                            isSelected
                              ? "border-sky-500/70 bg-sky-500/10 ring-1 ring-sky-500/30"
                              : "border-white/10 bg-white/[0.02] hover:border-white/20"
                          }`}
                        >
                          <span className="text-xs font-semibold text-zinc-300">{cell.day}</span>
                          <div className="mt-1 flex flex-wrap gap-0.5">
                            {dayEv.slice(0, 4).map((ev) => (
                              <span
                                key={ev.id}
                                className={`text-[10px] leading-none ${categoryColor(ev.category)}`}
                                title={ev.title}
                              >
                                {categoryIcon(ev.category)}
                              </span>
                            ))}
                            {dayEv.length > 4 ? (
                              <span className="text-[9px] text-zinc-500">+{dayEv.length - 4}</span>
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Day detail</h3>
              {selectedDay ? (
                <>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {new Date(selectedDay + "T12:00:00").toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  {dayEvents.length === 0 ? (
                    <p className="mt-4 text-sm text-zinc-500">No activities in this category for this day.</p>
                  ) : (
                    <ul className="mt-4 space-y-3">
                      {dayEvents.map((ev) => {
                        const prop = getPropertyById(ev.propertyId);
                        return (
                          <li
                            key={ev.id}
                            className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className={`shrink-0 text-lg ${categoryColor(ev.category)}`} aria-hidden>
                                {categoryIcon(ev.category)}
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="font-medium text-white">{ev.title}</p>
                                {ev.detail ? <p className="mt-1 text-xs text-zinc-500">{ev.detail}</p> : null}
                                {prop ? (
                                  <Link
                                    href={`/properties/${ev.propertyId}`}
                                    className="mt-2 inline-block text-xs font-semibold text-teal-400 hover:underline"
                                  >
                                    {prop.address}, {prop.city} →
                                  </Link>
                                ) : null}
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </>
              ) : (
                <p className="mt-4 text-sm text-zinc-500">Select a calendar day to see HQ activities and linked properties.</p>
              )}
            </div>
            <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/20 p-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Demo data</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                Calendar marks show activity categories. Replace <code className="rounded bg-white/10 px-1 text-xs">getEventsForMonth</code>{" "}
                in <code className="rounded bg-white/10 px-1 text-xs">src/lib/rental/calendar-events.ts</code> with your API.
              </p>
              <Link
                href="/properties/prop-aurora"
                className="mt-4 inline-flex text-sm font-medium text-teal-400 hover:underline"
              >
                Sample property record →
              </Link>
            </div>
          </div>
        </div>

        <section className="mt-12 rounded-2xl border border-white/10 bg-slate-900/30 p-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500">All rental properties</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {RENTAL_PROPERTIES.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/properties/${p.id}`}
                  className="block rounded-xl border border-white/10 bg-black/20 p-4 transition hover:border-teal-500/40 hover:bg-teal-500/5"
                >
                  <span className="font-medium text-white">{p.address}</span>
                  <span className="mt-1 block text-xs text-zinc-500">
                    {p.city}, {p.state} · {p.afhLicensedBeds} licensed beds · {p.occupiedBeds} occupied
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  sub,
  valueClass,
}: {
  label: string;
  value: string;
  sub?: string;
  valueClass: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-4">
      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{label}</p>
      <p className={`mt-2 text-2xl font-black tabular-nums ${valueClass}`}>{value}</p>
      {sub ? <p className="mt-1 text-xs text-orange-300/90">{sub}</p> : null}
    </div>
  );
}
