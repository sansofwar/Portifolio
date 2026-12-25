import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Samuel Vitor | Engenharia Web, Sistemas Sob Medida & GS Group";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#E6E9EE",
          color: "#14181F",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "1px solid #C1C8D2",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #C1C8D2",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "4px",
                backgroundColor: "#14181F",
                color: "#EEF0F4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "20px",
              }}
            >
              SV
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700 }}>Samuel Vitor</span>
              <span style={{ fontSize: "16px", color: "#4C5665" }}>
                Fundador & CEO da GS Group
              </span>
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#D4E9DE",
              color: "#0F5635",
              padding: "8px 16px",
              borderRadius: "4px",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            Disponível para projetos · GS Group
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "940px" }}>
          <div
            style={{
              fontSize: "16px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#1847B8",
              fontWeight: 700,
            }}
          >
            ENGENHARIA WEB · SISTEMAS SOB MEDIDA · NEXT.JS & IA
          </div>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Sistemas sob medida e sites rápidos que tiram sua operação do improviso.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #C1C8D2",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#3C4451",
          }}
        >
          <span>8 produtos reais para testar no navegador</span>
          <span style={{ color: "#1847B8", fontWeight: 700 }}>GS Group · Natal, RN</span>
        </div>
      </div>
    ),
    size
  );
}
