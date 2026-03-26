import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenClaw Operator Setup Guide",
  description:
    "The complete guide to setting up OpenClaw — your self-hosted AI agent gateway. Works with ChatGPT Pro, Claude, Gemini, or any API key. Built by Raize The Vibe.",
  openGraph: {
    title: "OpenClaw Operator Setup Guide",
    description: "Turn your AI subscription into a 24/7 personal agent. Complete setup guide by Raize The Vibe.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
