import { Clock, Trash2, ShieldAlert, ShieldCheck, ShieldOff } from "lucide-react";
import { getScoreColor, getVerdictColor, formatTimestamp } from "../utils/claudeApi.js";

export default function HistoryPanel({ history, onSelect, onClear, selectedId }) {
  if (history.length === 0) {
    return (
      <div className="card" style={{ padding: "28px 20px", textAlign: "center" }}>
        <div style={{ marginBottom: 10, opacity: 0.3 }}>
          <Clock size={28} color="var(--muted)" />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--muted)" }}>
          NO SCAN HISTORY
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--border)", marginTop: 4 }}>
          Past scans will appear here
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ overflow: "hidden" }}>
      {/* Header */}
      <div style={{
        padding: "12px 16px", borderBottom: "1px solid var(--border)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "rgba(0,255,65,0.03)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Clock size={13} color="var(--muted)" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)", letterSpacing: "0.1em" }}>
            SCAN HISTORY ({history.length})
          </span>
        </div>
        <button className="btn btn-ghost" onClick={onClear}
          style={{ padding: "3px 8px", fontSize: "0.62rem", gap: 4 }}>
          <Trash2 size={9} /> CLEAR
        </button>
      </div>

      {/* Items */}
      <div style={{ maxHeight: 340, overflowY: "auto" }}>
        {history.map((item) => (
          <HistoryItem
            key={item.timestamp}
            item={item}
            isSelected={selectedId === item.timestamp}
            onClick={() => onSelect(item)}
          />
        ))}
      </div>
    </div>
  );
}

function HistoryItem({ item, isSelected, onClick }) {
  const scoreColor   = getScoreColor(item.fraudScore);
  const verdictColor = getVerdictColor(item.finalVerdict);

  const VIcon = item.finalVerdict === "SAFE"       ? ShieldCheck
              : item.finalVerdict === "SUSPICIOUS"  ? ShieldAlert
              : ShieldOff;

  return (
    <div
      className="history-item"
      onClick={onClick}
      style={{
        background: isSelected ? "var(--green-faint)" : "transparent",
        borderLeft: isSelected ? "2px solid var(--green)" : "2px solid transparent",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <VIcon size={14} color={verdictColor} style={{ flex: "0 0 auto" }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: "0.72rem",
            color: "var(--white)", marginBottom: 2,
            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
          }}>
            {item.companyName || "Unknown"}
          </div>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--muted)",
          }}>
            {formatTimestamp(item.timestamp)}
          </div>
        </div>
        <div style={{ textAlign: "right", flex: "0 0 auto" }}>
          <div style={{
            fontFamily: "var(--font-display)", fontSize: "0.85rem",
            fontWeight: 700, color: scoreColor,
          }}>
            {item.fraudScore}
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--muted)" }}>
            /100
          </div>
        </div>
      </div>

      <div style={{ marginTop: 6, display: "flex", gap: 4 }}>
        <span className={`tag tag-${item.finalVerdict === "SAFE" ? "green" : item.finalVerdict === "SUSPICIOUS" ? "amber" : "red"}`}
          style={{ fontSize: "0.58rem" }}>
          {item.finalVerdict}
        </span>
        {item.riskLevel && (
          <span className="tag tag-muted" style={{ fontSize: "0.58rem" }}>{item.riskLevel} RISK</span>
        )}
      </div>
    </div>
  );
}
