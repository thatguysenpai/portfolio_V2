import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdulsalam Umar — Fullstack Developer & AI Engineer",
  description:
    "Fullstack developer and ML engineer specializing in AI system design, LLM integration, and production backend development. Based in Nigeria.",
  keywords: ["fullstack developer", "ML engineer", "AI systems", "Node.js", "Python", "React", "Next.js", "Nigeria"],
  authors: [{ name: "Abdulsalam Umar" }],
  openGraph: {
    title: "Abdulsalam Umar — Fullstack Developer & AI Engineer",
    description: "Builder-minded engineer shipping AI-powered products — from clinical triage pipelines to intelligent chatbot systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
