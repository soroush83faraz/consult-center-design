import { notFound } from "next/navigation";
import { consultantById } from "@/lib/data";
import { ConsultantDetail } from "./consultant-detail";

export default async function ConsultantPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!consultantById(id)) notFound();
  return <ConsultantDetail consultantId={id} />;
}
