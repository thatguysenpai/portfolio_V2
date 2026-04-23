"use client";

import { useState } from "react";
import { projects } from "@/lib/data";

export default function Projects() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      id="projects"
      style={{
        padding: "6rem 2rem",
        background: "var(--bg-2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "3.5rem" }}>
          <p className="section-label">02 — Projects</p>
          <span className="accent-line" />
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--text-primary)",
              maxWidth: "600px",
              lineHeight: 1.1,
            }}
          >
            Things I&rsquo;ve built that{" "}
            <em style={{ color: "var(--accent)" }}>actually work</em> in
            production.
          </h2>
        </div>

        {/* Project grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "1.5px",
            background: "var(--border)",
          }}
          className="projects-grid"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() =>
                setActive(active === project.id ? null : project.id)
              }
              style={{
                background: active === project.id ? "var(--bg-3)" : "var(--bg-card)",
                padding: "2rem",
                cursor: "pointer",
                transition: "background 0.3s ease",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top accent bar */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: project.color,
                  opacity: active === project.id ? 1 : 0.3,
                  transition: "opacity 0.3s ease",
                }}
              />

              {/* Tags */}
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  flexWrap: "wrap",
                  marginBottom: "1.2rem",
                }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      padding: "2px 8px",
                      border: "1px solid var(--border-bright)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "2px 8px",
                    color: project.status === "In Progress" ? "var(--accent-green)" : "var(--text-muted)",
                    border: `1px solid ${project.status === "In Progress" ? "rgba(32,232,160,0.3)" : "var(--border)"}`,
                    marginLeft: "auto",
                  }}
                >
                  {project.status}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  color: "var(--text-primary)",
                  marginBottom: "0.3rem",
                  lineHeight: 1.1,
                }}
              >
                {project.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: project.color,
                  letterSpacing: "0.08em",
                  marginBottom: "1rem",
                }}
              >
                {project.subtitle}
              </p>

              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  marginBottom: "1.2rem",
                }}
              >
                {project.description}
              </p>

              {/* Expanded content */}
              <div
                style={{
                  maxHeight: active === project.id ? "600px" : "0",
                  overflow: "hidden",
                  transition: "max-height 0.5s ease",
                }}
              >
                <p
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    marginBottom: "1.2rem",
                    paddingTop: "0.5rem",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  {project.longDescription}
                </p>

                <ul style={{ listStyle: "none", marginBottom: "1.5rem" }}>
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.75rem",
                        color: "var(--text-secondary)",
                        padding: "4px 0",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "8px",
                      }}
                    >
                      <span style={{ color: project.color, marginTop: "2px" }}>▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {project.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.62rem",
                      padding: "3px 8px",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--border)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Period */}
              <div
                style={{
                  marginTop: "1.5rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {project.period}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: project.color,
                  }}
                >
                  {active === project.id ? "↑ Less" : "↓ More"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
