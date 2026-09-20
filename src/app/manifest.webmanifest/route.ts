import { siteUrl } from "@/lib/seo";

export async function GET() {
  const manifest = {
    name: "Noura Abakri Portfolio",
    short_name: "Noura Abakri",
    description:
      "Portfolio of Noura Abakri, Master's student in Computer Engineering and Embedded Systems, focused on Embedded Systems, IoT, AI, and intelligent solutions.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#22d3ee",

    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any maskable",
      },
    ],

    screenshots: [
      {
        src: `${siteUrl}/opengraph-image`,
        sizes: "1200x630",
        type: "image/png",
        form_factor: "wide",
      },
    ],

    categories: ["portfolio", "engineering", "technology"],

    shortcuts: [
      { name: "Projects", url: "/en#projects" },
      { name: "Contact", url: "/en#contact" },
    ],
  };

  return Response.json(manifest);
}
