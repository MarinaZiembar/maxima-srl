import type { NextConfig } from "next";

// Sitio 100% estático: `npm run build` genera la carpeta `out/`,
// que se sube tal cual a public_html del cPanel.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true }, // las imágenes ya se optimizan a WebP con scripts/descargar-imagenes.mjs
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
