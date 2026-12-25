import { ImageResponse } from "next/og";

export const alt = "Samuel Vitor | Sistemas Sob Medida e Sites que Vendem";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const rows = [
    { left: "/api/projects", right: "200 OK", color: "#34D399" },
    { left: "Odô IA • Casa Maré", right: "No ar", color: "#94A3B8" },
    { left: "Vértice • Aura • Pulso", right: "No ar", color: "#94A3B8" },
    { left: "NorteClima • Rumo CRM", right: "No ar", color: "#94A3B8" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #090B10 0%, #0E131D 56%, #0B2620 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "#111622",
                border: "1.5px solid rgba(16, 185, 129, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: "#F8FAFC",
              }}
            >
              <span>sv</span>
              <span style={{ color: "#10B981", marginLeft: "1px" }}>/</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                }}
              >
                Samuel Vitor
              </span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#6EE7B7",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Fundador &amp; CEO • GS Group
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              background: "rgba(16, 185, 129, 0.14)",
              color: "#A7F3D0",
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            Portfólio Oficial
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "44px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              width: "620px",
            }}
          >
            <div
              style={{
                fontSize: "56px",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
              }}
            >
              Sistemas sob medida e sites que vendem.
            </div>
            <div
              style={{
                fontSize: "23px",
                lineHeight: 1.4,
                color: "#B6C2D6",
              }}
            >
              Sites leves no celular para gerar contatos no WhatsApp e sistemas web feitos para a rotina real da sua equipe.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              width: "400px",
              padding: "20px",
              borderRadius: "18px",
              background: "rgba(17, 20, 29, 0.88)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "10px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                fontSize: "14px",
                color: "#94A3B8",
              }}
            >
              <span>Ecossistema em produção</span>
              <span style={{ color: "#34D399", fontWeight: 700 }}>7 produtos</span>
            </div>
            {rows.map((row) => (
              <div
                key={row.left}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.05)",
                  fontSize: "16px",
                }}
              >
                <span style={{ color: "#E2E8F0", fontWeight: 600 }}>{row.left}</span>
                <span style={{ color: row.color, fontWeight: 700 }}>{row.right}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "18px",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            fontSize: "18px",
          }}
        >
          <span style={{ color: "#94A3B8" }}>samuel-vitor-portfolio.vercel.app</span>
          <span style={{ color: "#6EE7B7", fontWeight: 600 }}>GS Atelier System</span>
        </div>
      </div>
    ),
    { ...size }
  );
}