import { ImageResponse } from "next/og";

export const alt =
  "Future+ Foundery — Future-Ready Foundation Courses for Classes 5–10";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          backgroundColor: "#f4f0e5",
          color: "#14261d",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Brand & Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background:
                  "linear-gradient(135deg, #05B9F5 0%, #0866F5 48%, #9A12F5 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: "34px",
                fontWeight: 800,
              }}
            >
              +
            </div>
            <div
              style={{
                fontSize: "32px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                display: "flex",
              }}
            >
              Future
              <span style={{ color: "#0866F5" }}>+</span>
              &nbsp;Foundery
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#f0c9df",
              border: "2px solid #be8fa9",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            Classes 5–10 · For every child
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            Future-Ready Foundation Courses for Tomorrow&apos;s Builders.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#45564b",
              maxWidth: "860px",
              lineHeight: 1.4,
            }}
          >
            School Education + Future Education across 15 Industry Foundations,
            4 Learning Levels, 3 Hands-On STEM Kits &amp; School Partnerships.
          </div>
        </div>

        {/* Bottom Stats Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#6933a5",
            color: "#f4f0e5",
            borderRadius: "20px",
            padding: "22px 32px",
          }}
        >
          <div style={{ display: "flex", gap: "42px", fontSize: "22px", fontWeight: 600 }}>
            <span>15 Industry Foundations</span>
            <span>·</span>
            <span>School Partnerships</span>
            <span>·</span>
            <span>Live Online Classes</span>
          </div>
          <div style={{ fontSize: "20px", color: "#d6e59a", fontWeight: 700 }}>
            futureplusfoundery.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
