import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kids Learning World",
    short_name: "Kids World",
    description:
      "Playful, ad-free, offline-first bilingual (English & Gujarati) learning platform for kids aged 4–8.",
    start_url: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#FFFBF0",
    theme_color: "#38BDF8",
    categories: ["education", "kids"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
