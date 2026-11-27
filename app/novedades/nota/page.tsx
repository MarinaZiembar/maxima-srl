import type { Metadata } from "next";
import { Suspense } from "react";
import { NotaCompleta } from "@/components/Noticias";

export const metadata: Metadata = { title: "Novedad", alternates: { canonical: "/novedades/" } };

export default function Nota() {
  return (
    <Suspense fallback={<div className="h-[70vh]" />}>
      <NotaCompleta />
    </Suspense>
  );
}
