import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/**
 * Favicon: the-folio-mark (serif S whose lower bowl cradles a bead),
 * monochrome cream on photographic ink, per binding spec share_surface.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#0b0a08",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
          <path
            d="M22 9 Q19 6 14 6 Q9 6 9 10 Q9 13 14 14 Q19 15 19 18 Q19 22 14 22 Q9 22 7 19"
            stroke="#f2ede2"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="20" r="2" fill="#e86a2c" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
