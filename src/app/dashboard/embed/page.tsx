import { RentalHQ } from "@/components/dashboard/RentalHQ";

/** For iframe embed on the marketing home page (no duplicate site chrome — parent layout hides header). */
export default function DashboardEmbedPage() {
  return <RentalHQ embed />;
}
