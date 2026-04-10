import type { CommunicationEntry } from "./types";

const STORAGE_KEY = "rmh-extra-comms-v1";

export type StoredExtraComms = Record<string, CommunicationEntry[]>;

function safeParse(raw: string | null): StoredExtraComms {
  if (!raw) return {};
  try {
    const v = JSON.parse(raw) as unknown;
    if (v && typeof v === "object" && !Array.isArray(v)) return v as StoredExtraComms;
  } catch {
    /* ignore */
  }
  return {};
}

export function loadExtraComms(): StoredExtraComms {
  if (typeof window === "undefined") return {};
  return safeParse(window.localStorage.getItem(STORAGE_KEY));
}

export function saveExtraCommsForProperty(propertyId: string, entries: CommunicationEntry[]): void {
  if (typeof window === "undefined") return;
  const all = loadExtraComms();
  all[propertyId] = entries;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function appendExtraComm(propertyId: string, entry: CommunicationEntry): CommunicationEntry[] {
  const all = loadExtraComms();
  const prev = all[propertyId] ?? [];
  const next = [entry, ...prev];
  all[propertyId] = next;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  return next;
}
