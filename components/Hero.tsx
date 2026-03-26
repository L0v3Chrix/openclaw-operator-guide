export default function Hero() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0f1a12 0%, #0a0a0a 50%, #0d0f1a 100%)",
        borderBottom: "1px solid var(--border)",
        padding: "4rem 1.5rem 3.5rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "#10b98115",
            border: "1px solid #10b98130",
            borderRadius: "100px",
            padding: "0.35rem 1rem",
            fontSize: "0.8rem",
            color: "#10b981",
            fontWeight: 600,
            marginBottom: "1.5rem",
          }}
        >
          <span>🦞</span>
          <span>Self-Hosted · Provider Agnostic · Works in 90 Minutes</span>
        </div>

        <h1
          style={{
            fontSize: "clamp(1.8rem, 5vw, 3rem)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.2,
            marginBottom: "1rem",
            letterSpacing: "-0.02em",
          }}
        >
          Set Up Your{" "}
          <span style={{ color: "#10b981" }}>Personal AI Agent</span>
          {" "}with OpenClaw
        </h1>

        <p
          style={{
            fontSize: "1.1rem",
            color: "#888",
            marginBottom: "2rem",
            lineHeight: 1.6,
          }}
        >
          Use your existing AI subscription — ChatGPT Pro, Claude, Gemini, or any API key.
          Self-hosted, privacy-first, runs 24/7 in the background.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {[
            { icon: "⏱", text: "~90 min setup" },
            { icon: "💳", text: "Use your existing plan" },
            { icon: "🔒", text: "Self-hosted" },
            { icon: "🧠", text: "Persistent memory" },
            { icon: "🔌", text: "Any AI provider" },
          ].map((item) => (
            <div
              key={item.text}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "0.5rem 0.9rem",
                fontSize: "0.85rem",
                color: "#ccc",
              }}
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        {/* Provider logos row */}
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          {["ChatGPT Pro", "Claude", "Gemini", "Any OpenAI-compatible API"].map((p) => (
            <span
              key={p}
              style={{
                background: "#ffffff08",
                border: "1px solid #ffffff15",
                borderRadius: "6px",
                padding: "0.3rem 0.7rem",
                fontSize: "0.75rem",
                color: "#666",
              }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
