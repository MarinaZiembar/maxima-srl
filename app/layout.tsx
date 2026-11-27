import type { Metadata, Viewport } from "next";
import { Almarai } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SCRIPT_EFECTOS } from "@/lib/efectos";
import { SITE } from "@/lib/site";
import "./globals.css";

// next/font descarga las fuentes en el build y las sirve desde el mismo dominio (sin pedidos a Google).
// Almarai incluye latino y árabe; con preload: false next/font no exige elegir subset.
const almarai = Almarai({ weight: ["300", "400", "700", "800"], variable: "--font-almarai", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.titulo, template: "%s | Máxima srl" },
  description: SITE.descripcion,
  keywords: ["máquinas industriales especiales", "máquinas a medida", "bobinadora", "forradora", "checkweiger", "balanza llenadora", "automatización industrial", "Hurlingham"],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE.url,
    siteName: SITE.nombre,
    title: SITE.titulo,
    description: SITE.descripcion,
  },
  twitter: { card: "summary_large_image", title: SITE.titulo, description: SITE.descripcion },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-icon.png" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f25a24", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Máxima srl",
  url: SITE.url,
  logo: `${SITE.url}/logo.svg`,
  email: SITE.email,
  telephone: "+54 11 4459-5533",
  foundingDate: "1992",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.direccion.linea1,
    addressLocality: "Villa Tesei, Hurlingham",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  sameAs: [SITE.redes.linkedin, SITE.redes.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={almarai.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_EFECTOS }} />
      </head>
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-tinta focus:px-4 focus:py-2 focus:text-white">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
