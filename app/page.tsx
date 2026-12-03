import Link from "next/link";
import { Boton, Clientes, Contenedor, Cota, Etiqueta, LlamadoContacto, Mira, retraso } from "@/components/Bloques";
import { Flecha } from "@/components/Iconos";
import { ListaNoticias } from "@/components/Noticias";
import { GrillaProductos } from "@/components/Productos";

const CIFRAS = [
  ["650+", "Productos"],
  ["30", "Años de experiencia"],
  ["250+", "Proyectos"],
  ["1992", "Año de fundación"],
];

const SERVICIOS = [
  {
    titulo: "Productos industriales",
    texto: "Construimos máquinas específicas que se fueron repitiendo a lo largo de los años, y que hoy ofrecemos como productos industriales muy probados y confiables.",
    img: "/img/productos/forradora-de-tres-cabezales.webp",
    href: "/productos/",
    cta: "Ver productos",
  },
  {
    titulo: "Asesoramiento personalizado",
    texto: "Los conocimientos y experiencias incorporados a través de 30 años de vinculación con distintas industrias, nos califican hoy como idóneos para brindar asesoramiento técnico específico.",
    img: "/img/home/asesoramiento.webp",
    href: "/contacto/",
    cta: "Consultanos",
  },
  {
    titulo: "Desarrollos a medida",
    texto: "Desarrollamos máquinas y equipos para resolver, técnicamente, problemas productivos que no encuentran soluciones en el mercado de maquinarias estándar.",
    img: "/img/home/a-medida.webp",
    href: "/desarrollos/",
    cta: "Ver desarrollos",
  },
];

