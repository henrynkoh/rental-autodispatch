"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { appendExtraComm, loadExtraComms } from "@/lib/rental/comms-storage";
import type { CommunicationEntry, RentalProperty, RentSchedule, Tenant } from "@/lib/rental/types";

function formatMoney(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

function scheduleLabel(s: RentSchedule) {
  switch (s) {
    case "monthly":
      return "Monthly";
    case "weekly":
      return "Weekly";
    case "biweekly":
      return "Bi-weekly";
    case "annual":
      return "Annual";
    default:
      return s;
  }
}

type Props = {
  property: RentalProperty;
  baseCommunications: CommunicationEntry[];
};

export function PropertyDetailView({ property, baseCommunications }: Props) {
  const [extra, setExtra] = useState<CommunicationEntry[]>([]);

  useEffect(() => {
    const all = loadExtraComms();
    setExtra(all[property.id] ?? []);
  }, [property.id]);

  const communications = useMemo(() => {
    const merged = [...extra, ...baseCommunications];
    merged.sort((a, b) => b.at.localeCompare(a.at));
    return merged;
  }, [extra, baseCommunications]);

  const [summary, setSummary] = useState("");
  const [channel, setChannel] = useState<CommunicationEntry["channel"]>("email");
  const [direction, setDirection] = useState<CommunicationEntry["direction"]>("outbound");

  const addComm = useCallback(() => {
    const text = summary.trim();
    if (!text) return;
    const entry: CommunicationEntry = {
      id: `local-${Date.now()}`,
      propertyId: property.id,
      at: new Date().toISOString(),
      channel,
      direction,
      summary: text,
    };
    appendExtraComm(property.id, entry);
    setExtra(loadExtraComms()[property.id] ?? []);
    setSummary("");
  }, [summary, channel, direction, property.id]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
        <Link href="/dashboard" className="transition hover:text-white">
          Rental HQ
        </Link>
        <span>·</span>
        <span className="text-zinc-600">Property</span>
      </div>

      <h1 className="mt-6 text-2xl font-bold text-white sm:text-3xl">{property.address}</h1>
      <p className="mt-1 text-sm text-zinc-400">
        {property.city}, {property.state} {property.zip}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">AFH licensed beds</p>
          <p className="mt-2 text-2xl font-black text-teal-300">{property.afhLicensedBeds}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Occupied beds</p>
          <p className="mt-2 text-2xl font-black text-emerald-300">{property.occupiedBeds}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Open work orders</p>
          <p className="mt-2 text-2xl font-black text-orange-300">{property.openWorkOrders}</p>
          {property.openWorkOrdersCritical ? (
            <p className="mt-1 text-xs text-red-400">{property.openWorkOrdersCritical} critical</p>
          ) : null}
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-lg font-semibold text-white">Tenants &amp; rent</h2>
        <ul className="mt-4 space-y-6">
          {property.tenants.map((t: Tenant) => (
            <li key={t.id} className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5">
              <p className="font-semibold text-white">{t.name}</p>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-500">Email</dt>
                  <dd>
                    <a href={`mailto:${t.email}`} className="text-teal-400 hover:underline">
                      {t.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-500">Phone</dt>
                  <dd>
                    <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="text-teal-400 hover:underline">
                      {t.phone}
                    </a>
                  </dd>
                </div>
                {t.website ? (
                  <div className="sm:col-span-2">
                    <dt className="text-xs uppercase tracking-wide text-zinc-500">Website</dt>
                    <dd>
                      <a href={t.website} target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:underline">
                        {t.website}
                      </a>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-500">Rent start</dt>
                  <dd className="text-zinc-300">{t.rentStart}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-500">Rent expiration</dt>
                  <dd className="text-zinc-300">{t.rentExpiration}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-500">Rent amount</dt>
                  <dd className="text-zinc-200">{formatMoney(t.rentAmount)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-zinc-500">Rent schedule</dt>
                  <dd className="text-zinc-300">{scheduleLabel(t.rentSchedule)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold text-white">Communication record &amp; history</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Demo entries ship with the app. New entries persist in this browser via localStorage.
        </p>

        <div className="mt-6 rounded-2xl border border-teal-500/20 bg-teal-500/5 p-5">
          <h3 className="text-sm font-semibold text-teal-200">Log new communication</h3>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <label className="text-xs text-zinc-500">
              Channel
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value as CommunicationEntry["channel"])}
                className="mt-1 block w-full rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white sm:w-40"
              >
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="call">Call</option>
                <option value="portal">Portal</option>
                <option value="in_person">In person</option>
              </select>
            </label>
            <label className="text-xs text-zinc-500">
              Direction
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value as CommunicationEntry["direction"])}
                className="mt-1 block w-full rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white sm:w-40"
              >
                <option value="outbound">Outbound</option>
                <option value="inbound">Inbound</option>
              </select>
            </label>
            <label className="min-w-0 flex-1 text-xs text-zinc-500">
              Summary
              <input
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="What was discussed or sent?"
                className="mt-1 block w-full rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white"
              />
            </label>
            <div className="flex items-end">
              <button
                type="button"
                onClick={addComm}
                className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-500"
              >
                Add entry
              </button>
            </div>
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          {communications.map((c) => (
            <li key={c.id} className="rounded-xl border border-white/10 bg-zinc-900/30 px-4 py-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  {new Date(c.at).toLocaleString()}
                </span>
                <span className="text-xs text-zinc-400">
                  {c.channel} · {c.direction}
                </span>
              </div>
              {c.subject ? <p className="mt-1 font-medium text-zinc-200">{c.subject}</p> : null}
              <p className="mt-1 text-zinc-400">{c.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
