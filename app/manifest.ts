import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Máxima srl",
    short_name: "Máxima",
    start_url: "/",
    display: "browser",
    background_color: "#f6f7f8",
    theme_color: "#0b0b0b",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }, { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
