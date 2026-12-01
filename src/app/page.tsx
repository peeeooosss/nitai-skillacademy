const headline = "SITE IS DOWN DUE TO OPERATION TEAM";

export default function HomePage() {
  return (
    <main
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
        backgroundColor: "#020617",
        color: "#e2e8f0",
        overflow: "hidden",
        fontFamily:
          "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "-25%",
          filter: "blur(120px)",
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 25% 30%, rgba(59, 130, 246, 0.35), transparent 45%), radial-gradient(circle at 75% 70%, rgba(168, 85, 247, 0.3), transparent 45%), radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.9), #020617 70%)",
        }}
      />
      <h1
        style={{
          position: "relative",
          margin: 0,
          fontSize: "clamp(1.75rem, 6vw, 3.5rem)",
          lineHeight: 1.15,
          letterSpacing: "0.02em",
          color: "#f8fafc",
        }}
      >
        {headline}
      </h1>
    </main>
  );
}
