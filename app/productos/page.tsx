import type { Metadata } from "next";
import { CabeceraPagina, Contenedor, LlamadoContacto } from "@/components/Bloques";
import { GrillaProductos } from "@/components/Productos";

export const metadata: Metadata = {
  title: "Productos",
  description: "Forradoras, bobinadoras, checkweiger y balanzas llenadoras: máquinas industriales probadas y confiables.",
  alternates: { canonical: "/productos/" },
};

export default function Productos() {
  return (
    <>
      <CabeceraPagina
        catalogo
        etiqueta="Productos"
        titulo="Productos"
        gris="industriales"
        bajada="Construimos máquinas específicas que se fueron repitiendo a lo largo de los años, y que hoy ofrecemos como productos industriales muy probados y confiables."
      />
      <section className="py-16 lg:py-24">
        <Contenedor>
          <GrillaProductos />
        </Contenedor>
      </section>
      <LlamadoContacto />
    </>
  );
}
