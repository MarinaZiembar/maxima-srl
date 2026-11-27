import { Contenedor, Etiqueta } from "./Bloques";
import { FlechaDer } from "./Iconos";

export type FotoDesarrollo = { archivo: string; titulo?: string; descripcion?: string };

/**
 * Carrusel paginado: 6 fotos por página (3 × 2). Avanza solo cada 6 s, se pausa con el mouse
 * y tiene flechas. La lógica vive en lib/efectos.ts ([data-carrusel]); sin JS se puede desplazar a mano.
 */
export function CarruselDesarrollos({ fotos }: { fotos: FotoDesarrollo[] }) {
  const paginas: FotoDesarrollo[][] = [];
  for (let i = 0; i < fotos.length; i += 6) paginas.push(fotos.slice(i, i + 6));
  const ruta = (f: FotoDesarrollo) => `/img/desarrollos/galeria/${f.archivo}`;

  return (
    <section className="chaflan c-tl c-br c-lg rejilla-oscura bg-tinta py-24 lg:py-32" data-carrusel data-intervalo="6000">
      <Contenedor>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Etiqueta n="06" oscuro>Galería</Etiqueta>
            <h2 className="titular mt-6 text-[clamp(2.2rem,4vw,3.6rem)] text-white" data-revelar>
              Algunos de <span className="text-naranja">nuestros desarrollos</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm font-bold text-white/60" aria-live="polite">
              <span data-carrusel-actual className="text-naranja">1</span> / {paginas.length}
            </p>
            <button type="button" data-carrusel-prev aria-label="Fotos anteriores" className="grid size-12 place-items-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-naranja hover:bg-naranja">
              <FlechaDer className="rotate-180" />
            </button>
            <button type="button" data-carrusel-next aria-label="Fotos siguientes" className="grid size-12 place-items-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-naranja hover:bg-naranja">
              <FlechaDer />
            </button>
          </div>
        </div>

        <div data-carrusel-pista className="mt-12 flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {paginas.map((pag, p) => (
            <ul key={p} className="grid w-full min-w-full shrink-0 snap-start grid-cols-2 gap-4 lg:grid-cols-3" aria-label={`Página ${p + 1} de ${paginas.length}`}>
              {pag.map((f, i) => (
                <li key={f.archivo}>
                  <figure>
                    <button
                      type="button"
                      data-ampliar={ruta(f)}
                      data-alt={f.titulo || `Desarrollo de Máxima — foto ${p * 6 + i + 1}`}
                      aria-label={`Ampliar ${f.titulo || `foto ${p * 6 + i + 1}`}`}
                      className="group block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-white/5"
                    >
                      <img src={ruta(f)} alt={f.titulo || ""} loading="lazy" width={640} height={480} className="foto size-full" />
                    </button>
                    {(f.titulo || f.descripcion) && (
                      <figcaption className="mt-3 text-sm">
                        {f.titulo && <span className="block font-bold text-white">{f.titulo}</span>}
                        {f.descripcion && <span className="block text-white/60">{f.descripcion}</span>}
                      </figcaption>
                    )}
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2" aria-hidden>
          {paginas.map((_, p) => (
            <span key={p} data-carrusel-punto className="h-px w-10 bg-white/25 transition-colors duration-300 data-[activo]:bg-naranja" />
          ))}
        </div>
      </Contenedor>
    </section>
  );
}
