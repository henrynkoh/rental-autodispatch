import type { CommunicationEntry, HQCalendarEvent, RentalProperty } from "./types";

export const RENTAL_PROPERTIES: RentalProperty[] = [
  {
    id: "prop-aurora",
    address: "1842 NE 95th St",
    city: "Seattle",
    state: "WA",
    zip: "98115",
    afhLicensedBeds: 6,
    occupiedBeds: 6,
    openWorkOrders: 1,
    openWorkOrdersCritical: 0,
    tenants: [
      {
        id: "t-aurora-1",
        name: "Margaret Chen",
        email: "m.chen.family@example.com",
        phone: "+1 206-555-0142",
        website: "https://aurora-afh.example.org",
        rentStart: "2024-03-01",
        rentExpiration: "2026-08-31",
        rentAmount: 5200,
        rentSchedule: "monthly",
      },
    ],
  },
  {
    id: "prop-cascade",
    address: "5220 196th St SW",
    city: "Lynnwood",
    state: "WA",
    zip: "98036",
    afhLicensedBeds: 8,
    occupiedBeds: 7,
    openWorkOrders: 2,
    openWorkOrdersCritical: 1,
    tenants: [
      {
        id: "t-cascade-1",
        name: "James Okonkwo",
        email: "j.okonkwo@example.com",
        phone: "+1 425-555-0199",
        rentStart: "2023-11-15",
        rentExpiration: "2026-11-14",
        rentAmount: 6800,
        rentSchedule: "monthly",
      },
      {
        id: "t-cascade-2",
        name: "Elena Vasquez (co-guardian billing)",
        email: "e.vasquez.billing@example.com",
        phone: "+1 425-555-0177",
        website: "https://cascade-care.example.com",
        rentStart: "2025-01-01",
        rentExpiration: "2026-12-31",
        rentAmount: 2100,
        rentSchedule: "monthly",
      },
    ],
  },
  {
    id: "prop-olympic",
    address: "901 Harbor View Dr",
    city: "Bremerton",
    state: "WA",
    zip: "98312",
    afhLicensedBeds: 6,
    occupiedBeds: 5,
    openWorkOrders: 0,
    tenants: [
      {
        id: "t-olympic-1",
        name: "Robert & Linda Park",
        email: "parks.olympic@example.com",
        phone: "+1 360-555-0104",
        rentStart: "2025-06-01",
        rentExpiration: "2026-05-31",
        rentAmount: 4950,
        rentSchedule: "monthly",
      },
    ],
  },
  {
    id: "prop-rainier",
    address: "33018 Enumclaw Rd",
    city: "Enumclaw",
    state: "WA",
    zip: "98022",
    afhLicensedBeds: 8,
    occupiedBeds: 8,
    openWorkOrders: 5,
    openWorkOrdersCritical: 2,
    tenants: [
      {
        id: "t-rainier-1",
        name: "Sunrise Adult Family Home LLC (operator)",
        email: "ops@sunrise-afh.example.com",
        phone: "+1 360-555-0133",
        website: "https://sunrise-afh.example.com",
        rentStart: "2022-01-01",
        rentExpiration: "2027-01-01",
        rentAmount: 0,
        rentSchedule: "annual",
      },
    ],
  },
  {
    id: "prop-salish",
    address: "775 Marine Dr",
    city: "Bellingham",
    state: "WA",
    zip: "98225",
    afhLicensedBeds: 6,
    occupiedBeds: 6,
    openWorkOrders: 1,
    tenants: [
      {
        id: "t-salish-1",
        name: "Harbor Lights AFH",
        email: "contact@harborlights-afh.example.org",
        phone: "+1 360-555-0166",
        website: "https://harborlights-afh.example.org",
        rentStart: "2024-09-01",
        rentExpiration: "2026-09-30",
        rentAmount: 5400,
        rentSchedule: "monthly",
      },
    ],
  },
  {
    id: "prop-vashon",
    address: "11204 SW 204th St",
    city: "Vashon",
    state: "WA",
    zip: "98070",
    afhLicensedBeds: 4,
    occupiedBeds: 4,
    openWorkOrders: 0,
    tenants: [
      {
        id: "t-vashon-1",
        name: "Island Care Partners",
        email: "billing@islandcare.example.com",
        phone: "+1 206-555-0120",
        rentStart: "2025-02-01",
        rentExpiration: "2026-07-31",
        rentAmount: 4100,
        rentSchedule: "monthly",
      },
    ],
  },
];

