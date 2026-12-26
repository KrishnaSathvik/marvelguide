import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Marvel Guide",
    short_name: "Marvel Guide",
    description: "A simple fan guide to Avengers: Doomsday, Secret Wars and the MCU. Unofficial fan project.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f1e6",
    theme_color: "#111111",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
