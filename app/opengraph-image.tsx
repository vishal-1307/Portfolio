import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex", width: "100%", height: "100%", flexDirection: "column",
        justifyContent: "center", background: "#faf9f6", color: "#172332", padding: "88px",
      }}>
        <div style={{ display: "flex", color: "#234d9d", fontSize: 28, fontWeight: 600 }}>{site.title}</div>
        <div style={{ display: "flex", fontSize: 80, fontWeight: 700, lineHeight: 1.07, marginTop: 23 }}>
          Vishal Kumar Thakur
        </div>
        <div style={{ display: "flex", width: 162, height: 4, background: "#234d9d", marginTop: 38 }} />
        <div style={{ display: "flex", color: "#4d5969", fontSize: 27, marginTop: 24 }}>{site.domain}</div>
      </div>
    ),
    size,
  );
}
