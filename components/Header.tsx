import Link from "next/link";
import { NAV } from "@/lib/site";
import { Flecha, Menu } from "./Iconos";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="cabecera sticky top-0 z-50">
      <div className="mx-auto flex h-18 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Máxima srl — Inicio" className="shrink-0 transition-opacity hover:opacity-80">
          <Logo className="h-6 w-auto text-tinta sm:h-7" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[15px] text-grafito">
            {NAV.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="enlace-nav">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contacto/"
            className="chaflan c-br c-sm group hidden items-center gap-2 bg-tinta py-3 pl-5 pr-7 text-sm font-bold text-white transition-colors duration-300 hover:bg-naranja sm:inline-flex"
            style={{ ["--c" as string]: "12px" }}
          >
            Pedí una cotización <Flecha width={16} height={16} className="flecha" />
          </Link>

          {/* Menú mobile a pantalla completa (sin JavaScript; se cierra solo al elegir una opción) */}
          <details className="group lg:hidden" data-menu>
            <summary className="relative z-10 grid size-11 cursor-pointer list-none place-items-center text-tinta [&::-webkit-details-marker]:hidden">
              <Menu className="group-open:hidden" />
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="hidden group-open:block" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
              <span className="sr-only">Abrir o cerrar menú</span>
            </summary>
            <nav aria-label="Menú mobile" className="rejilla absolute inset-x-0 top-full flex h-[calc(100svh-4.5rem)] flex-col overflow-y-auto border-t border-linea bg-niebla px-5 pb-8 pt-6 animate-aparecer sm:px-8">
              <ul className="flex-1">
                {NAV.map((item, i) => (
                  <li key={item.href} className="border-b border-linea">
                    <Link href={item.href} className="flex items-baseline gap-4 py-4 font-display text-3xl font-bold uppercase text-tinta transition-colors hover:text-naranja">
                      <span className="text-sm text-naranja">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/contacto/" className="chaflan c-br mt-8 flex min-h-14 items-center justify-center gap-2 bg-naranja font-bold text-white" style={{ ["--c" as string]: "12px" }}>
                Pedí una cotización <Flecha width={16} height={16} />
              </Link>
              <p className="mt-6 text-sm text-humo">info@maximasrl.com.ar · Tel: 4459-5533</p>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
