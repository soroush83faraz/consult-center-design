import { notFound } from "next/navigation";
import { consultants, consultantById } from "@/lib/data";
import { ConsultantDetail } from "./consultant-detail";

export function generateStaticParams() {
  return consultants.map((c) => ({ id: c.id }));
}

export default async function ConsultantPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!consultantById(id)) notFound();
  return <ConsultantDetail consultantId={id} />;
}
