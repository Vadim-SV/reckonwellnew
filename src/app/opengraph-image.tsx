import { ImageResponse } from "next/og";
import { LOGO_SIZE, LOGO_WHITE_PNG_BASE64 } from "@/lib/pdf/logo";

/** Default social-sharing image for every page (1200×630). */
export const alt = "Reckonwell — Accounting & Outsourced Finance Operations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const logoWidth = 300;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#12233f",
          color: "#fff1e0",
        }}
      >
        <img
          src={`data:image/png;base64,${LOGO_WHITE_PNG_BASE64}`}
          width={logoWidth}
          height={Math.round((logoWidth * LOGO_SIZE.height) / LOGO_SIZE.width)}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, lineHeight: 1.08, letterSpacing: -1.5 }}>Your business is growing.</div>
          <div style={{ fontSize: 64, lineHeight: 1.08, letterSpacing: -1.5, color: "#8fb3cf" }}>
            Your finance workload shouldn&apos;t.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(255,241,224,0.7)" }}>
          <span>Accounting &amp; Outsourced Finance Operations</span>
          <span>London · UK-wide</span>
        </div>
      </div>
    ),
    size,
  );
}
