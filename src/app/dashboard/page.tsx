import type { Metadata } from "next";

import { RentalHQ } from "@/components/dashboard/RentalHQ";

export const metadata: Metadata = {
  title: "Rental HQ",
  description: "Strategic command — portfolio metrics, calendar, and property links.",
};

export default function DashboardPage() {
  return <RentalHQ embed={false} />;
}
