import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Read the real logo off disk so the card carries the actual brand mark.
  const logo = await readFile(
    join(process.cwd(), "public/brand/logo-wordmark-on-dark.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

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
          background: "#071426",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -140,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(0,107,255,0.75) 0%, rgba(0,107,255,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            left: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(0,107,255,0.38) 0%, rgba(0,107,255,0) 70%)",
            display: "flex",
          }}
        />

        <img src={logoSrc} alt="" width={430} height={78} />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 70,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.035em",
              lineHeight: 1.06,
            }}
          >
            Your Ideas. Our Expertise.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 70,
              fontWeight: 800,
              color: "#4f9bff",
              letterSpacing: "-0.035em",
              lineHeight: 1.06,
            }}
          >
            Real Results.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 28,
              color: "#8fa3bd",
              lineHeight: 1.4,
            }}
          >
            Websites · Web Applications · SaaS · CRM &amp; ERP · E-commerce
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
            fontSize: 24,
            color: "#8fa3bd",
          }}
        >
          <div style={{ display: "flex" }}>{siteConfig.tagline}</div>
          <div style={{ display: "flex", color: "#ffffff", fontWeight: 700 }}>
            webdoesit.com
          </div>
        </div>
      </div>
    ),
    size,
  );
}
