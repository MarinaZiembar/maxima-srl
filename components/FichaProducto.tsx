"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { api, imgProducto, useRemote } from "@/lib/api";
import { lineas, parrafos } from "@/lib/texto";
import { Boton, Contenedor, DescargarCatalogo, Etiqueta, LlamadoContacto } from "./Bloques";
import { Galeria, Visor } from "./Galeria";
import { leerFichas, TablaModelos } from "./TablaModelos";
import { FlechaDer } from "./Iconos";
import { urlProducto } from "./Productos";

const SLUG_OK = /^[a-z0-9-]{1,120}$/;

export function FichaProducto({ slugInicial }: { slugInicial?: string }) {
  const params = useSearchParams();
  const slug = slugInicial ?? params.get("slug") ?? "";
  const valido = SLUG_OK.test(slug);
  const { data: p, cargando } = useRemote(`producto:${slug}`, () => api.producto(slug), valido);
  const { data: todos } = useRemote("productos", api.productos, valido);

  useEffect(() => {
    if (p) document.title = `${p.nombre} - Productos | Máxima srl`;
  }, [p]);

  if (valido && cargando) {
    return <Contenedor className="py-24"><div className="h-[60vh] animate-pulse bg-white" aria-busy="true" /></Contenedor>;
  }

  if (!valido || !p) {
    return (
      <Contenedor className="py-24">
        <h1 className="titular text-5xl">Producto no encontrado</h1>
        <p className="mt-4">Puede que haya cambiado de nombre o ya no esté publicado.</p>
        <Boton href="/productos/" className="mt-8">Ver todos los productos</Boton>
      </Contenedor>
    );
  }

  const galeria = p.galeria.filter(Boolean);
  const hayGaleria = galeria.length > 1;
  // Producto anterior y siguiente (en el orden del catálogo, dando la vuelta en los extremos)
  const lista = todos ?? [];
  const pos = lista.findIndex((x) => x.slug === p.slug);
  const anterior = pos >= 0 && lista.length > 1 ? lista[(pos - 1 + lista.length) % lista.length] : null;
  const siguiente = pos >= 0 && lista.length > 1 ? lista[(pos + 1) % lista.length] : null;
  const caracteristicas = lineas(p.caracteristicas);
  const fichas = leerFichas(caracteristicas);

  return (
    <article className="bg-white">
      <section className="chaflan c-br c-lg rejilla relative -mt-18 bg-white pt-18">
        <Contenedor className="grid gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div className="lg:py-6">
            <nav aria-label="Ruta" className="etiqueta">
              <Link href="/productos/" className="hover:text-tinta">Productos</Link>
              <span>/</span>
              <span className="text-tinta">{p.nombre}</span>
            </nav>
            <h1 className="titular mt-6 text-[clamp(2rem,3.8vw,3.6rem)]" data-revelar>{p.nombre}</h1>
            <div className="mt-8 space-y-4 text-lg leading-relaxed">
              {parrafos(p.descripcion).map((t) => <p key={t}>{t}</p>)}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Boton href={`/contacto/?producto=${encodeURIComponent(p.nombre)}`}>Pedir cotización</Boton>
              <Boton href="/productos/" variante="borde">Ver más productos</Boton>
            </div>
            <DescargarCatalogo className="mt-3" />
          </div>

          <div>
            <div className="relative" data-revelar>
              <button
                type="button"
                data-ampliar={imgProducto(p.imagen)}
                data-alt={p.nombre}
                aria-label={`Ampliar foto de ${p.nombre}`}
                className="chaflan c-tr c-bl c-lg group relative block aspect-[5/4] w-full cursor-zoom-in overflow-hidden bg-linea"
              >
                <img src={imgProducto(p.imagen)} alt={p.nombre} width={1200} height={960} className="foto size-full animate-zoom-lento" />
              </button>
            </div>
          </div>
        </Contenedor>
      </section>

      <div className="bg-white">
      <section className="chaflan c-tl c-br c-lg rejilla-oscura bg-tinta text-white/70">
        <Contenedor className="grid gap-14 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <Etiqueta n="01" oscuro>Sobre el producto</Etiqueta>
            <h2 className="titular mt-5 text-4xl text-white" data-revelar>Características <span className="text-naranja">técnicas</span></h2>
            {fichas ? (
              <TablaModelos fichas={fichas} producto={p.nombre} id={`modelos-${p.slug}`} />
            ) : caracteristicas.length > 0 ? (
              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {caracteristicas.map((c) => (
                  <li key={c} className="flex gap-4 py-4 leading-relaxed">
                    <FlechaDer className="mt-0.5 shrink-0 text-naranja" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-8">Consultanos por las especificaciones técnicas de este equipo.</p>
            )}
          </div>
          {p.como_funciona && (
            <div>
              <Etiqueta n="02" oscuro>Funcionamiento</Etiqueta>
              <h2 className="titular mt-5 text-4xl text-white" data-revelar>Cómo <span className="text-naranja">funciona</span></h2>
              <div className="mt-8 space-y-4 leading-relaxed">
                {parrafos(p.como_funciona).map((t) => <Bloque key={t} texto={t} />)}
              </div>
            </div>
          )}
        </Contenedor>
      </section>
      </div>

      {hayGaleria && <Galeria fotos={galeria} nombre={p.nombre} ruta={imgProducto} />}

      {anterior && siguiente && (
        <nav aria-label="Otros productos" className="bg-white">
          <Contenedor className={`flex flex-col gap-4 pb-20 sm:flex-row sm:justify-between ${hayGaleria ? "" : "pt-20"}`}>
            <Link href={urlProducto(anterior.slug)} className="chaflan c-bl group flex min-h-24 items-center gap-6 py-6 pl-2 pr-10 transition-[background-color,padding] duration-300 hover:bg-tinta hover:pl-6 sm:max-w-[48%]" style={{ ["--c" as string]: "16px" }}>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-tinta/25 text-tinta transition-colors duration-300 group-hover:border-naranja group-hover:bg-naranja group-hover:text-white">
                <FlechaDer className="flecha rotate-180" />
              </span>
              <span>
                <span className="etiqueta block">Producto anterior</span>
                <span className="mt-1 block font-display text-xl font-bold leading-tight text-tinta transition-colors duration-300 group-hover:text-white">Ver {anterior.nombre}</span>
              </span>
            </Link>
            <Link href={urlProducto(siguiente.slug)} className="chaflan c-br group flex min-h-24 items-center justify-end gap-6 py-6 pl-10 pr-2 text-right transition-[background-color,padding] duration-300 hover:bg-tinta hover:pr-6 sm:max-w-[48%]" style={{ ["--c" as string]: "16px" }}>
              <span>
                <span className="etiqueta block">Producto siguiente</span>
                <span className="mt-1 block font-display text-xl font-bold leading-tight text-tinta transition-colors duration-300 group-hover:text-white">Ver {siguiente.nombre}</span>
              </span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-tinta/25 text-tinta transition-colors duration-300 group-hover:border-naranja group-hover:bg-naranja group-hover:text-white">
                <FlechaDer className="flecha" />
              </span>
            </Link>
          </Contenedor>
        </nav>
      )}

      <LlamadoContacto fondo="blanco" separado={!(anterior && siguiente) && !hayGaleria} />
      <Visor nombre={p.nombre} />
    </article>
  );
}

/** Párrafo de texto; los renglones que empiezan con “- ” se muestran como lista. */
function Bloque({ texto }: { texto: string }) {
  const ls = texto.split("\n").map((l) => l.trim()).filter(Boolean);
  const items = ls.filter((l) => l.startsWith("- "));
  if (!items.length) return <p>{texto}</p>;
  const intro = ls.filter((l) => !l.startsWith("- "));
  return (
    <div>
      {intro.map((l) => <p key={l} className="font-bold text-white">{l}</p>)}
      <ul className="mt-3 space-y-2">
        {items.map((l) => (
          <li key={l} className="flex gap-3">
            <span className="mt-2.5 h-px w-3 shrink-0 bg-naranja" aria-hidden />
            <span>{l.slice(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
