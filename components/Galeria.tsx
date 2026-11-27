import { Contenedor, Etiqueta } from "./Bloques";

type Props = { fotos: string[]; nombre: string; ruta: (archivo: string) => string };

/** Visor de fotos: <dialog> nativo (Esc para cerrar). Lo abre el script de lib/efectos.ts al hacer clic en [data-ampliar]. */
export function Visor({ nombre }: { nombre: string }) {
  return (
      <dialog
        id="visor"
        aria-label={`Foto ampliada de ${nombre}`}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-tinta/85 backdrop:backdrop-blur-sm open:animate-aparecer"
      >
        <figure className="relative">
          <img alt="" className="max-h-[86svh] max-w-[92vw] object-contain" />
          <button
            type="button"
            data-cerrar
            aria-label="Cerrar"
            className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-naranja text-2xl leading-none text-white transition-colors hover:bg-white hover:text-tinta"
          >
            ×
          </button>
        </figure>
      </dialog>
  );
}

/**
 * Carrusel en movimiento continuo (fotos en blanco y negro).
 * Al pasar el mouse se detiene y la foto toma color; al hacer clic se abre el visor (lib/efectos.ts).
 */
export function Galeria({ fotos, nombre, ruta }: Props) {
  if (fotos.length < 2) return null; // con una sola foto alcanza el hero
  // Repetimos la lista para que la cinta siempre cubra el ancho y el loop sea continuo
  const base = Array.from({ length: Math.max(1, Math.ceil(8 / fotos.length)) }, () => fotos).flat();
  const cinta = [...base, ...base];

  return (
    <section className="bg-white py-20 lg:py-28" aria-label={`Galería de ${nombre}`}>
      <Contenedor className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Etiqueta n="03">Galería</Etiqueta>
          <h2 className="titular mt-5 text-4xl" data-revelar>
            Imágenes <span className="text-naranja">del equipo</span>
          </h2>
        </div>
        <p className="text-sm text-humo">Pasá el mouse para pausar · clic para ampliar</p>
      </Contenedor>

      <div className="group/cinta mt-12 overflow-hidden motion-reduce:overflow-x-auto" data-revelar>
        <ul
          className="flex w-max animate-cinta gap-4 group-hover/cinta:[animation-play-state:paused]"
          style={{ ["--dur" as string]: `${base.length * 6}s` }}
        >
          {cinta.map((f, i) => (
            <li key={`${f}-${i}`} aria-hidden={i >= base.length || undefined} className="shrink-0">
              <button
                type="button"
                data-ampliar={ruta(f)}
                data-alt={`${nombre} — foto ${(i % fotos.length) + 1}`}
                tabIndex={i >= base.length ? -1 : 0}
                className="group/foto chaflan c-br c-sm relative block h-64 w-[22rem] cursor-zoom-in overflow-hidden bg-linea sm:h-72 sm:w-[26rem]"
                aria-label={`Ampliar foto ${(i % fotos.length) + 1} de ${nombre}`}
              >
                <img
                  src={ruta(f)}
                  alt=""
                  loading="lazy"
                  width={416}
                  height={288}
                  className="size-full object-cover grayscale transition duration-700 ease-(--ease-suave) group-hover/foto:scale-105 group-hover/foto:grayscale-0"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

    </section>
  );
}
