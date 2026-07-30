import { notFound } from "next/navigation";
import { sessions, sessionById } from "@/lib/data";
import { SessionDetail } from "./session-detail";

export function generateStaticParams() {
  return sessions.map((s) => ({ id: s.id }));
}

export default async function SessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = sessionById(id);
  if (!session) notFound();
  return <SessionDetail sessionId={id} />;
}
