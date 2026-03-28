import { useState, useEffect } from "react";
import { Shield, ChevronDown } from "lucide-react";

const TYPED_PHRASES = [
  "Detecting fake job offers...",
  "Verifying company authenticity...",
  "Analyzing scam patterns...",
  "Protecting students from fraud...",
  "Scanning threat signatures...",
];

export default function HeroSection({ onScrollToScanner }) {
  const [phraseIdx, setPhraseIdx]   = useState(0);
  const [displayed, setDisplayed]   = useState("");
  const [deleting, setDeleting]     = useState(false);

  useEffect(() => {
    const target = TYPED_PHRASES[phraseIdx];
    let timeout;

    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setPhraseIdx((phraseIdx + 1) % TYPED_PHRASES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIdx]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center",
      padding: "0 24px",
      position: "relative",
    }}>
      {/* Radar circle */}
      <div style={{
        position: "absolute", width: 420, height: 420,
        borderRadius: "50%",
        border: "1px solid rgba(0,255,65,0.06)",
        top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        pointerEvents: "none",
      }}>
        <div style={{
          position: "absolute", inset: 30, borderRadius: "50%",
          border: "1px solid rgba(0,255,65,0.05)",
        }}>
          <div style={{
            position: "absolute", inset: 30, borderRadius: "50%",
            border: "1px solid rgba(0,255,65,0.04)",
          }} />
        </div>
        {/* Radar sweep */}
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          background: "conic-gradient(from 0deg, transparent 300deg, rgba(0,255,65,0.15) 360deg)",
          animation: "radar-spin 3s linear infinite",
        }} />
      </div>

      {/* Shield icon */}
      <div style={{ position: "relative", marginBottom: 28 }}>
        <Shield size={62} color="var(--green)"
          style={{ filter: "drop-shadow(0 0 16px var(--green))", animation: "flicker 4s ease infinite" }} />
        <div style={{
          position: "absolute", inset: -12,
          borderRadius: "50%", border: "1px solid var(--green-dim)",
          animation: "ping 2.5s ease-in-out infinite",
        }} />
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: "var(--font-display)", fontWeight: 900,
        fontSize: "clamp(2rem, 6vw, 3.8rem)",
        lineHeight: 1.1, marginBottom: 12,
        letterSpacing: "0.04em",
      }}>
        <span style={{ color: "var(--green)", textShadow: "0 0 30px var(--green)" }}>SCAM</span>
        <span style={{ color: "var(--white)" }}>SHIELD</span>
        <span style={{
          color: "var(--cyan)", fontSize: "0.45em", verticalAlign: "super",
          marginLeft: 6,
        }}>AI</span>
      </h1>

      {/* Tagline */}
      <p style={{
        fontFamily: "var(--font-mono)", fontSize: "clamp(0.75rem, 1.5vw, 0.9rem)",
        color: "var(--muted)", marginBottom: 24, letterSpacing: "0.05em",
      }}>
        AI-Powered Job Scam Detection & Threat Analysis System
      </p>

      {/* Typewriter */}
      <div style={{
        fontFamily: "var(--font-mono)", fontSize: "clamp(0.78rem, 1.5vw, 0.95rem)",
        color: "var(--green)", marginBottom: 40, minHeight: 28,
        display: "flex", alignItems: "center", gap: 2,
      }}>
        <span style={{ marginRight: 4, color: "var(--muted)" }}>&gt;</span>
        {displayed}
        <span className="animate-blink" style={{ color: "var(--green)", marginLeft: 1 }}>▋</span>
      </div>

      {/* Pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 44 }}>
        {["Gmail", "WhatsApp", "Telegram", "LinkedIn", "SMS"].map(p => (
          <span key={p} className="tag tag-cyan" style={{ fontSize: "0.72rem" }}>{p}</span>
        ))}
      </div>

      {/* CTA */}
      <button
        className="btn btn-primary"
        onClick={onScrollToScanner}
        style={{
          padding: "14px 38px", fontSize: "0.85rem",
          letterSpacing: "0.15em", marginBottom: 14,
          boxShadow: "0 0 30px rgba(0,255,65,0.3)",
        }}
      >
        <Shield size={16} /> START SCANNING
      </button>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--muted)" }}>
        Powered by Claude AI · Free to use
      </span>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 30,
        animation: "blink 2s step-end infinite",
        color: "var(--muted)",
      }}>
        <ChevronDown size={20} />
      </div>
    </div>
  );
}
