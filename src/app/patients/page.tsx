import { Suspense } from "react";
import { PatientsView } from "./patients-view";

export default function PatientsPage() {
  return (
    <Suspense fallback={<div className="h-40 skeleton rounded-2xl" />}>
      <PatientsView />
    </Suspense>
  );
}
