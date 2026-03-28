import { ShieldOff, ShieldAlert, ShieldCheck, TrendingUp } from "lucide-react";

export default function StatsBar({ history }) {
  const total     = history.length;
  const scams     = history.filter(h => h.finalVerdict === "SCAM").length;
  const suspicious = history.filter(h => h.finalVerdict === "SUSPICIOUS").length;
  const safe      = history.filter(h => h.finalVerdict === "SAFE").length;
  const avgScore  = total ? Math.round(history.reduce((a, h) => a + h.fraudScore, 0) / total) : 0;

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 10, marginBottom: 20,
    }}>
      <StatCard icon={<TrendingUp size={16} color="var(--cyan)" />}
        label="TOTAL SCANS" value={total} color="var(--cyan)" />
      <StatCard icon={<ShieldOff size={16} color="var(--red)" />}
        label="SCAMS" value={scams} color="var(--red)" />
      <StatCard icon={<ShieldAlert size={16} color="var(--amber)" />}
        label="SUSPICIOUS" value={suspicious} color="var(--amber)" />
      <StatCard icon={<ShieldCheck size={16} color="var(--green)" />}
        label="SAFE" value={safe} color="var(--green)" />
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="card" style={{
      padding: "14px 16px",
      display: "flex", flexDirection: "column", gap: 6,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {icon}
        <span style={{
          fontFamily: "var(--font-display)", fontSize: "1.4rem",
          fontWeight: 900, color,
          textShadow: `0 0 12px ${color}`,
        }}>{value}</span>
      </div>
      <div style={{
        fontFamily: "var(--font-mono)", fontSize: "0.6rem",
        color: "var(--muted)", letterSpacing: "0.1em",
      }}>
        {label}
      </div>
    </div>
  );
}
