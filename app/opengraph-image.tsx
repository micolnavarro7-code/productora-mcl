import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — Productora de teatro y audiovisual`;

/**
 * Imagen Open Graph (compartir en redes). Reconstrucción del sello
 * de marca sobre negro con el wordmark y las rayas de claqueta.
 * Cuando el cliente envíe el logo definitivo en alta, puede sustituirse
 * por una imagen estática /public/og.png referenciada en el metadata.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#000000",
          color: "#ffffff",
          position: "relative",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* sello circular simplificado */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 150,
            height: 150,
            borderRadius: "50%",
            border: "6px solid #DF990F",
            background: "#0a0a0a",
            marginBottom: 40,
            fontSize: 54,
            fontWeight: 800,
          }}
        >
          <span>M</span>
          <span style={{ color: "#DF990F" }}>C</span>
          <span>L</span>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-2px",
          }}
        >
          <span>MISTER&nbsp;</span>
          <span style={{ color: "#DF990F" }}>CHAISE&nbsp;</span>
          <span>LONGUE</span>
        </div>

        <div style={{ marginTop: 28, fontSize: 34, color: "#a3a3a3" }}>
          Productora de teatro y audiovisual · Podcast · Documentales
        </div>

        {/* franja de claqueta inferior */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 22,
            display: "flex",
            background:
              "repeating-linear-gradient(-45deg,#DF990F 0px,#DF990F 28px,#000 28px,#000 56px,#C6271A 56px,#C6271A 84px,#000 84px,#000 112px)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
