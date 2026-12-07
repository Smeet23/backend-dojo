import type { MetadataRoute } from "next";

/** Lets the site be added to a phone's Home Screen, opening straight to the daily session. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Grokstack",
    short_name: "Grokstack",
    description: "Daily interview practice: spaced review, new ideas and answers said out loud.",
    start_url: "/today",
    display: "standalone",
    background_color: "#121211",
    theme_color: "#121211",
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
