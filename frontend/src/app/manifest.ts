
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "TCGen - AI Test Case Generator",
    short_name: "TCGen",
    description:
      "Generate and validate test cases from product requirement documents using AI agents.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#090e13",
    theme_color: "#090e13",

    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],

  screenshots: [
  {
    src: "/screenshots/tcgen-mobile.png",
    sizes: "1170x2532",
    type: "image/png",
    form_factor: "narrow",
    label: "TCGen mobile application",
  },
  {
    src: "/screenshots/tcgen-desktop.png",
    sizes: "3200x1800",
    type: "image/png",
    form_factor: "wide",
    label: "TCGen desktop application",
  },
],
  };
}
