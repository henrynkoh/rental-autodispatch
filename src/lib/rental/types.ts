export type RentSchedule = "monthly" | "weekly" | "biweekly" | "annual";

export type CommChannel = "email" | "sms" | "call" | "portal" | "in_person";

export type CommunicationEntry = {
  id: string;
  propertyId: string;
  at: string;
  channel: CommChannel;
  direction: "inbound" | "outbound";
  subject?: string;
  summary: string;
};

export type Tenant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  website?: string;
  rentStart: string;
  rentExpiration: string;
  rentAmount: number;
  rentSchedule: RentSchedule;
};

export type RentalProperty = {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  /** AFH licensed capacity (beds) — e.g. 6, 8 */
  afhLicensedBeds: number;
  /** Current headcount in care / occupancy for metrics */
  occupiedBeds: number;
  tenants: Tenant[];
  openWorkOrders: number;
  openWorkOrdersCritical?: number;
};

export type ActivityCategory = "rent" | "leasing" | "maintenance" | "compliance" | "reporting";

export type HQCalendarEvent = {
  id: string;
  date: string;
  propertyId: string;
  category: ActivityCategory;
  title: string;
  detail?: string;
};

export type ActivityFilter = "all" | ActivityCategory;
