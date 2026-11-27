import Link from "next/link";
import { Flecha } from "./Iconos";

/**
 * Fichas técnicas por modelo, en pestañas.
 * Formato del texto de "Características técnicas" (se carga desde el Excel):
 *   [Ru-01]
 *   Diámetro máximo de la bobina: 300 mm
 *   ...
 *   [Fo-02/3]          ← un modelo sin renglones muestra “Consultanos para más detalles”
 * Las líneas sin “:” dentro de un modelo se muestran como notas.
 */
export type Ficha = { nombre: string; filas: { nombre: string; valor: string }[]; notas: string[] };

export function leerFichas(lineas: string[]): Ficha[] | null {
  if (!lineas.some((l) => /^\[.+\]$/.test(l))) return null;
  const fichas: Ficha[] = [];
  for (const l of lineas) {
    const m = l.match(/^\[(.+)\]$/);
    if (m) fichas.push({ nombre: m[1].trim(), filas: [], notas: [] });
    else if (fichas.length) {
      const f = fichas[fichas.length - 1];
      const i = l.indexOf(":");
      if (i > 0) f.filas.push({ nombre: l.slice(0, i).trim(), valor: l.slice(i + 1).trim() });
      else f.notas.push(l);
    }
  }
  return fichas.length ? fichas : null;
}

export function TablaModelos({ fichas, producto, id }: { fichas: Ficha[]; producto: string; id: string }) {
  return (
    <div className="mt-8" data-tabs>
      {fichas.length > 1 && <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">Elegí un modelo</p>}
      <div role="tablist" aria-label="Modelos" className="mt-4 flex flex-wrap gap-2">
        {fichas.map((f, i) => (
          <button
            key={f.nombre}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === 0}
            data-tab={i}
            className="rounded-full border border-white/25 px-4 py-2 text-sm font-bold text-white/80 transition-colors duration-300 hover:border-naranja hover:text-white aria-selected:border-naranja aria-selected:bg-naranja aria-selected:text-white"
          >
            {f.nombre}
          </button>
        ))}
      </div>

      {fichas.map((f, i) => (
        <div key={f.nombre} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} data-panel={i} hidden={i !== 0} className="mt-6 animate-aparecer">
          {f.filas.length > 0 ? (
            <>
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {f.filas.map((r) => (
                  <div key={r.nombre} className="grid grid-cols-[1fr_auto] gap-6 py-3">
                    <dt>{r.nombre}</dt>
                    <dd className="text-right font-bold text-white">{r.valor}</dd>
                  </div>
                ))}
              </dl>
              {f.notas.map((n) => (
                <p key={n} className="mt-3 text-xs text-white/50">{n}</p>
              ))}
            </>
          ) : (
            <div className="border-y border-white/10 py-8">
              <p className="text-white">Estamos preparando la ficha técnica del modelo {f.nombre}.</p>
              <p className="mt-1">Contactanos y te enviamos todos los detalles.</p>
              <Link
                href={`/contacto/?producto=${encodeURIComponent(`${producto} — modelo ${f.nombre}`)}`}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-naranja hover:text-white"
              >
                Pedir información del {f.nombre} <Flecha width={16} height={16} className="flecha" />
              </Link>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
