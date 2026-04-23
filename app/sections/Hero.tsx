"use client";

import { useEffect, useState } from "react";
import { personal } from "@/lib/data";

const roles = [
  "Fullstack Developer",
  "AI Systems Engineer",
  "Backend Architect",
  "ML Engineer",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIdx];
    let i = typing ? 0 : role.length;
    let timeout: NodeJS.Timeout;

    if (typing) {
      const interval = setInterval(() => {
        i++;
        setDisplayed(role.slice(0, i));
        if (i >= role.length) {
          clearInterval(interval);
          timeout = setTimeout(() => setTyping(false), 2200);
        }
      }, 60);
      return () => { clearInterval(interval); clearTimeout(timeout); };
    } else {
      const interval = setInterval(() => {
        i--;
        setDisplayed(role.slice(0, i));
        if (i <= 0) {
          clearInterval(interval);
          setRoleIdx((prev) => (prev + 1) % roles.length);
          setTyping(true);
        }
      }, 35);
      return () => { clearInterval(interval); };
    }
  }, [roleIdx, typing]);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "100px 2rem 4rem",
        maxWidth: "1200px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(232,160,32,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Terminal prompt line */}
      <div
        className="animate-fade-in-up delay-100"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--accent)",
          letterSpacing: "0.12em",
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ color: "var(--accent-green)" }}>●</span>
        <span>~/abdulsalam</span>
        <span style={{ color: "var(--text-muted)" }}>$</span>
        <span style={{ color: "var(--text-secondary)" }}>whoami</span>
      </div>

      {/* Name */}
      <h1
        className="animate-fade-in-up delay-200"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(3rem, 8vw, 7rem)",
          lineHeight: 1.0,
          letterSpacing: "-0.02em",
          color: "var(--text-primary)",
          marginBottom: "0.4rem",
        }}
      >
        Abdulsalam
        <br />
        <span style={{ color: "var(--accent)", fontStyle: "italic" }}>Umar.</span>
      </h1>

      {/* Typewriter role */}
      <div
        className="animate-fade-in-up delay-400"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
          color: "var(--text-secondary)",
          marginTop: "1rem",
          marginBottom: "2rem",
          display: "flex",
          alignItems: "center",
          gap: "0",
          minHeight: "2rem",
        }}
      >
        <span style={{ color: "var(--text-muted)", marginRight: "8px" }}>→</span>
        <span>{displayed}</span>
        <span
          className="animate-blink"
          style={{
            display: "inline-block",
            width: "2px",
            height: "1.1em",
            background: "var(--accent)",
            marginLeft: "3px",
            verticalAlign: "middle",
          }}
        />
      </div>

      {/* Bio */}
      <p
        className="animate-fade-in-up delay-500"
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "1.05rem",
          color: "var(--text-secondary)",
          maxWidth: "560px",
          lineHeight: 1.8,
          marginBottom: "3rem",
        }}
      >
        {personal.tagline}
      </p>

      {/* CTA row */}
      <div
        className="animate-fade-in-up delay-600"
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <a
          href="#projects"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "12px 28px",
            background: "var(--accent)",
            color: "#0a0a0b",
            textDecoration: "none",
            fontWeight: 700,
            transition: "all 0.2s ease",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--accent-dim)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--accent)";
          }}
        >
          View Projects <span>↓</span>
        </a>
        <a
          href="#contact"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "12px 28px",
            border: "1px solid var(--border-bright)",
            color: "var(--text-secondary)",
            textDecoration: "none",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "var(--accent)";
            el.style.color = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "var(--border-bright)";
            el.style.color = "var(--text-secondary)";
          }}
        >
          Get in Touch →
        </a>
      </div>

      {/* Stats bar */}
      <div
        className="animate-fade-in-up delay-800"
        style={{
          position: "absolute",
          bottom: "3rem",
          left: "2rem",
          display: "flex",
          gap: "3rem",
          flexWrap: "wrap",
        }}
      >
        {[
          { num: "5+", label: "Projects Shipped" },
          { num: "69", label: "Tests Passing" },
          { num: "3", label: "AI Systems Built" },
          { num: "2026", label: "Final Year, ABU" },
        ].map((stat) => (
          <div key={stat.label}>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.8rem",
                color: "var(--accent)",
                lineHeight: 1,
              }}
            >
              {stat.num}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "var(--text-muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: "4px",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        className="animate-fade-in delay-1000"
        style={{
          position: "absolute",
          right: "2rem",
          bottom: "3rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            color: "var(--text-muted)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </div>
        <div
          style={{
            width: "1px",
            height: "60px",
            background: "linear-gradient(to bottom, var(--accent), transparent)",
          }}
        />
      </div>
    </section>
  );
}
