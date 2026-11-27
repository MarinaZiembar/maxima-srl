import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CLIENTES } from "@/lib/site";
import { Flecha } from "./Iconos";

export function Contenedor({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1320px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Retraso escalonado para [data-revelar] */
export const retraso = (i: number, paso = 90) => ({ ["--d" as string]: `${i * paso}ms` }) as CSSProperties;

/** Marcador de sección: “/ 02 ── Sobre nosotros” */
export function Etiqueta({ n, children, oscuro = false }: { n?: string; children: ReactNode; oscuro?: boolean }) {
  return (
    <p className={`etiqueta ${oscuro ? "text-white/50" : ""}`} data-revelar="izq">
      {n && <span className="text-naranja">/ {n}</span>}
      <span className="h-px w-8 bg-naranja" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

/** Cruz de referencia técnica (miscelánea fina naranja) */
export function Mira({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" className={`pointer-events-none text-naranja ${className}`} aria-hidden>
      <path d="M8 0v16M0 8h16" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Línea de cota con marcas en los extremos */
export function Cota({ texto, className = "", oscuro = false }: { texto: string; className?: string; oscuro?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] ${oscuro ? "text-white/45" : "text-humo"} ${className}`} aria-hidden>
      <span className="h-3 w-px bg-naranja" />
      <span className="h-px flex-1 bg-naranja/60" data-revelar="linea" />
      <span>{texto}</span>
      <span className="h-px flex-1 bg-naranja/60" data-revelar="linea" />
      <span className="h-3 w-px bg-naranja" />
    </div>
  );
}

type BotonProps = { href: string; children: ReactNode; variante?: "negro" | "borde" | "blanco" | "naranja"; className?: string };

export function Boton({ href, children, variante = "negro", className = "" }: BotonProps) {
  const estilos = {
    negro: "bg-tinta text-white hover:bg-naranja",
    naranja: "bg-naranja text-white hover:bg-tinta",
    blanco: "bg-white text-tinta hover:bg-naranja hover:text-white",
    borde: "bg-transparent text-tinta shadow-[inset_0_0_0_1px_rgb(11_11_11/0.25)] hover:bg-tinta hover:text-white",
  }[variante];
  return (
    <Link
      href={href}
      className={`chaflan c-br group relative inline-flex min-h-12 items-center gap-3 pl-6 pr-8 text-sm font-bold transition-colors duration-300 ${estilos} ${className}`}
      style={{ ["--c" as string]: "12px" }}
    >
      {variante === "borde" && (
        <span
          aria-hidden
          className="absolute bottom-0 right-0 size-3 bg-[linear-gradient(-45deg,transparent_calc(50%-1px),rgb(11_11_11/0.35)_calc(50%-1px),rgb(11_11_11/0.35)_calc(50%+0.5px),transparent_calc(50%+0.5px))]"
        />
      )}
      {children}
      <Flecha width={16} height={16} className="flecha" />
    </Link>
  );
}

/** Cabecera de páginas internas */
/** Botón para bajar el catálogo en PDF (se genera con `npm run catalogo`) */
export function DescargarCatalogo({ className = "" }: { className?: string }) {
  return (
    <a
      href="/catalogo-maxima.pdf"
      download="Catalogo-Maxima-srl.pdf"
      className={`chaflan c-br group inline-flex min-h-12 items-center gap-3 bg-naranja pl-6 pr-8 text-sm font-bold text-white transition-colors duration-300 hover:bg-tinta ${className}`}
      style={{ ["--c" as string]: "12px" }}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">
        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
      </svg>
      Descargar catálogo completo
      <span className="text-xs font-normal text-white/70">PDF</span>
    </a>
  );
}

export function CabeceraPagina({ etiqueta, titulo, gris, bajada, catalogo = false }: { etiqueta: string; titulo: string; gris?: string; bajada?: string; catalogo?: boolean }) {
  return (
    <section className="chaflan c-br c-lg rejilla relative -mt-18 bg-white pt-18">
      <Mira className="absolute right-[8%] top-10 hidden md:block" />
      <Mira className="absolute bottom-12 left-[46%] hidden md:block" />
      <Contenedor className="pb-16 pt-16 sm:pb-24 sm:pt-24">
        <Etiqueta>{etiqueta}</Etiqueta>
        <h1 className="titular mt-6 max-w-5xl text-[clamp(2.4rem,6vw,5.2rem)]" data-revelar>
          {titulo}
          {gris && <span className="block text-naranja">{gris}</span>}
        </h1>
        {bajada && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed" data-revelar style={retraso(2)}>
            {bajada}
          </p>
        )}
        {catalogo && (
          <div className="mt-10" data-revelar style={retraso(3)}>
            <DescargarCatalogo />
          </div>
        )}
      </Contenedor>
    </section>
  );
}

/** Franja de llamado a la acción */
export function LlamadoContacto({ fondo = "niebla", separado = true }: { fondo?: "niebla" | "blanco" | "negro"; separado?: boolean }) {
  const bg = { niebla: "", blanco: "bg-white", negro: "bg-tinta" }[fondo];
  return (
    <div className={`${separado ? "pt-16" : ""} ${bg}`}>
    <section className="chaflan c-tl c-lg relative overflow-hidden bg-naranja text-white">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-tinta [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)] md:block" aria-hidden />
      <svg className="pointer-events-none absolute inset-0 hidden size-full md:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <line x1="64" y1="0" x2="48" y2="100" stroke="#fff" strokeOpacity=".35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <Contenedor className="relative grid items-center gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <div>
          <p className="etiqueta text-white/75" data-revelar="izq">
            <span className="h-px w-8 bg-white" aria-hidden /> Cotizaciones y asistencia
          </p>
          <h2 className="titular mt-5 text-[clamp(2rem,4.4vw,3.8rem)] text-white" data-revelar>
            ¿Necesitás ayuda o una cotización para una máquina?
          </h2>
          <p className="mt-4 text-lg font-bold text-tinta" data-revelar style={retraso(2)}>
            ¡Comunicate con nosotros!
          </p>
        </div>
        <div className="md:justify-self-end" data-revelar style={retraso(3)}>
          <Boton href="/contacto/" variante="blanco">
            Contactate
          </Boton>
        </div>
      </Contenedor>
    </section>
    </div>
  );
}

function LogoCliente({ archivo, nombre }: { archivo: string; nombre: string }) {
  return (
    <img
      src={`/img/clientes/${archivo}.webp`}
      alt={nombre}
      title={nombre}
      loading="lazy"
      width={205}
      height={135}
      className="max-h-full w-full object-contain opacity-70 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
    />
  );
}

export function Clientes({ destacado = "confiaron en nosotros", corteInferior = true }: { destacado?: string; corteInferior?: boolean }) {
  return (
    <section className={`chaflan c-tl ${corteInferior ? "c-br" : ""} c-lg relative bg-white py-20 sm:py-24`}>
      <Contenedor className="grid gap-10 lg:grid-cols-[1fr_2.2fr] lg:items-center">
        <div>
          <Etiqueta>Nuestros clientes</Etiqueta>
          <h2 className="titular mt-5 text-[clamp(1.7rem,2.6vw,2.4rem)]" data-revelar>
            Conocé algunas empresas que <span className="text-naranja">{destacado}</span>
          </h2>
        </div>
        {/* Desde tablet: grilla con todos los logos */}
        <ul className="hidden grid-cols-4 border-l border-t border-linea sm:grid lg:grid-cols-7">
          {CLIENTES.map(([archivo, nombre], i) => (
            <li key={archivo} className="group relative grid aspect-[3/2] place-items-center border-b border-r border-linea p-4" data-revelar style={retraso(i % 7, 50)}>
              <span className="absolute left-0 top-0 h-px w-0 bg-naranja transition-all duration-500 group-hover:w-full" aria-hidden />
              <LogoCliente archivo={archivo} nombre={nombre} />
            </li>
          ))}
        </ul>

        {/* Mobile: carrusel de 3 × 3 que pasa solo */}
        <div className="sm:hidden" data-carrusel data-intervalo="3500">
          <div data-carrusel-pista className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {Array.from({ length: Math.ceil(CLIENTES.length / 9) }, (_, p) => (
              <ul key={p} className="grid w-full min-w-full shrink-0 snap-start grid-cols-3 border-l border-t border-linea">
                {CLIENTES.slice(p * 9, p * 9 + 9).map(([archivo, nombre]) => (
                  <li key={archivo} className="grid aspect-[3/2] place-items-center border-b border-r border-linea p-3">
                    <LogoCliente archivo={archivo} nombre={nombre} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div className="mt-5 flex justify-center gap-2" aria-hidden>
            {Array.from({ length: Math.ceil(CLIENTES.length / 9) }, (_, p) => (
              <span key={p} data-carrusel-punto className="h-px w-8 bg-tinta/20 transition-colors duration-300 data-[activo]:bg-naranja" />
            ))}
          </div>
        </div>
      </Contenedor>
    </section>
  );
}