export const HQ_CALENDAR_EVENTS: HQCalendarEvent[] = [
  { id: "e1", date: "2026-04-01", propertyId: "prop-cascade", category: "rent", title: "Rent due — Cascade", detail: "ACH batch" },
  { id: "e2", date: "2026-04-02", propertyId: "prop-aurora", category: "maintenance", title: "HVAC inspection", detail: "Vendor: North Sound" },
  { id: "e3", date: "2026-04-03", propertyId: "prop-rainier", category: "compliance", title: "Fire drill log due", detail: "RCS documentation" },
  { id: "e4", date: "2026-04-05", propertyId: "prop-salish", category: "leasing", title: "Renewal window opens", detail: "90-day notice prep" },
  { id: "e5", date: "2026-04-07", propertyId: "prop-olympic", category: "rent", title: "Partial payment received", detail: "Ledger reconcile" },
  { id: "e6", date: "2026-04-08", propertyId: "prop-rainier", category: "maintenance", title: "Roof follow-up", detail: "Critical WO #4412" },
  { id: "e7", date: "2026-04-10", propertyId: "prop-aurora", category: "compliance", title: "ALTSA survey prep", detail: "Mock walkthrough" },
  { id: "e8", date: "2026-04-10", propertyId: "prop-vashon", category: "reporting", title: "Owner distribution", detail: "Q1 rollup" },
  { id: "e9", date: "2026-04-12", propertyId: "prop-cascade", category: "rent", title: "2nd notice draft", detail: "Attorney review" },
  { id: "e10", date: "2026-04-15", propertyId: "prop-salish", category: "rent", title: "Rent due — Salish", detail: "Portal reminders" },
  { id: "e11", date: "2026-04-18", propertyId: "prop-olympic", category: "maintenance", title: "Move-out paint", detail: "Unit B" },
  { id: "e12", date: "2026-04-22", propertyId: "prop-rainier", category: "leasing", title: "Lease amendment", detail: "Bed count documentation" },
  { id: "e13", date: "2026-04-25", propertyId: "prop-aurora", category: "maintenance", title: "Generator test", detail: "Quarterly" },
  { id: "e14", date: "2026-04-28", propertyId: "prop-vashon", category: "compliance", title: "Medication room audit", detail: "Internal QA" },
  { id: "e15", date: "2026-04-30", propertyId: "prop-cascade", category: "reporting", title: "Month-end close", detail: "All properties" },
];

export const DEMO_COMMUNICATIONS: CommunicationEntry[] = [
  {
    id: "c1",
    propertyId: "prop-aurora",
    at: "2026-04-08T14:22:00",
    channel: "email",
    direction: "outbound",
    subject: "April rent reminder",
    summary: "Sent friendly reminder; tenant acknowledged same day.",
  },
  {
    id: "c2",
    propertyId: "prop-aurora",
    at: "2026-04-09T09:05:00",
    channel: "call",
    direction: "inbound",
    summary: "Family asked about survey timeline; logged for compliance folder.",
  },
  {
    id: "c3",
    propertyId: "prop-cascade",
    at: "2026-04-07T16:40:00",
    channel: "sms",
    direction: "outbound",
    summary: "Vendor ETA for critical repair — screenshot in WO #4410.",
  },
  {
    id: "c4",
    propertyId: "prop-cascade",
    at: "2026-04-10T11:00:00",
    channel: "portal",
    direction: "inbound",
    summary: "Maintenance request: hallway handrail — triaged to maintenance queue.",
  },
  {
    id: "c5",
    propertyId: "prop-rainier",
    at: "2026-04-06T08:30:00",
    channel: "email",
    direction: "inbound",
    subject: "Insurance certificate",
    summary: "Updated COI filed under prop-rainier/vendor/2026.",
  },
  {
    id: "c6",
    propertyId: "prop-olympic",
    at: "2026-04-04T13:15:00",
    channel: "in_person",
    direction: "outbound",
    summary: "Move-out walkthrough scheduled for 4/20.",
  },
  {
    id: "c7",
    propertyId: "prop-salish",
    at: "2026-04-05T10:00:00",
    channel: "email",
    direction: "outbound",
    subject: "Renewal options",
    summary: "Sent 90-day renewal summary; awaiting guardian signature.",
  },
  {
    id: "c8",
    propertyId: "prop-vashon",
    at: "2026-04-09T17:00:00",
    channel: "call",
    direction: "outbound",
    summary: "Ferry schedule coordination for inspection 4/16.",
  },
];

export function getPropertyById(id: string): RentalProperty | undefined {
  return RENTAL_PROPERTIES.find((p) => p.id === id);
}

export function listPropertyIds(): string[] {
  return RENTAL_PROPERTIES.map((p) => p.id);
}

export function getBaseCommunications(propertyId: string): CommunicationEntry[] {
  return DEMO_COMMUNICATIONS.filter((c) => c.propertyId === propertyId).sort((a, b) => b.at.localeCompare(a.at));
}

/** Aggregate HQ metrics from portfolio (demo). */
export function computeHQMetrics() {
  const units = RENTAL_PROPERTIES.reduce((sum, p) => sum + p.afhLicensedBeds, 0);
  const occupied = RENTAL_PROPERTIES.reduce((sum, p) => sum + p.occupiedBeds, 0);
  const occupancyPct = units > 0 ? (occupied / units) * 100 : 0;
  const openWo = RENTAL_PROPERTIES.reduce((sum, p) => sum + p.openWorkOrders, 0);
  const crit = RENTAL_PROPERTIES.reduce((sum, p) => sum + (p.openWorkOrdersCritical ?? 0), 0);
  const now = new Date();
  const in90 = new Date(now);
  in90.setDate(in90.getDate() + 90);
  let renewals90 = 0;
  for (const p of RENTAL_PROPERTIES) {
    for (const t of p.tenants) {
      const exp = new Date(t.rentExpiration);
      if (exp <= in90 && exp >= now) renewals90 += 1;
    }
  }
  return {
    units,
    occupancyPct,
    rentCollectedPct: 98.1,
    openWorkOrders: openWo,
    openWorkOrdersCritical: crit,
    renewals90d: renewals90,
  };
}
