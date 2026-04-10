import { HQ_CALENDAR_EVENTS } from "./demo-data";
import type { ActivityFilter, HQCalendarEvent } from "./types";

function inMonth(isoDate: string, year: number, monthIndex: number): boolean {
  const d = new Date(isoDate + "T12:00:00");
  return d.getFullYear() === year && d.getMonth() === monthIndex;
}

/**
 * HQ calendar feed — replace with API fetch in production.
 */
export function getEventsForMonth(year: number, monthIndex: number, filter: ActivityFilter = "all"): HQCalendarEvent[] {
  return HQ_CALENDAR_EVENTS.filter((e) => {
    if (!inMonth(e.date, year, monthIndex)) return false;
    if (filter === "all") return true;
    return e.category === filter;
  });
}

export function getEventsForDay(isoDay: string, filter: ActivityFilter = "all"): HQCalendarEvent[] {
  return HQ_CALENDAR_EVENTS.filter((e) => {
    if (e.date !== isoDay) return false;
    if (filter === "all") return true;
    return e.category === filter;
  });
}
