import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Home Art Architects — স্থাপত্য ও প্রকৌশল পরামর্শ",
    short_name: "Home Art",
    description:
      "Architectural Design, BNBC Structural Engineering, 3D Visualization, Soil Testing & Plan Approval in Chowmuhani, Noakhali.",
    start_url: "/bn",
    display: "standalone",
    background_color: "#070d19",
    theme_color: "#0b4f9f",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
