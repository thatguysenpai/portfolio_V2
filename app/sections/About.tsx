"use client";

import { personal, education } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "6rem 2rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "start",
        }}
        className="about-grid"
      >
        {/* Left column */}
        <div>
          <p className="section-label">01 — About</p>
          <span className="accent-line" />
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
              color: "var(--text-primary)",
            }}
          >
            Builder at the intersection of{" "}
            <em style={{ color: "var(--accent)" }}>systems</em> and{" "}
            <em>intelligence.</em>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.9,
              marginBottom: "1.2rem",
              fontSize: "1rem",
            }}
          >
            {personal.bio}
          </p>
          <p
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.9,
              fontSize: "1rem",
            }}
          >
            Beyond the code, I mentor the next generation of AI/ML engineers as a
            track mentor at DSHubs 2026 Cohort A — because the ecosystem grows
            when we invest in each other.
          </p>

          {/* Social links */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { href: personal.github, label: "GitHub" },
              { href: personal.linkedin, label: "LinkedIn" },
              { href: `mailto:${personal.email}`, label: "Email" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  textDecoration: "none",
                  padding: "6px 14px",
                  border: "1px solid var(--border)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "var(--accent)";
                  el.style.borderColor = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "var(--text-muted)";
                  el.style.borderColor = "var(--border)";
                }}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Education card */}
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              padding: "1.8rem",
            }}
            className="card-hover"
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "1rem",
              }}
            >
              Education
            </p>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.2rem",
                color: "var(--text-primary)",
                marginBottom: "0.3rem",
              }}
            >
              {education.degree}
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
                marginBottom: "0.3rem",
              }}
            >
              {education.school}
            </p>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                marginBottom: "1.2rem",
              }}
            >
              {education.period}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {education.relevant.map((course) => (
                <span
                  key={course}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    padding: "3px 10px",
                    background: "rgba(232,160,32,0.06)",
                    border: "1px solid rgba(232,160,32,0.2)",
                    color: "var(--text-secondary)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Location & status */}
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              padding: "1.5rem 1.8rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {[
              { label: "Location", value: "Nigeria 🇳🇬", mono: false },
              { label: "Status", value: "Open to opportunities", mono: false },
              { label: "Focus", value: "AI/ML × Fullstack Engineering", mono: false },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingBottom: "0.8rem",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.88rem",
                    color: "var(--text-secondary)",
                  }}
                >
                  {item.value}
                </span>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "var(--accent-green)",
                  boxShadow: "0 0 8px var(--accent-green)",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--accent-green)",
                  letterSpacing: "0.08em",
                }}
              >
                Available for work
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
