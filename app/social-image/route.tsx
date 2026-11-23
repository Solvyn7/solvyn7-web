import { ImageResponse } from "next/og";
import { siteName } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        width: "100%",
        height: "100%",
        background: "#000",
        color: "#fff",
      }}
    >
      <div
        style={{
          width: 72,
          height: 8,
          backgroundColor: "#d97757",
          marginBottom: 36,
        }}
      />
      <div style={{ fontSize: 112, fontWeight: 700 }}>{siteName}</div>
      <div style={{ marginTop: 12, fontSize: 40 }}>
        Independent product studio
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
