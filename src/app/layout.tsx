import { Inter } from "next/font/google";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import JsonLdScript from "@/components/JsonLdScript";
import LazyThirdParty from "@/components/LazyThirdParty";
import WebVitals from "@/components/monitoring/WebVitals";
import RegisterServiceWorker from "@/components/RegisterServiceWorker";
import { siteUrl } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Noura Abakri | Embedded Systems & IoT Engineer",
    template: "%s | Noura Abakri",
  },

  description:
    "Portfolio of Noura Abakri, Master's student in Computer Engineering and Embedded Systems, focused on embedded systems, IoT, artificial intelligence, computer vision, and intelligent solutions.",

  applicationName: "Noura Abakri Portfolio",

  keywords: [
    "Noura Abakri",
    "Embedded Systems",
    "IoT",
    "Computer Engineering",
    "Artificial Intelligence",
    "Computer Vision",
    "ESP32",
    "Arduino",
    "Python",
    "C++",
    "Java",
  ],

  authors: [{ name: "Noura Abakri" }],
  creator: "Noura Abakri",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Noura Abakri | Embedded Systems & IoT",
    description:
      "Computer Engineering and Embedded Systems portfolio featuring projects in embedded systems, IoT, AI, and software engineering.",
    siteName: "Noura Abakri Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Noura Abakri | Embedded Systems & IoT",
    description:
      "Computer Engineering and Embedded Systems portfolio featuring projects in embedded systems, IoT, AI, and software engineering.",
  },

  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      fr: "/fr",
    },
  },

  manifest: "/manifest.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#8b5cf6",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Generate unique ID for main content
  const _mainContentId = "main-content";
  return (
    <html lang="en" data-theme="ocean">
      <head>
        {/* Preconnect to likely external origins used by analytics, fonts and speed insights to reduce TLS/setup time */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://vercel.com" crossOrigin="" />

        {/* Preload critical CSS for better LCP */}
        <link rel="preload" href="/globals.css" as="style" />

        {/* Optimize first paint with critical rendering hints */}
        <link rel="preload" as="image" href="/hero-bg.webp" type="image/webp" />
      </head>
      <body className={inter.className}>
        {/* JSON-LD for the website. siteUrl is controlled server-side. */}
        <JsonLdScript siteUrl={siteUrl} />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <WebVitals />
        <ClientProviders />
        <LazyThirdParty />
        <main id={_mainContentId} tabIndex={-1}>
          {children}
        </main>
        {/* Client component handles SW registration without inline scripts */}
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
