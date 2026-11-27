import type { Metadata } from "next";
import { CabeceraPagina, Contenedor, LlamadoContacto, retraso } from "@/components/Bloques";
import { CarruselDesarrollos, type FotoDesarrollo } from "@/components/CarruselDesarrollos";
import { Visor } from "@/components/Galeria";
import { FlechaDer } from "@/components/Iconos";
import desarrollos from "@/content/desarrollos.json";

export const metadata: Metadata = {
  title: "Desarrollos",
  description: "Un desarrollo único para cada necesidad: autopartistas, alimenticias, laboratorios, industria del plástico y más.",
  alternates: { canonical: "/desarrollos/" },
};

// Si una foto tiene título o descripción se muestra debajo; si no, queda solo la imagen.
const FOTOS: FotoDesarrollo[] = [
  { archivo: "chipeadora-de-masa.webp", titulo: "Chipeadora de masa automática" },
  { archivo: "chipeadora-de-masa-2.webp", titulo: "Chipeadora de masa automática" },
  { archivo: "a-medida.webp" },
  { archivo: "asesoramiento.webp" },
  { archivo: "dsc02220.webp" },
  { archivo: "dsc02223.webp" },
  { archivo: "dsc02230.webp" },
  { archivo: "dsc02261.webp" },
  { archivo: "engrafadora.webp", titulo: "Engrafadora múltiple" },
  { archivo: "dsc01727.webp" },
  { archivo: "dsc05336.webp" },
  { archivo: "forra005.webp" },
  { archivo: "forradora-alta-velocidad.webp" },
  { archivo: "dsc01638.webp" },
  { archivo: "dscn1405.webp" },
  { archivo: "dscn4845.webp" },
  { archivo: "dscn4846.webp" },
  { archivo: "dscn4847.webp" },
];

export default function Desarrollos() {
  return (
    <>
      <CabeceraPagina
        catalogo
        etiqueta="Qué hacemos"
        titulo="Un desarrollo único"
        gris="para cada necesidad"
        bajada="En Máxima construimos productos que se adaptan en su totalidad a los requerimientos y necesidades de tu industria. Desde el primer diseño hasta la entrega del producto final, ponemos siempre todo nuestro empeño en lograr la máxima satisfacción de nuestros clientes."
      />

      <section className="py-16 lg:py-24">
        <Contenedor>
          <div className="divide-y divide-linea border-y border-naranja">
            {desarrollos.map((g, i) => (
              <details key={g.rubro} className="acordeon group" data-revelar style={retraso(i, 80)}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-5">
                    <span className="shrink-0 whitespace-nowrap font-display text-sm font-extrabold text-naranja">/ {String(i + 1).padStart(2, "0")}</span>
                    <span className="titular text-[clamp(1.6rem,3.4vw,2.8rem)] transition-colors duration-300 group-hover:text-naranja">{g.rubro}</span>
                  </span>
                  <span className="flex items-center gap-4 text-sm text-humo">
                    <span className="hidden font-bold text-naranja sm:inline">{g.items.length} desarrollos</span>
                    <span className="grid size-11 place-items-center rounded-full border border-tinta/25 text-tinta transition duration-500 group-open:rotate-180 group-open:border-naranja group-open:bg-naranja group-open:text-white" aria-hidden>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </span>
                  </span>
                </summary>
                <ul className="grid gap-x-12 pb-10 md:grid-cols-2">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3 border-t border-linea py-4 leading-relaxed">
                      <FlechaDer className="mt-1 shrink-0 text-naranja" width={16} height={16} />
                      {it}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </Contenedor>
      </section>

      <CarruselDesarrollos fotos={FOTOS} />
      <Visor nombre="desarrollos de Máxima" />

      <LlamadoContacto />
    </>
  );
}
