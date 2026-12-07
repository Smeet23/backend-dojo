import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home Screen icon: "G" on the site's dark background. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121211", color: "#7c9cff", fontSize: 120, fontWeight: 700 }}>
        G
      </div>
    ),
    size,
  );
}
