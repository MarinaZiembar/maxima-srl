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

          {/* Menú mobile sin JavaScript */}
          <details className="relative lg:hidden">
            <summary className="grid size-11 cursor-pointer list-none place-items-center text-tinta [&::-webkit-details-marker]:hidden">
              <Menu />
              <span className="sr-only">Abrir menú</span>
            </summary>
            <nav aria-label="Menú mobile" className="chaflan c-br c-sm absolute right-0 top-14 w-64 border-t-2 border-naranja bg-white p-2 shadow-xl">
              <ul>
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block px-4 py-3 text-tinta transition-colors hover:bg-niebla hover:text-naranja">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
