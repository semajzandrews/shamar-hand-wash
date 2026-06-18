"use client";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main
      style={{
        minHeight: "100svh",
        background: "#0b0a08",
        color: "#f2ede2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "32px 24px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          color: "#e86a2c",
        }}
      >
        ● The press jammed
      </div>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(48px, 9vw, 92px)",
          fontWeight: 700,
          fontStyle: "italic",
          margin: "16px 0 0",
          letterSpacing: "-0.02em",
        }}
      >
        Something needs a rewipe.
      </h1>
      <button
        onClick={() => reset()}
        style={{
          marginTop: 28,
          padding: "14px 22px",
          background: "#e86a2c",
          color: "#0b0a08",
          border: 0,
          cursor: "pointer",
          fontFamily: "var(--font-mono)",
          fontSize: 12.5,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          fontWeight: 600,
        }}
      >
        Try again
      </button>
    </main>
  );
}