export default function Inicio() {
  return (
    <>
      {/* 01 — Portada: ocupa toda la pantalla */}
      <section className="rejilla relative -mt-18 flex min-h-svh flex-col overflow-hidden pt-18">
        {/* línea naranja que pasa por detrás de la foto */}
        <svg className="pointer-events-none absolute inset-0 hidden size-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <line x1="44" y1="104" x2="72" y2="-4" stroke="#f25a24" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* línea naranja que cruza solo la esquina inferior derecha de la foto */}
        <svg className="pointer-events-none absolute inset-0 z-20 hidden size-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <line x1="80" y1="104" x2="104" y2="58" stroke="#f25a24" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* indicador de scroll */}
        <div className="absolute bottom-8 right-6 z-10 hidden flex-col items-center gap-3 xl:flex" aria-hidden>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-humo [writing-mode:vertical-rl]">Scroll</span>
          <span className="relative h-20 w-px overflow-hidden bg-linea">
            <span className="absolute inset-x-0 top-0 h-7 animate-bajar bg-naranja" />
          </span>
        </div>

        <Contenedor className="relative z-10 grid w-full flex-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4" data-revelar="izq">
              <p className="etiqueta max-w-[14rem] leading-relaxed">Máquinas industriales especiales</p>
              <span className="h-px flex-1 bg-naranja/50" />
              <span className="font-display text-xs font-bold text-naranja">/ 01</span>
            </div>
            <h1 className="titular mt-7 text-[clamp(2.2rem,min(4.4vw,7.2svh),4.3rem)]">
              <span className="block" data-revelar>Diseño y construcción</span>
              <span className="block" data-revelar style={retraso(1, 120)}>de máquinas</span>
              <span className="block text-naranja" data-revelar style={retraso(2, 120)}>industriales especiales</span>
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed" data-revelar style={retraso(3, 120)}>
              Brindamos soluciones a procesos productivos. Desarrollamos, construimos e instalamos máquinas a medida.
            </p>
            <div className="mt-9 flex flex-wrap gap-3" data-revelar style={retraso(4, 120)}>
              <Boton href="/contacto/">Contactanos</Boton>
              <Boton href="/productos/" variante="borde">Ver productos</Boton>
            </div>
            <Cota texto="Desde 1992 · Villa Tesei, Hurlingham" className="mt-10 max-w-md" />
          </div>

          <div className="relative lg:col-span-6" data-revelar style={retraso(1, 150)}>
            <div className="chaflan c-tr c-bl c-lg relative aspect-[4/3] overflow-hidden bg-linea lg:aspect-auto lg:h-[min(68svh,640px)]">
              <img src="/img/hero.webp" alt="Cabezal de la forradora de tres cabezales fabricada por Máxima" width={1470} height={780} fetchPriority="high" className="size-full animate-zoom-lento object-cover" />
              <div className="absolute left-0 top-0 bg-niebla px-5 py-4">
                <p className="font-display text-sm font-bold text-tinta">Forradora de tres cabezales</p>
                <p className="text-xs font-bold text-naranja">34.63° S · 58.63° O</p>
              </div>
            </div>
            <Mira className="absolute -left-2 -top-2" />
            <Mira className="absolute -bottom-2 -right-2" />
            <Link href="/productos/detalle/?slug=forradora-de-tres-cabezales" className="group absolute -top-8 right-[18%] grid size-24 place-items-center rounded-full bg-naranja text-white shadow-lg transition-colors duration-300 hover:bg-tinta sm:size-28" aria-label="Ver la forradora de tres cabezales">
              <Flecha width={28} height={28} className="flecha" />
              <span className="absolute inset-1.5 rounded-full border border-white/40" aria-hidden />
            </Link>
          </div>
        </Contenedor>
      </section>

      {/* 02 — Sobre nosotros */}
      <section className="chaflan c-tl c-br c-lg rejilla-oscura relative bg-tinta text-white/65">
        <Mira className="absolute right-[34%] top-14 hidden lg:block" />
        <Contenedor className="grid gap-12 py-24 lg:grid-cols-[1.1fr_1fr_0.8fr] lg:py-32">
          <div>
            <Etiqueta n="02" oscuro>Sobre nosotros</Etiqueta>
            <h2 className="titular mt-6 text-[clamp(2rem,3.2vw,3rem)] text-white" data-revelar>
              30 años de experiencia en <span className="text-naranja">fabricación de máquinas especiales</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed" data-revelar style={retraso(1)}>
              En Máxima somos una empresa familiar, constituida en el año 1992: tres décadas de experiencia en el mantenimiento y automatización de industrias. Somos además una pequeña empresa dedicada al diseño y construcción de máquinas industriales especiales.
            </p>
            <Link href="/sobre-nosotros/" className="enlace-nav mt-8 inline-flex items-center gap-2 text-sm font-bold text-white" data-revelar style={retraso(2)}>
              Saber más <Flecha width={16} height={16} className="flecha text-naranja" />
            </Link>
          </div>
          <div className="group relative min-h-[340px]" data-revelar style={retraso(1)}>
            <div className="chaflan c-tr c-bl absolute inset-0 overflow-hidden">
              <img src="/img/home/bobinadora-semi-automatica-planta.webp" alt="Máquina bobinadora semi-automática en planta" loading="lazy" width={1080} height={810} className="foto size-full" />
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px self-end bg-white/10 lg:grid-cols-1">
            {CIFRAS.map(([n, t], i) => (
              <div key={t} className="relative flex flex-col-reverse gap-1 bg-tinta py-5 pl-5 lg:pl-8" data-revelar style={retraso(i, 110)}>
                <span className="absolute left-0 top-6 h-5 w-px bg-naranja" aria-hidden />
                <dt className="text-sm">{t}</dt>
                <dd className="font-display text-5xl font-semibold tracking-tight text-white">{n}</dd>
              </div>
            ))}
          </dl>
        </Contenedor>
      </section>

      {/* 03 — Soluciones */}
      <section className="py-20 lg:py-28">
        <Contenedor className="grid gap-12 lg:grid-cols-[0.8fr_2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Etiqueta n="03">Productos y desarrollos</Etiqueta>
            <h2 className="titular mt-6 text-[clamp(2.2rem,4vw,3.4rem)]" data-revelar>
              Soluciones <span className="text-naranja">para tu industria</span>
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed" data-revelar style={retraso(1)}>
              En Máxima s.r.l. ofrecemos una amplia variedad de soluciones para vos.
            </p>
          </div>
          <ul className="space-y-5">
            {SERVICIOS.map((s, i) => (
              <li key={s.titulo} className="relative" data-revelar style={retraso(i, 120)}>
                <Link href={s.href} className="chaflan c-br group grid overflow-hidden bg-white transition-colors duration-500 hover:bg-tinta sm:grid-cols-[1.25fr_1fr]">
                  <div className="flex flex-col p-7 sm:p-9">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm font-extrabold text-naranja">0{i + 1}</span>
                      <span className="h-px w-10 bg-naranja transition-all duration-500 group-hover:w-16" aria-hidden />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-tinta transition-colors duration-500 group-hover:text-white sm:text-[1.7rem]">{s.titulo}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed transition-colors duration-500 group-hover:text-white/70">{s.texto}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-tinta transition-colors duration-500 group-hover:text-naranja">
                      {s.cta} <Flecha width={16} height={16} className="flecha" />
                    </span>
                  </div>
                  <div className="relative min-h-[220px] overflow-hidden">
                    <img src={s.img} alt="" loading="lazy" width={486} height={386} className="foto absolute inset-0 size-full" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* 04 — Desarrollos a medida */}
      <section className="relative bg-naranja">
        <div className="grid lg:grid-cols-2">
          <div className="group relative min-h-[360px] lg:min-h-[580px]" data-revelar="izq">
            <div className="absolute inset-0 overflow-hidden">
              <img src="/img/home/desarrollos-a-medida.webp" alt="Dispositivo de conformado de bobinas desarrollado a medida" loading="lazy" width={640} height={480} className="foto size-full" />
            </div>
            <Mira className="absolute left-6 top-6" />
          </div>
          <div className="relative overflow-hidden px-5 py-16 text-white sm:px-12 lg:px-16 lg:py-24">
            <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <line x1="70" y1="0" x2="100" y2="60" stroke="#fff" strokeOpacity=".35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="etiqueta text-white/75" data-revelar="izq">
              <span className="text-tinta">/ 04</span>
              <span className="h-px w-8 bg-white" aria-hidden />
              <span>Desarrollos a medida</span>
            </p>
            <h2 className="titular relative mt-6 text-[clamp(2rem,3.4vw,3.2rem)] text-white" data-revelar>
              Desarrollamos, construimos e instalamos
              <span className="block text-tinta">máquinas a medida</span>
            </h2>
            <p className="relative mt-6 max-w-md text-lg leading-relaxed" data-revelar style={retraso(1)}>
              Fabricamos máquinas especializadas que se ajustan a tus necesidades.
            </p>
            <div className="relative" data-revelar style={retraso(2)}>
              <Boton href="/desarrollos/" className="mt-10">Ver desarrollos</Boton>
            </div>
            <div className="relative mt-14 flex max-w-md items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/80" aria-hidden>
              <span className="h-3 w-px bg-white" />
              <span className="h-px flex-1 bg-white/60" />
              <span>Diseño · Construcción · Instalación</span>
              <span className="h-px flex-1 bg-white/60" />
              <span className="h-3 w-px bg-white" />
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Catálogo destacado */}
      <section className="chaflan c-tr c-bl c-lg relative bg-white py-20 lg:py-28">
        <Contenedor>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Etiqueta n="05">Productos</Etiqueta>
              <h2 className="titular mt-6 text-[clamp(2.2rem,4vw,3.4rem)]" data-revelar>
                Máquinas probadas
                <span className="block text-naranja">y confiables</span>
              </h2>
            </div>
            <div data-revelar style={retraso(1)}>
              <Boton href="/productos/" variante="borde">Ver todo el catálogo</Boton>
            </div>
          </div>
          <div className="mt-12">
            <GrillaProductos limite={3} />
          </div>
        </Contenedor>
      </section>

      <Clientes />

      {/* 06 — Novedades */}
      <section className="py-20 lg:py-28">
        <Contenedor className="grid gap-12 lg:grid-cols-[0.8fr_2fr]">
          <div>
            <Etiqueta n="06">Novedades</Etiqueta>
            <h2 className="titular mt-6 text-[clamp(2.2rem,4vw,3.4rem)]" data-revelar>
              Últimas <span className="text-naranja">noticias</span>
            </h2>
            <div data-revelar style={retraso(1)}>
              <Boton href="/novedades/" variante="borde" className="mt-8">Ver todas</Boton>
            </div>
          </div>
          <ListaNoticias limite={3} />
        </Contenedor>
      </section>

      <LlamadoContacto />
    </>
  );
}
