import { useState, useEffect } from "react";
import {
  ShieldAlert, ShieldCheck, ShieldOff, Flag, CheckCircle,
  AlertTriangle, Building2, Globe, Copy, Check,
  TrendingUp, Zap, FileText, ChevronDown, ChevronUp,
} from "lucide-react";
import { getRiskColor, getVerdictColor, getScoreColor, formatTimestamp } from "../utils/claudeApi.js";

export default function TrustReport({ result }) {
  const [copied, setCopied]     = useState(false);
  const [showRaw, setShowRaw]   = useState(false);
  const [scoreAnim, setScoreAnim] = useState(0);

  useEffect(() => {
    setScoreAnim(0);
    const step = result.fraudScore / 60;
    let cur = 0;
    const t = setInterval(() => {
      cur += step;
      if (cur >= result.fraudScore) { setScoreAnim(result.fraudScore); clearInterval(t); }
      else setScoreAnim(Math.floor(cur));
    }, 16);
    return () => clearInterval(t);
  }, [result]);

  const copyReport = () => {
    const text = `
SCAMSHIELD AI TRUST REPORT
===========================
Time       : ${formatTimestamp(result.timestamp)}
Company    : ${result.companyName}
Verdict    : ${result.finalVerdict}
Fraud Score: ${result.fraudScore}/100
Risk Level : ${result.riskLevel}

RED FLAGS:
${result.redFlags.map(f => `• ${f}`).join("\n")}

EXPLANATION:
${result.explanation}

RECOMMENDATION:
${result.recommendation}
    `.trim();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scoreColor  = getScoreColor(result.fraudScore);
  const verdictColor = getVerdictColor(result.finalVerdict);

  return (
    <div style={{ animation: "fadein 0.45s ease" }}>

      {/* ── TOP: VERDICT BANNER ── */}
      <VerdictBanner result={result} verdictColor={verdictColor} />

      {/* ── FRAUD SCORE ── */}
      <div className="card" style={{ marginTop: 14, padding: "20px 24px" }}>
        <div className="section-label" style={{ marginBottom: 16 }}>
          <TrendingUp size={11} /> FRAUD PROBABILITY SCORE
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* Score circle */}
          <div style={{ position: "relative", flex: "0 0 auto" }}>
            <svg width={110} height={110} viewBox="0 0 110 110">
              <circle cx={55} cy={55} r={46} fill="none" stroke="var(--border)" strokeWidth={8} />
              <circle
                cx={55} cy={55} r={46} fill="none"
                stroke={scoreColor} strokeWidth={8}
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 46}`}
                strokeDashoffset={`${2 * Math.PI * 46 * (1 - scoreAnim / 100)}`}
                style={{ transform: "rotate(-90deg)", transformOrigin: "55px 55px", transition: "stroke-dashoffset 0.05s" }}
                filter={`drop-shadow(0 0 6px ${scoreColor})`}
              />
            </svg>
            <div style={{
              position: "absolute", inset: 0, display: "flex",
              flexDirection: "column", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{
                fontFamily: "var(--font-display)", fontSize: "1.7rem",
                fontWeight: 900, color: scoreColor,
                textShadow: `0 0 12px ${scoreColor}`,
              }}>{scoreAnim}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--muted)" }}>/100</span>
            </div>
          </div>

          {/* Score details */}
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--muted)" }}>SAFE</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--muted)" }}>CRITICAL</span>
            </div>
            <div className="score-bar-track" style={{ height: 10 }}>
              <div className="score-bar-fill" style={{
                width: `${result.fraudScore}%`,
                background: `linear-gradient(90deg, var(--green), var(--amber) 50%, var(--red))`,
                boxShadow: `0 0 8px ${scoreColor}`,
              }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, marginBottom: 14 }}>
              {[0, 25, 50, 75, 100].map(v => (
                <span key={v} style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--border)" }}>{v}</span>
              ))}
            </div>

            {/* Risk + Pattern tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              <RiskBadge level={result.riskLevel} />
              <span className={`tag tag-${result.finalVerdict === "SAFE" ? "green" : result.finalVerdict === "SUSPICIOUS" ? "amber" : "red"}`}>
                {result.finalVerdict}
              </span>
              {result.messageType && <span className="tag tag-cyan">{result.messageType}</span>}
              {result.language && result.language !== "English" && (
                <span className="tag tag-purple">{result.language}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── COMPANY INFO ── */}
      <div className="card" style={{ marginTop: 10, padding: "18px 22px" }}>
        <div className="section-label" style={{ marginBottom: 14 }}>
          <Building2 size={11} /> COMPANY INTELLIGENCE
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div>
            <div style={{
              fontFamily: "var(--font-display)", fontSize: "1.05rem",
              fontWeight: 700, color: "var(--white)", marginBottom: 6,
            }}>
              {result.companyName || "Unknown Company"}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <CompanyVerdictTag verdict={result.companyVerdict} />
              {result.officialWebsite && (
                <a href={result.officialWebsite} target="_blank" rel="noreferrer"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 4,
                    fontFamily: "var(--font-mono)", fontSize: "0.7rem",
                    color: "var(--cyan)", textDecoration: "none",
                    background: "#00e5ff10", padding: "3px 10px",
                    borderRadius: 3, border: "1px solid var(--cyan-dim)",
                  }}>
                  <Globe size={10} /> {result.officialWebsite}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── RED FLAGS ── */}
      {result.redFlags?.length > 0 && (
        <div className="card" style={{ marginTop: 10, padding: "18px 22px" }}>
          <div className="section-label" style={{ marginBottom: 14 }}>
            <Flag size={11} /> RED FLAGS DETECTED ({result.redFlags.length})
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {result.redFlags.map((flag, i) => (
              <FlagItem key={i} text={flag} type="red" delay={i * 60} />
            ))}
          </div>
        </div>
      )}

      {/* ── SCAM PATTERNS ── */}
      {result.scamPatterns?.length > 0 && (
        <div className="card" style={{ marginTop: 10, padding: "18px 22px" }}>
          <div className="section-label" style={{ marginBottom: 12 }}>
            <Zap size={11} /> SCAM TACTICS IDENTIFIED
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {result.scamPatterns.map((p, i) => (
              <span key={i} className="tag tag-red" style={{ fontSize: "0.72rem" }}>⚡ {p}</span>
            ))}
          </div>
        </div>
      )}

      {/* ── GREEN FLAGS ── */}
      {result.greenFlags?.length > 0 && (
        <div className="card" style={{ marginTop: 10, padding: "18px 22px" }}>
          <div className="section-label" style={{ marginBottom: 14 }}>
            <CheckCircle size={11} /> LEGITIMATE SIGNALS ({result.greenFlags.length})
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {result.greenFlags.map((flag, i) => (
              <FlagItem key={i} text={flag} type="green" delay={i * 60} />
            ))}
          </div>
        </div>
      )}

      {/* ── EXPLANATION ── */}
      <div className="card" style={{ marginTop: 10, padding: "18px 22px" }}>
        <div className="section-label" style={{ marginBottom: 12 }}>
          <FileText size={11} /> ANALYST EXPLANATION
        </div>
        <p style={{
          fontFamily: "var(--font-body)", fontSize: "0.88rem",
          color: "var(--white)", lineHeight: 1.7, opacity: 0.9,
        }}>
          {result.explanation}
        </p>
        <div style={{
          marginTop: 14, padding: "12px 16px",
          background: `${verdictColor}15`,
          border: `1px solid ${verdictColor}50`,
          borderRadius: 5,
        }}>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: "0.68rem",
            color: "var(--muted)", marginBottom: 5, letterSpacing: "0.1em",
          }}>
            RECOMMENDATION
          </div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", color: verdictColor, fontWeight: 500 }}>
            → {result.recommendation}
          </div>
        </div>
      </div>

      {/* ── RAW JSON / COPY ── */}
      <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
        <button className="btn btn-ghost" onClick={() => setShowRaw(!showRaw)}
          style={{ gap: 6, fontSize: "0.72rem" }}>
          {showRaw ? <ChevronUp size={12} /> : <ChevronDown size={12} />} RAW JSON
        </button>
        <button className="btn btn-outline" onClick={copyReport}
          style={{ gap: 6, fontSize: "0.72rem" }}>
          {copied ? <><Check size={12} /> COPIED!</> : <><Copy size={12} /> COPY REPORT</>}
        </button>
      </div>

      {showRaw && (
        <div className="card" style={{ marginTop: 8, padding: 14 }}>
          <pre style={{
            fontFamily: "var(--font-mono)", fontSize: "0.72rem",
            color: "var(--green)", lineHeight: 1.6,
            whiteSpace: "pre-wrap", wordBreak: "break-all",
          }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────

function VerdictBanner({ result, verdictColor }) {
  const icons = {
    SCAM:       <ShieldOff  size={28} color="var(--red)"   />,
    SUSPICIOUS: <ShieldAlert size={28} color="var(--amber)" />,
    SAFE:       <ShieldCheck size={28} color="var(--green)" />,
  };
  const msgs = {
    SCAM:       "HIGH RISK — LIKELY SCAM DETECTED",
    SUSPICIOUS: "SUSPICIOUS — PROCEED WITH CAUTION",
    SAFE:       "LOW RISK — APPEARS LEGITIMATE",
  };
  return (
    <div style={{
      padding: "20px 24px",
      background: `${verdictColor}12`,
      border: `1px solid ${verdictColor}50`,
      borderRadius: 8,
      display: "flex", alignItems: "center", gap: 16,
      boxShadow: `0 0 20px ${verdictColor}20`,
      animation: "fadein 0.4s ease",
    }}>
      <div style={{ filter: `drop-shadow(0 0 8px ${verdictColor})` }}>
        {icons[result.finalVerdict]}
      </div>
      <div>
        <div style={{
          fontFamily: "var(--font-display)", fontSize: "0.9rem",
          fontWeight: 700, color: verdictColor, letterSpacing: "0.08em",
          textShadow: `0 0 12px ${verdictColor}`,
        }}>
          {msgs[result.finalVerdict]}
        </div>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: "0.68rem",
          color: "var(--muted)", marginTop: 4,
        }}>
          Analyzed at {formatTimestamp(result.timestamp)} · ScamShield AI v1.0
        </div>
      </div>
    </div>
  );
}

function FlagItem({ text, type, delay }) {
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 10,
      padding: "8px 12px",
      background: type === "red" ? "#ff2d5508" : "#00ff4108",
      borderRadius: 4,
      border: `1px solid ${type === "red" ? "var(--red-dim)" : "var(--green-dim)"}`,
      animation: `fadein 0.3s ease ${delay}ms both`,
    }}>
      <div style={{
        width: 6, height: 6, borderRadius: "50%", flex: "0 0 auto", marginTop: 5,
        background: type === "red" ? "var(--red)" : "var(--green)",
        boxShadow: `0 0 6px ${type === "red" ? "var(--red)" : "var(--green)"}`,
      }} />
      <span style={{ fontFamily: "var(--font-body)", fontSize: "0.84rem", color: "var(--white)", lineHeight: 1.5 }}>
        {text}
      </span>
    </div>
  );
}

function RiskBadge({ level }) {
  const map = {
    CRITICAL: "tag-red",
    HIGH: "tag-red",
    MEDIUM: "tag-amber",
    LOW: "tag-green",
  };
  return <span className={`tag ${map[level] || "tag-muted"}`}>⚠ {level} RISK</span>;
}

function CompanyVerdictTag({ verdict }) {
  const map = {
    LEGITIMATE:    { cls: "tag-green",  icon: "✓" },
    SUSPICIOUS:    { cls: "tag-amber",  icon: "?" },
    FAKE:          { cls: "tag-red",    icon: "✗" },
    UNVERIFIABLE:  { cls: "tag-muted",  icon: "~" },
  };
  const t = map[verdict] || map.UNVERIFIABLE;
  return <span className={`tag ${t.cls}`}>{t.icon} {verdict}</span>;
}
