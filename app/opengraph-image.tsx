import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";

export const alt = site.name;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#FAFAF9",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 500,
            marginBottom: 24,
            color: "#111",
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#6B6B6B",
            textAlign: "center",
            maxWidth: "80%",
          }}
        >
          {site.identity}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
