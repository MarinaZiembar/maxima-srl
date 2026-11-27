"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { api, useRemote } from "@/lib/api";
import { fechaLarga, parrafos, resumen } from "@/lib/texto";
import { Boton, Contenedor } from "./Bloques";
import { Flecha } from "./Iconos";

export const urlNoticia = (slug: string) => `/novedades/nota/?slug=${encodeURIComponent(slug)}`;

export function ListaNoticias({ limite }: { limite?: number }) {
  const { data, error, cargando } = useRemote("noticias", () => api.noticias());
  if (cargando) return <div className="h-64 animate-pulse border border-linea bg-white" aria-busy="true" />;
  if (error || !data) return <p className="border border-linea bg-white p-8">No pudimos cargar las novedades.</p>;
  const lista = limite ? data.slice(0, limite) : data;
  if (lista.length === 0) return <p className="border border-linea bg-white p-8">Todavía no hay novedades publicadas.</p>;

  return (
    <ul className="border-t border-naranja">
      {lista.map((n) => (
        <li key={n.slug} className="border-b border-linea" data-revelar>
          <Link href={urlNoticia(n.slug)} className="group grid gap-3 py-8 sm:grid-cols-[180px_1fr_auto] sm:items-start sm:gap-10">
            <time dateTime={n.fecha} className="text-sm font-bold text-naranja">{fechaLarga(n.fecha)}</time>
            <div>
              <h3 className="font-display text-2xl font-bold leading-tight text-tinta transition group-hover:text-naranja">{n.titulo}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed">{resumen(n.cuerpo, 180)}</p>
            </div>
            <span className="hidden size-11 place-items-center rounded-full border border-tinta/25 text-tinta transition-colors duration-300 group-hover:border-naranja group-hover:bg-naranja group-hover:text-white sm:grid">
              <Flecha width={16} height={16} className="flecha" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function NotaCompleta({ slugInicial }: { slugInicial?: string }) {
  const params = useSearchParams();
  const slug = slugInicial ?? params.get("slug") ?? "";
  const valido = /^[a-z0-9-]{1,120}$/.test(slug);
  const { data: n, cargando } = useRemote(`noticia:${slug}`, () => api.noticia(slug), valido);

  useEffect(() => {
    if (n) document.title = `${n.titulo} - Novedades | Máxima srl`;
  }, [n]);

  if (valido && cargando) return <Contenedor className="py-24"><div className="h-96 animate-pulse bg-white" aria-busy="true" /></Contenedor>;
  if (!valido || !n) {
    return (
      <Contenedor className="py-24">
        <h1 className="titular text-5xl">Novedad no encontrada</h1>
        <Boton href="/novedades/" className="mt-8">Ver todas las novedades</Boton>
      </Contenedor>
    );
  }

  return (
    <article className="rejilla -mt-18 pt-18">
      <Contenedor className="max-w-[860px] py-16 sm:py-24">
        <nav aria-label="Ruta" className="etiqueta">
          <Link href="/novedades/" className="hover:text-tinta">Novedades</Link>
          <span>/</span>
          <time dateTime={n.fecha}>{fechaLarga(n.fecha)}</time>
        </nav>
        <h1 className="titular mt-6 text-[clamp(2.2rem,5vw,4.2rem)]" data-revelar>{n.titulo}</h1>
        <div className="mt-10 space-y-5 border-t border-naranja pt-10 text-lg leading-relaxed">
          {parrafos(n.cuerpo).map((t) => <p key={t}>{t}</p>)}
        </div>
        <Boton href="/novedades/" variante="borde" className="mt-12">Todas las novedades</Boton>
      </Contenedor>
    </article>
  );
}
