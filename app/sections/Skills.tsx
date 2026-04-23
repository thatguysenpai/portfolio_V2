"use client";

import { skills } from "@/lib/data";

const categoryColors: Record<string, string> = {
  "AI / LLMs": "var(--accent)",
  "ML / Python": "var(--accent-blue)",
  Backend: "var(--accent-green)",
  Frontend: "var(--accent-purple)",
  Databases: "#e85020",
  Infrastructure: "#20e8e8",
  Other: "var(--text-secondary)",
};

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "6rem 2rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: "3.5rem" }}>
        <p className="section-label">03 — Skills</p>
        <span className="accent-line" />
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "var(--text-primary)",
            lineHeight: 1.1,
          }}
        >
          The tools I think{" "}
          <em style={{ color: "var(--accent)" }}>and ship</em> with.
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1px",
          background: "var(--border)",
        }}
      >
        {Object.entries(skills).map(([category, items]) => {
          const color = categoryColors[category] || "var(--accent)";
          return (
            <div
              key={category}
              style={{
                background: "var(--bg-card)",
                padding: "2rem",
                transition: "background 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--bg-3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--bg-card)";
              }}
            >
              {/* Category header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "1.2rem",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    background: color,
                    display: "inline-block",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: color,
                  }}
                >
                  {category}
                </span>
              </div>

              {/* Skill tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {items.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.82rem",
                      padding: "5px 12px",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--border)",
                      color: "var(--text-secondary)",
                      transition: "all 0.2s ease",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.borderColor = color;
                      el.style.color = "var(--text-primary)";
                      el.style.background = `${color}10`;
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.borderColor = "var(--border)";
                      el.style.color = "var(--text-secondary)";
                      el.style.background = "rgba(255,255,255,0.03)";
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Terminal block at the bottom */}
      <div
        style={{
          marginTop: "3rem",
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          padding: "1.5rem 2rem",
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          color: "var(--text-secondary)",
          lineHeight: 1.8,
        }}
      >
        <div style={{ color: "var(--text-muted)", marginBottom: "0.8rem" }}>
          <span style={{ color: "var(--accent)" }}>~/abdulsalam</span>{" "}
          <span style={{ color: "var(--text-muted)" }}>$</span> cat stack.json
        </div>
        <div>
          <span style={{ color: "var(--accent-blue)" }}>{"{"}</span>
          <br />
          &nbsp;&nbsp;<span style={{ color: "var(--accent)" }}>"preferred_stack"</span>:{" "}
          <span style={{ color: "var(--accent-green)" }}>
            "Node.js · FastAPI · React/Next.js · PostgreSQL · Gemini API"
          </span>,
          <br />
          &nbsp;&nbsp;<span style={{ color: "var(--accent)" }}>"learning_now"</span>:{" "}
          <span style={{ color: "var(--accent-green)" }}>
            "Advanced RAG · LangChain · Vector DBs · MLOps pipelines"
          </span>,
          <br />
          &nbsp;&nbsp;<span style={{ color: "var(--accent)" }}>"available_for"</span>:{" "}
          <span style={{ color: "var(--accent-green)" }}>
            "Fullstack roles · AI/ML engineering · Contract projects"
          </span>
          <br />
          <span style={{ color: "var(--accent-blue)" }}>{"}"}</span>
        </div>
      </div>
    </section>
  );
}
