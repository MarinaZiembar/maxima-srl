import type { Metadata } from "next";
import { CabeceraPagina, Clientes, Contenedor, Cota, Etiqueta, LlamadoContacto, Mira, retraso } from "@/components/Bloques";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description: "Máxima s.r.l. es una empresa familiar constituida en el año 1.992, dedicada al diseño y construcción de máquinas industriales especiales.",
  alternates: { canonical: "/sobre-nosotros/" },
};

const CIFRAS = [
  ["650+", "Productos"],
  ["30", "Años de experiencia"],
  ["250+", "Proyectos"],
];

export default function SobreNosotros() {
  return (
    <>
      <CabeceraPagina etiqueta="Sobre nosotros" titulo="En Máxima s.r.l. creamos soluciones" gris="a medida para tu empresa" />

      <section className="py-20 lg:py-28">
        <Contenedor className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="group relative min-h-[400px]" data-revelar="izq">
            <div className="chaflan c-tr c-bl c-lg absolute inset-0 overflow-hidden bg-linea">
              <img src="/img/hero.webp" alt="Detalle de cabezal forrador fabricado por Máxima" width={1470} height={780} className="foto size-full" />
            </div>
            <Mira className="absolute -right-2 -bottom-2" />
          </div>
          <div className="space-y-5 text-lg leading-relaxed lg:py-8">
            <Etiqueta n="01">Nuestra historia</Etiqueta>
            <p className="font-display text-2xl font-bold leading-snug text-tinta" data-revelar>
              Somos una empresa familiar constituida en el año 1.992.
            </p>
            <p data-revelar style={retraso(1)}>
              A lo largo de los años fuimos incorporando experiencias y conocimientos técnicos, los que redundan en mejores desarrollos de las nuevas máquinas. Esto nos permite ir cada vez un poco más adelante en los diseños y complejidades de las máquinas. Y también ampliar nuestra cartera de clientes.
            </p>
            <Cota texto="1992 — hoy" className="pt-6" />
          </div>
        </Contenedor>
      </section>

      <section className="chaflan c-tl c-br c-lg rejilla-oscura relative bg-tinta text-white/65">
        <Mira className="absolute right-[12%] top-16 hidden md:block" />
        <Contenedor className="py-20 lg:py-28">
          <Etiqueta n="02" oscuro>Máxima en números</Etiqueta>
          <h2 className="titular mt-6 max-w-3xl text-[clamp(2.2rem,4.4vw,3.9rem)] text-white" data-revelar>Soluciones customizadas <span className="text-naranja">para cada cliente</span></h2>
          <dl className="mt-14 grid gap-px bg-white/10 sm:grid-cols-3">
            {CIFRAS.map(([n, t], i) => (
              <div key={t} className="relative flex flex-col-reverse gap-2 bg-tinta py-8 pl-5 sm:px-8" data-revelar style={retraso(i, 120)}>
                <span className="absolute left-0 top-10 h-6 w-px bg-naranja" aria-hidden />
                <dt>{t}</dt>
                <dd className="font-display text-7xl font-semibold tracking-tight text-white">{n}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-14 max-w-2xl text-lg leading-relaxed" data-revelar>
            En Máxima diseñamos y construimos las máquinas de acuerdo a los requerimientos técnicos, el tipo de trabajo y el presupuesto asignado.
          </p>
        </Contenedor>
      </section>

      <section className="py-20 lg:py-28">
        <Contenedor className="grid gap-5 md:grid-cols-2">
          {[
            ["03", "Soluciones innovadoras", "Nuestros clientes, principalmente PyMEs y de muy distintos rubros, confían en nosotros para resolver los problemas productivos cuando no existen en el mercado de maquinaria estándar las herramientas que requiere una determinada producción."],
            ["04", "Calidad garantizada", "Nos esmeramos en mantener siempre nuestros estándares de calidad al máximo, proveyendo además soporte técnico ante cualquier eventualidad ocurrida. Nuestro mayor empeño está puesto en la confiabilidad del equipo entregado."],
          ].map(([n, t, d], i) => (
            <article key={t} className={`chaflan ${i ? "c-tr" : "c-bl"} relative bg-white p-8 sm:p-12`} data-revelar style={retraso(i, 140)}>
              <Etiqueta n={n}>Valor</Etiqueta>
              <h2 className="titular mt-6 text-4xl">{t}</h2>
              <p className="mt-5 text-lg leading-relaxed">{d}</p>
            </article>
          ))}
        </Contenedor>
      </section>

      <Clientes destacado="ya confiaron en nosotros" corteInferior={false} />
      <LlamadoContacto fondo="blanco" />
    </>
  );
}
