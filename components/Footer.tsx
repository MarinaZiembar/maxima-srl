import Link from "next/link";
import { SITE } from "@/lib/site";
import { Facebook, LinkedIn, Mail, Pin, Tel } from "./Iconos";
import { Logo } from "./Logo";

export function Footer() {
  const anio = new Date().getFullYear();
  return (
    <footer className="rejilla-oscura relative bg-tinta text-white/65">
      <span className="pointer-events-none absolute left-0 top-0 h-px w-1/3 bg-naranja/60" aria-hidden />
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-7 w-auto text-white" idGradiente="mx-g-footer" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Diseño y construcción de máquinas industriales especiales. Empresa familiar desde 1992.
          </p>
          <div className="mt-6 flex gap-2">
            <a href={SITE.redes.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Máxima srl" className="grid size-11 place-items-center border border-white/15 transition-colors duration-300 hover:border-naranja hover:bg-naranja hover:text-white">
              <LinkedIn />
            </a>
            <a href={SITE.redes.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook de Máxima srl" className="grid size-11 place-items-center border border-white/15 transition-colors duration-300 hover:border-naranja hover:bg-naranja hover:text-white">
              <Facebook />
            </a>
          </div>
        </div>

        <address className="space-y-4 text-sm not-italic">
          <h2 className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-white"><span className="h-px w-5 bg-naranja" aria-hidden />Contacto</h2>
          <a href={SITE.direccion.mapa} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
            <Pin className="mt-0.5 shrink-0 text-naranja" />
            <span>
              {SITE.direccion.linea1}
              <br />
              {SITE.direccion.linea2}
              <br />
              {SITE.direccion.linea3}
            </span>
          </a>
          <a href={`mailto:${SITE.email}`} className="flex gap-3 hover:text-white">
            <Mail className="shrink-0 text-naranja" /> {SITE.email}
          </a>
          <a href={SITE.telefono.href} className="flex gap-3 hover:text-white">
            <Tel className="shrink-0 text-naranja" /> Tel: {SITE.telefono.texto}
          </a>
        </address>

        <nav aria-label="Navegación" className="text-sm">
          <h2 className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-white"><span className="h-px w-5 bg-naranja" aria-hidden />Navegación</h2>
          <ul className="space-y-3">
            <li><Link href="/" className="enlace-nav hover:text-white">Inicio</Link></li>
            <li><Link href="/sobre-nosotros/" className="enlace-nav hover:text-white">Sobre nosotros</Link></li>
            <li><Link href="/novedades/" className="enlace-nav hover:text-white">Novedades</Link></li>
            <li><Link href="/contacto/" className="enlace-nav hover:text-white">Contacto</Link></li>
          </ul>
        </nav>

        <nav aria-label="Qué hacemos" className="text-sm">
          <h2 className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-white"><span className="h-px w-5 bg-naranja" aria-hidden />Qué hacemos</h2>
          <ul className="space-y-3">
            <li><Link href="/productos/" className="enlace-nav hover:text-white">Productos</Link></li>
            <li><Link href="/desarrollos/" className="enlace-nav hover:text-white">Desarrollos</Link></li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:justify-between sm:px-8">
          <p>Máxima srl {anio} © Todos los derechos reservados</p>
          <p>
            Diseño y desarrollo por{" "}
            <a href={SITE.autora.url} target="_blank" rel="noopener noreferrer" className="text-white hover:text-naranja">
              {SITE.autora.nombre}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
