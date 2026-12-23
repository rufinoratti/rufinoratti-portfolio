import { ImageResponse } from "next/og";
import { profile, siteUrl } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ff7a3d",
          color: "#1d1310",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, letterSpacing: -5 }}>{profile.name}</div>
          <div style={{ fontSize: 44, marginTop: 20 }}>{profile.role}</div>
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "3px solid #1d1310",
            paddingTop: 32,
            fontSize: 28,
            color: "#1d1310",
          }}
        >
          {new URL(siteUrl).host}
        </div>
      </div>
    ),
    size,
  );
}
