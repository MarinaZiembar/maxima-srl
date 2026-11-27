"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Producto = {
  slug: string;
  nombre: string;
  descripcion: string;
  caracteristicas: string;
  como_funciona: string;
  imagen: string;
  galeria: string[];
  orden: number;
};

export type Noticia = {
  slug: string;
  titulo: string;
  cuerpo: string;
  fecha: string; // AAAA-MM-DD
};

const API = process.env.NEXT_PUBLIC_API_BASE ?? "/api";
const DEV = process.env.NODE_ENV === "development";

/**
 * Llama a la API PHP del mismo dominio (solo lectura, sin credenciales en el navegador).
 * En `next dev` no hay PHP: si la API no responde se usan los JSON de /public/mock.
 */
async function getJSON<T>(endpoint: string, mock: string): Promise<T> {
  try {
    const res = await fetch(`${API}/${endpoint}`, {
      headers: { Accept: "application/json" },
      credentials: "same-origin",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as { ok: boolean; data: T };
    if (!body.ok) throw new Error("Respuesta inválida");
    return body.data;
  } catch (err) {
    if (!DEV) throw err;
    const res = await fetch(`/mock/${mock}`);
    return (await res.json()) as T;
  }
}

const enc = encodeURIComponent;

export const api = {
  productos: () => getJSON<Producto[]>("productos.php", "productos.json"),
  producto: async (slug: string) => {
    if (DEV) {
      const all = await api.productos();
      return all.find((p) => p.slug === slug) ?? null;
    }
    return getJSON<Producto | null>(`productos.php?slug=${enc(slug)}`, "productos.json");
  },
  noticias: (limite = 50) => getJSON<Noticia[]>(`noticias.php?limite=${limite}`, "noticias.json"),
  noticia: async (slug: string) => {
    if (DEV) {
      const all = await api.noticias();
      return all.find((n) => n.slug === slug) ?? null;
    }
    return getJSON<Noticia | null>(`noticias.php?slug=${enc(slug)}`, "noticias.json");
  },
};

/** Datos precargados (solo se usa para la vista previa estática). */
export const PreloadContext = createContext<Record<string, unknown>>({});

type Estado<T> = { data: T | undefined; error: boolean; cargando: boolean };

export function useRemote<T>(clave: string, loader: () => Promise<T>, habilitado = true): Estado<T> {
  const pre = useContext(PreloadContext)[clave] as T | undefined;
  const [estado, setEstado] = useState<Estado<T>>({
    data: pre,
    error: false,
    cargando: pre === undefined,
  });

  useEffect(() => {
    if (pre !== undefined || !habilitado) return;
    let vivo = true;
    loader()
      .then((data) => vivo && setEstado({ data, error: false, cargando: false }))
      .catch(() => vivo && setEstado({ data: undefined, error: true, cargando: false }));
    return () => {
      vivo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave, habilitado]);

  return estado;
}

export const imgProducto = (archivo: string) => `/img/productos/${archivo}`;
