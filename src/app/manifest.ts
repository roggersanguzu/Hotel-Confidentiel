import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hotel Le' Confidentiel", short_name: "Le' Confidentiel",
    description: "Rooms, reservations, dining, events and connected guest services in Arua.",
    start_url: "/", display: "standalone", background_color: "#06231e", theme_color: "#06231e",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
