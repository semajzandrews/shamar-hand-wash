export default function NotFound() {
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
        fontFamily: "var(--font-body)",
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
        ● No folio here
      </div>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(56px, 12vw, 120px)",
          fontWeight: 700,
          fontStyle: "italic",
          margin: "16px 0 0",
          letterSpacing: "-0.025em",
        }}
      >
        Page off the page.
      </h1>
      <p style={{ marginTop: 16, color: "#e5ddc8", maxWidth: 420, lineHeight: 1.6 }}>
        That issue is not here. Head back to the front cover.
      </p>
      <a
        href="/"
        style={{
          marginTop: 28,
          padding: "14px 22px",
          border: "1px solid rgba(242,237,226,0.3)",
          color: "#f2ede2",
          fontFamily: "var(--font-mono)",
          fontSize: 12.5,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          fontWeight: 600,
        }}
      >
        Back to Issue No. 19
      </a>
    </main>
  );
}
