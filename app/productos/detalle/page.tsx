import type { Metadata } from "next";
import { Suspense } from "react";
import { FichaProducto } from "@/components/FichaProducto";

export const metadata: Metadata = { title: "Producto", alternates: { canonical: "/productos/" } };

// Una sola página estática para todas las fichas: el producto se lee de la base al abrirla (?slug=...).
// Así, los productos nuevos que se cargan desde el Excel aparecen sin volver a compilar el sitio.
export default function DetalleProducto() {
  return (
    <Suspense fallback={<div className="h-[70vh]" />}>
      <FichaProducto />
    </Suspense>
  );
}
