import { notFound } from "next/navigation";

import { PropertyDetailView } from "@/components/properties/PropertyDetailView";
import { getBaseCommunications, getPropertyById, listPropertyIds } from "@/lib/rental/demo-data";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return listPropertyIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const p = getPropertyById(id);
  if (!p) return { title: "Not found" };
  return { title: `${p.address} — Property` };
}

export default async function PropertyPage({ params }: Props) {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) notFound();
  const baseCommunications = getBaseCommunications(id);

  return <PropertyDetailView property={property} baseCommunications={baseCommunications} />;
}
