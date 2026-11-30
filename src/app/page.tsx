const headline = "WEBSITE IS DOWN COZ OF FOUNDER";

const lines = [
  "The website is down due to Founder problem",
  "Because founder didnt gave me the money so yaah",
];

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "2rem",
        textAlign: "center",
        backgroundColor: "#020617",
        color: "#e2e8f0",
        fontFamily:
          "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: "clamp(1.75rem, 6vw, 3.5rem)",
          lineHeight: 1.15,
          letterSpacing: "0.02em",
          color: "#f8fafc",
        }}
      >
        {headline}
      </h1>
      <div
        style={{
          display: "grid",
          gap: "0.75rem",
          fontSize: "clamp(1rem, 3vw, 1.25rem)",
          lineHeight: 1.6,
        }}
      >
        {lines.map((line) => (
          <p key={line} style={{ margin: 0 }}>
            {line}
          </p>
        ))}
      </div>
    </main>
  );
}
