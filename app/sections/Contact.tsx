"use client";

import { personal } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "6rem 2rem 8rem",
        maxWidth: "1200px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          bottom: "0",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "300px",
          background: "radial-gradient(ellipse, rgba(232,160,32,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "start",
        }}
        className="contact-grid"
      >
        {/* Left */}
        <div>
          <p className="section-label">05 — Contact</p>
          <span className="accent-line" />
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              color: "var(--text-primary)",
              lineHeight: 1.05,
              marginBottom: "1.5rem",
            }}
          >
            Let&rsquo;s build something{" "}
            <em style={{ color: "var(--accent)" }}>worth shipping.</em>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.9,
              fontSize: "1rem",
              maxWidth: "420px",
            }}
          >
            Whether you&rsquo;re looking for a fullstack engineer, an AI systems
            collaborator, or just want to talk shop — I&rsquo;m reachable and
            responsive.
          </p>
        </div>

        {/* Right — contact links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--border)" }}>
          {[
            {
              label: "Email",
              value: personal.email,
              href: `mailto:${personal.email}`,
              desc: "Best for work inquiries",
              color: "var(--accent)",
            },
            {
              label: "GitHub",
              value: "@thatguysenpai",
              href: personal.github,
              desc: "See the code",
              color: "var(--accent-blue)",
            },
            {
              label: "LinkedIn",
              value: "abdulsalam-umar",
              href: personal.linkedin,
              desc: "Professional network",
              color: "var(--accent-green)",
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              style={{
                background: "var(--bg-card)",
                padding: "1.8rem 2rem",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                transition: "background 0.2s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--bg-3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--bg-card)";
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.62rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: item.color,
                    marginBottom: "0.3rem",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    color: "var(--text-primary)",
                    marginBottom: "0.2rem",
                  }}
                >
                  {item.value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {item.desc}
                </div>
              </div>
              <span
                style={{
                  color: item.color,
                  fontSize: "1.2rem",
                  flexShrink: 0,
                }}
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
