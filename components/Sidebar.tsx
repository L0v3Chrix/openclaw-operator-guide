"use client";
import { TocItem } from "@/lib/guide";

export default function Sidebar({ toc }: { toc: TocItem[] }) {
  const h2Items = toc.filter((t) => t.level === 2);

  return (
    <aside
      style={{
        position: "sticky",
        top: "80px",
        alignSelf: "start",
        maxHeight: "calc(100vh - 100px)",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "1.25rem",
        }}
      >
        <p
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--muted)",
            marginBottom: "0.75rem",
          }}
        >
          On This Page
        </p>
        <nav>
          {h2Items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{
                display: "block",
                padding: "0.35rem 0",
                fontSize: "0.82rem",
                color: "var(--muted)",
                textDecoration: "none",
                borderLeft: "2px solid transparent",
                paddingLeft: "0.75rem",
                marginLeft: "-0.75rem",
                lineHeight: 1.4,
                transition: "color 0.15s, border-color 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#fff";
                (e.target as HTMLElement).style.borderColor = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "var(--muted)";
                (e.target as HTMLElement).style.borderColor = "transparent";
              }}
            >
              {item.text}
            </a>
          ))}
        </nav>
      </div>

      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "1.25rem",
          marginTop: "1rem",
        }}
      >
        <p
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--muted)",
            marginBottom: "0.75rem",
          }}
        >
          Quick Install
        </p>
        <code
          style={{
            display: "block",
            background: "#111",
            border: "1px solid var(--border)",
            borderRadius: "6px",
            padding: "0.75rem",
            fontSize: "0.75rem",
            color: "#7dd3fc",
            wordBreak: "break-all",
            lineHeight: 1.6,
          }}
        >
          curl -fsSL https://openclaw.ai/install.sh | bash
        </code>
        <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.5rem" }}>
          Then: <code style={{ fontSize: "0.75rem", color: "#7dd3fc" }}>openclaw onboard --install-daemon</code>
        </p>
      </div>

      <div
        style={{
          background: "linear-gradient(135deg, #10b98110, #3b82f610)",
          border: "1px solid #10b98130",
          borderRadius: "12px",
          padding: "1.25rem",
          marginTop: "1rem",
        }}
      >
        <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#10b981", marginBottom: "0.5rem" }}>
          Need help getting set up?
        </p>
        <p style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.5 }}>
          Raize The Vibe offers hands-on onboarding and custom agent builds.
        </p>
        <a
          href="https://raiizethevibe.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: "0.75rem",
            background: "#10b981",
            color: "#000",
            padding: "0.4rem 0.8rem",
            borderRadius: "6px",
            fontSize: "0.75rem",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Raize The Vibe →
        </a>
      </div>
    </aside>
  );
}
