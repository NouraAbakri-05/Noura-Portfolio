import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #020617 0%, #0f172a 45%, #164e63 100%)",
        color: "white",
        textAlign: "center",
        padding: "80px",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 30,
          color: "#22d3ee",
          fontWeight: 600,
          marginBottom: 24,
          letterSpacing: "0.08em",
        }}
      >
        EMBEDDED SYSTEMS • IoT • AI
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 76,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          marginBottom: 24,
        }}
      >
        Noura Abakri
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 34,
          color: "#cbd5e1",
          maxWidth: 900,
          lineHeight: 1.4,
        }}
      >
        Computer Engineering & Embedded Systems
      </div>
    </div>,
    size,
  );
}
