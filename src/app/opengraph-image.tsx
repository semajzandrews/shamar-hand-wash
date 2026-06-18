import { ImageResponse } from "next/og";

export const alt = "Shamar's Hand Wash · Issue No. 19, 635 South 19th Street, Newark";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * OG poster: SHAMAR set in Bodoni top-left, Söhne Mono dateline beneath,
 * the-deckled-corner glyph bottom-right at low opacity. Background is the
 * photographic ink with a single bead specular highlight center-right.
 */
export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#0b0a08",
          color: "#f2ede2",
          fontFamily: "serif",
          display: "flex",
          flexDirection: "column",
          padding: "76px 80px",
          position: "relative",
        }}
      >
        {/* Specular bead anchor */}
        <div
          style={{
            position: "absolute",
            top: 220,
            right: 180,
            width: 220,
            height: 220,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 35% 30%, #ffb071 0%, #7a3a18 25%, transparent 60%)",
            opacity: 0.7,
          }}
        />
        <div
          style={{
            fontSize: 16,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "#e86a2c",
            display: "flex",
          }}
        >
          ● Issue No. 19 · 635 South 19th Street · Newark NJ
        </div>
        <div
          style={{
            fontSize: 200,
            fontWeight: 700,
            letterSpacing: "-0.025em",
            lineHeight: 0.92,
            marginTop: 36,
            display: "flex",
          }}
        >
          SHAMAR&apos;S
        </div>
        <div
          style={{
            fontSize: 36,
            fontStyle: "italic",
            color: "#e5ddc8",
            marginTop: 18,
            display: "flex",
          }}
        >
          Hand Wash · two buckets, one mitt, never circles
        </div>
        <div
          style={{
            marginTop: "auto",
            fontSize: 16,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "#e5ddc8",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>Drop the keys · I&apos;ll text when she&apos;s done</span>
          <span style={{ color: "#e86a2c" }}>Vol. I — Summer ’26</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
