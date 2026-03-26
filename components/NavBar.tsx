export default function NavBar() {
  return (
    <nav
      style={{
        borderBottom: "1px solid var(--border)",
        padding: "0.875rem 1.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        background: "rgba(10,10,10,0.95)",
        backdropFilter: "blur(8px)",
        zIndex: 100,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <span style={{ fontSize: "1.25rem" }}>🦞</span>
        <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "#fff" }}>
          OpenClaw Setup Guide
        </span>
        <span
          style={{
            background: "#10b98120",
            color: "#10b981",
            border: "1px solid #10b98140",
            borderRadius: "100px",
            padding: "0.2rem 0.6rem",
            fontSize: "0.7rem",
            fontWeight: 600,
          }}
        >
          Operator Edition
        </span>
      </div>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <a
          href="https://docs.openclaw.ai"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--muted)", fontSize: "0.85rem", textDecoration: "none" }}
        >
          Full Docs →
        </a>
        <a
          href="https://discord.com/invite/clawd"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "var(--accent)",
            color: "#000",
            padding: "0.4rem 0.9rem",
            borderRadius: "6px",
            fontSize: "0.8rem",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Community
        </a>
      </div>
    </nav>
  );
}
