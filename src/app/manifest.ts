import type { MetadataRoute } from "next";

/** PWA: Talki se instala en el celular desde el navegador, sin tienda de apps. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Talki · AI public speaking coach",
    short_name: "Talki",
    description: "Practice public speaking with a live AI coach",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#f97316",
    lang: "en",
    categories: ["education", "productivity"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
