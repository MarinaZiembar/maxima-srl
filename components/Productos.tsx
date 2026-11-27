"use client";

import Link from "next/link";
import { api, imgProducto, useRemote, type Producto } from "@/lib/api";
import { resumen } from "@/lib/texto";
import { Flecha } from "./Iconos";

export const urlProducto = (slug: string) => `/productos/detalle/?slug=${encodeURIComponent(slug)}`;

export function TarjetaProducto({ p, i }: { p: Producto; i: number }) {
  return (
    <li className="relative drop-shadow-[0_8px_18px_rgb(11_11_11/0.08)] transition-[filter] duration-500 hover:drop-shadow-[0_14px_26px_rgb(11_11_11/0.12)]" data-revelar style={{ ["--d" as string]: `${(i % 3) * 110}ms` }}>
      <Link href={urlProducto(p.slug)} className="chaflan c-br group flex h-full flex-col bg-white">
        <div className="chaflan c-tr c-sm relative aspect-[5/4] overflow-hidden bg-linea">
          <img src={imgProducto(p.imagen)} alt={p.nombre} loading="lazy" width={486} height={386} className="foto size-full" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-extrabold text-naranja">{String(i + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-naranja transition-all duration-500 group-hover:w-14" aria-hidden />
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold leading-tight text-tinta transition-colors duration-300 group-hover:text-naranja">{p.nombre}</h3>
          <p className="mt-3 flex-1 text-[15px] leading-relaxed">{resumen(p.descripcion, 120)}</p>
          <span className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-tinta">
            Ver producto
            <span className="grid size-9 place-items-center rounded-full border border-tinta/30 transition-colors duration-300 group-hover:border-naranja group-hover:bg-naranja group-hover:text-white">
              <Flecha width={15} height={15} className="flecha" />
            </span>
          </span>
        </div>
      </Link>
    </li>
  );
}

function Esqueleto({ n }: { n: number }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Cargando productos">
      {Array.from({ length: n }, (_, i) => (
        <li key={i} className="chaflan c-br h-[440px] animate-pulse bg-linea/50" />
      ))}
    </ul>
  );
}

export function GrillaProductos({ limite }: { limite?: number }) {
  const { data, error, cargando } = useRemote("productos", api.productos);
  if (cargando) return <Esqueleto n={limite ?? 6} />;
  if (error || !data)
    return <p className="border border-linea bg-white p-8">No pudimos cargar el catálogo. Probá recargar la página en unos minutos.</p>;
  const lista = limite ? data.slice(0, limite) : data;
  if (lista.length === 0) return <p className="border border-linea bg-white p-8">Pronto vas a encontrar nuestros productos acá.</p>;
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {lista.map((p, i) => (
        <TarjetaProducto key={p.slug} p={p} i={i} />
      ))}
    </ul>
  );
}
