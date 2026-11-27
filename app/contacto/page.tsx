import type { Metadata } from "next";
import { Suspense } from "react";
import { CabeceraPagina, Contenedor, Etiqueta, Mira } from "@/components/Bloques";
import { FormularioContacto } from "@/components/FormularioContacto";
import { Mail, Pin, Tel } from "@/components/Iconos";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "¿Tenés alguna duda? Escribinos. Felipe Pastre 2090, Villa Tesei, Hurlingham. Tel: 4459-5533.",
  alternates: { canonical: "/contacto/" },
};

export default function Contacto() {
  return (
    <>
      <CabeceraPagina etiqueta="Contacto" titulo="¿Tenés alguna duda?" gris="Escribinos" />
      <section className="py-16 lg:py-24">
        <Contenedor className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col">
            <Etiqueta n="01">Dónde estamos</Etiqueta>
            <p className="mt-6 text-lg leading-relaxed">Nos encontramos ubicados en la Zona Oeste del Conurbano Bonaerense, de fácil acceso.</p>
            <address className="mt-10 space-y-6 not-italic" data-revelar>
              <a href={SITE.direccion.mapa} target="_blank" rel="noopener noreferrer" className="flex gap-4 text-tinta hover:text-naranja">
                <Pin className="mt-1 shrink-0 text-naranja" />
                <span>{SITE.direccion.linea1}<br />{SITE.direccion.linea2}, {SITE.direccion.linea3}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className="flex gap-4 text-tinta hover:text-naranja">
                <Mail className="shrink-0 text-naranja" /> {SITE.email}
              </a>
              <a href={SITE.telefono.href} className="flex gap-4 text-tinta hover:text-naranja">
                <Tel className="shrink-0 text-naranja" /> Tel: {SITE.telefono.texto}
              </a>
            </address>
            {/* el mapa se estira hasta el final del formulario */}
            <div className="relative mt-10 flex min-h-[320px] flex-1 flex-col" data-revelar>
            <Mira className="absolute -left-2 -top-2 z-10" />
            <div className="chaflan c-tr c-bl flex-1 overflow-hidden bg-linea">
              <iframe
                title="Mapa: Felipe Pastre 2090, Villa Tesei, Hurlingham"
                src={SITE.direccion.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full"
              />
            </div>
            </div>
          </div>
          <div className="chaflan c-tr relative flex flex-col bg-white p-7 sm:p-10">
            <Etiqueta n="02">Formulario</Etiqueta>
            <h2 className="titular mb-10 mt-6 text-4xl" data-revelar>Pedí tu <span className="text-naranja">cotización</span></h2>
            <Suspense fallback={null}>
              <FormularioContacto className="flex-1" />
            </Suspense>
          </div>
        </Contenedor>
      </section>
    </>
  );
}
