import { getGuideHtml, getToc } from "@/lib/guide";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Sidebar from "@/components/Sidebar";

export default async function Home() {
  const html = await getGuideHtml();
  const toc = await getToc();

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <NavBar />
      <Hero />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "2rem 1.5rem 4rem",
          display: "grid",
          gridTemplateColumns: "1fr 260px",
          gap: "3rem",
          alignItems: "start",
        }}
        className="layout-grid"
      >
        <main>
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </main>

        <Sidebar toc={toc} />
      </div>

      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "2rem",
          textAlign: "center",
          color: "var(--muted)",
          fontSize: "0.875rem",
        }}
      >
        Built by{" "}
        <a
          href="https://raiizethevibe.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--accent)" }}
        >
          Raize The Vibe
        </a>{" "}
        · OpenClaw Operator Guide ·{" "}
        <a
          href="https://docs.openclaw.ai"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--muted)" }}
        >
          Official Docs
        </a>
        {" · "}
        <a
          href="https://discord.com/invite/clawd"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--muted)" }}
        >
          Community
        </a>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
