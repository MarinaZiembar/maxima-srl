import type { Metadata } from "next";
import { CabeceraPagina, Contenedor } from "@/components/Bloques";
import { ListaNoticias } from "@/components/Noticias";

export const metadata: Metadata = {
  title: "Novedades",
  description: "Noticias y novedades de Máxima srl.",
  alternates: { canonical: "/novedades/" },
};

export default function Novedades() {
  return (
    <>
      <CabeceraPagina etiqueta="Novedades" titulo="Novedades" gris="de Máxima" />
      <section className="py-16 lg:py-24">
        <Contenedor>
          <ListaNoticias />
        </Contenedor>
      </section>
    </>
  );
}
