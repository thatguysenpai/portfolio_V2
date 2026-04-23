"use client";

import { experience } from "@/lib/data";

const typeColors: Record<string, string> = {
  Project: "var(--accent)",
  Mentorship: "var(--accent-purple)",
  Training: "var(--accent-blue)",
};

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        padding: "6rem 2rem",
        background: "var(--bg-2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "3.5rem" }}>
          <p className="section-label">04 — Experience</p>
          <span className="accent-line" />
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--text-primary)",
              lineHeight: 1.1,
            }}
          >
            Where I&rsquo;ve been{" "}
            <em style={{ color: "var(--accent)" }}>doing the work.</em>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "4rem",
          }}
          className="exp-grid"
        >
          {/* Timeline */}
          <div style={{ position: "relative" }}>
            {experience.map((exp, idx) => {
              const color = typeColors[exp.type] || "var(--accent)";
              return (
                <div
                  key={idx}
                  style={{
                    position: "relative",
                    paddingLeft: "1.5rem",
                    paddingBottom: idx < experience.length - 1 ? "3rem" : "0",
                    borderLeft: `1px solid var(--border)`,
                  }}
                >
                  {/* Dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "-5px",
                      top: "6px",
                      width: "9px",
                      height: "9px",
                      background: color,
                      border: "2px solid var(--bg-2)",
                    }}
                  />

                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.62rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: color,
                      marginBottom: "0.4rem",
                    }}
                  >
                    {exp.type}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.1rem",
                      color: "var(--text-primary)",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {exp.role}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.85rem",
                      color: "var(--text-secondary)",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {exp.org}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.65rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    {exp.period}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {experience.map((exp, idx) => {
              const color = typeColors[exp.type] || "var(--accent)";
              return (
                <div
                  key={idx}
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderLeft: `3px solid ${color}`,
                    padding: "1.8rem",
                  }}
                  className="card-hover"
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.25rem",
                      color: "var(--text-primary)",
                      marginBottom: "0.3rem",
                    }}
                  >
                    {exp.role}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      color: color,
                      letterSpacing: "0.08em",
                      marginBottom: "1rem",
                    }}
                  >
                    {exp.org} · {exp.period}
                  </p>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    {exp.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                          fontSize: "0.9rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.6,
                        }}
                      >
                        <span
                          style={{
                            color: color,
                            marginTop: "3px",
                            fontSize: "0.7rem",
                            flexShrink: 0,
                          }}
                        >
                          ▸
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
