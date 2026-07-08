import { notFound } from "next/navigation";
import { patientById } from "@/lib/data";
import { PatientProfile } from "./patient-profile";

export default async function PatientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!patientById(id)) notFound();
  return <PatientProfile patientId={id} />;
}
