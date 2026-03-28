import { useState, useEffect } from "react";
import { Shield, Key, Activity, Clock, AlertTriangle } from "lucide-react";

export default function Navbar({ onApiKeyClick, apiKeySet, scanCount }) {
  const [time, setTime] = useState(new Date());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    const s = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", s);
    return () => { clearInterval(t); window.removeEventListener("scroll", s); };
  }, []);

  const fmt = (n) => String(n).padStart(2, "0");
  const timeStr = `${fmt(time.getHours())}:${fmt(time.getMinutes())}:${fmt(time.getSeconds())}`;

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(2,8,16,0.97)" : "rgba(2,8,16,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid",
      borderColor: scrolled ? "var(--border)" : "transparent",
      transition: "all 0.3s",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        display: "flex", alignItems: "center",
        padding: "0 24px", height: 60, gap: 16,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "0 0 auto" }}>
          <div style={{ position: "relative" }}>
            <Shield size={26} color="var(--green)" className="animate-flicker" />
            <div style={{
              position: "absolute", inset: -4,
              borderRadius: "50%", border: "1px solid var(--green-dim)",
              animation: "ping 2s ease infinite",
            }} />
          </div>
          <span style={{
            fontFamily: "var(--font-display)", fontSize: "0.9rem",
            fontWeight: 700, color: "var(--green)", letterSpacing: "0.08em",
          }} className="animate-glitch">
            SCAM<span style={{ color: "var(--cyan)" }}>SHIELD</span>
            <span style={{ color: "var(--muted)", fontSize: "0.65rem", marginLeft: 4 }}>AI</span>
          </span>
        </div>

        {/* Center — terminal status */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center", gap: 24 }} className="hide-mobile">
          <StatusPill icon={<Activity size={11} />} label="SYSTEM" value="ONLINE" color="var(--green)" />
          <StatusPill icon={<Clock size={11} />}    label="TIME"   value={timeStr} color="var(--cyan)" mono />
          <StatusPill icon={<AlertTriangle size={11} />} label="SCANS" value={String(scanCount)} color="var(--amber)" />
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "0 0 auto" }}>
          <button
            className="btn btn-outline"
            onClick={onApiKeyClick}
            style={{ fontSize: "0.72rem", padding: "7px 14px", gap: 6 }}
          >
            <Key size={12} />
            {apiKeySet ? "KEY SET ✓" : "SET API KEY"}
          </button>
        </div>
      </div>
    </nav>
  );
}

function StatusPill({ icon, label, value, color, mono }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ color, opacity: 0.7 }}>{icon}</span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--muted)" }}>
        {label}:
      </span>
      <span style={{
        fontFamily: mono ? "var(--font-mono)" : "inherit",
        fontSize: "0.72rem", color,
        ...(label === "TIME" ? { letterSpacing: "0.05em" } : {}),
      }}>
        {value}
      </span>
    </div>
  );
}
