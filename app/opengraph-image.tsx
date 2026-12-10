import { ImageResponse } from "next/og";

export const alt = "Examo — a clearer way to prepare for university exams";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 84px",
        color: "#173d36",
        backgroundColor: "#f7f8f5",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 16,
            background: "#1f6f63",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          E
        </div>
        examo<span style={{ color: "#1f6f63" }}>.</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 64,
            lineHeight: 1.08,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          University exam prep,
          <br />
          <span style={{ color: "#1f6f63" }}>one clear step at a time.</span>
        </div>
        <div style={{ fontSize: 25, color: "#5d6d66" }}>
          Plan revision, practice active recall and track your progress.
        </div>
      </div>
      <div style={{ fontSize: 19, color: "#5d6d66" }}>
        A focused study space for your courses and goals.
      </div>
    </div>,
    size,
  );
}
