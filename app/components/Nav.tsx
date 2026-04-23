"use client";

import { useState, useEffect } from "react";
import { personal } from "@/lib/data";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        background: scrolled
          ? "rgba(10, 10, 11, 0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 0.4s ease",
      }}
    >
      {/* Logo */}
      <a
        href="#"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          color: "var(--accent)",
          textDecoration: "none",
          letterSpacing: "0.05em",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span
          style={{
            width: "28px",
            height: "28px",
            border: "1.5px solid var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.7rem",
            fontWeight: 700,
          }}
        >
          AU
        </span>
        <span style={{ color: "var(--text-secondary)" }}>abdulsalam.dev</span>
      </a>

      {/* Desktop nav */}
      <div
        style={{
          display: "flex",
          gap: "2rem",
          alignItems: "center",
        }}
        className="hidden-mobile"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-secondary)",
              textDecoration: "none",
              transition: "color 0.2s ease",
              padding: "4px 0",
              borderBottom: "1px solid transparent",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.color = "var(--text-primary)";
              (e.target as HTMLElement).style.borderBottomColor = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.color = "var(--text-secondary)";
              (e.target as HTMLElement).style.borderBottomColor = "transparent";
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            padding: "6px 14px",
            border: "1px solid var(--border-bright)",
            color: "var(--text-secondary)",
            textDecoration: "none",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.borderColor = "var(--accent)";
            el.style.color = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.borderColor = "var(--border-bright)";
            el.style.color = "var(--text-secondary)";
          }}
        >
          GitHub
        </a>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "var(--text-primary)",
          display: "none",
          flexDirection: "column",
          gap: "5px",
          padding: "4px",
        }}
        className="show-mobile"
        aria-label="Toggle menu"
      >
        <span
          style={{
            display: "block",
            width: "22px",
            height: "1.5px",
            background: menuOpen ? "var(--accent)" : "var(--text-primary)",
            transition: "all 0.3s ease",
            transform: menuOpen ? "rotate(45deg) translate(4.5px, 4.5px)" : "none",
          }}
        />
        <span
          style={{
            display: "block",
            width: "22px",
            height: "1.5px",
            background: menuOpen ? "var(--accent)" : "var(--text-primary)",
            opacity: menuOpen ? 0 : 1,
            transition: "all 0.3s ease",
          }}
        />
        <span
          style={{
            display: "block",
            width: "22px",
            height: "1.5px",
            background: menuOpen ? "var(--accent)" : "var(--text-primary)",
            transition: "all 0.3s ease",
            transform: menuOpen ? "rotate(-45deg) translate(4.5px, -4.5px)" : "none",
          }}
        />
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "72px",
            left: 0,
            right: 0,
            background: "var(--bg-2)",
            borderBottom: "1px solid var(--border)",
            padding: "1.5rem 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
