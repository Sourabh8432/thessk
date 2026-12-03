import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: 90, background: "#121212", color: "#f2f2f2",
    }}>
      <div style={{ display: "flex", alignItems: "baseline", fontSize: 126, fontWeight: 700 }}>
        THESSK<span style={{ color: "#ff4d4d" }}>.</span>
      </div>
      <div style={{ fontSize: 36, marginTop: 20 }}>Digital agency in Jaipur</div>
      <div style={{ fontSize: 26, marginTop: 24, color: "#c8c8c8" }}>
        Websites · Mobile apps · Design · Digital marketing
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
