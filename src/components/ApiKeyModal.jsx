import { useState } from "react";
import { Key, Eye, EyeOff, X, ExternalLink, CheckCircle } from "lucide-react";

export default function ApiKeyModal({ apiKey, onSave, onClose }) {
  const [val, setVal]         = useState(apiKey || "");
  const [show, setShow]       = useState(false);
  const [saved, setSaved]     = useState(false);

  const handleSave = () => {
    if (!val.trim()) return;
    onSave(val.trim());
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 900);
  };

  const handleClear = () => { setVal(""); onSave(""); };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="card bracket-box"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(500px, 94vw)",
          padding: 28,
          border: "1px solid var(--green-dim)",
          boxShadow: "0 0 40px var(--green-faint), 0 0 80px rgba(0,255,65,0.05)",
          animation: "fadein 0.25s ease",
        }}
      >
        <div className="b-bl" /><div className="b-br" />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Key size={18} color="var(--green)" />
            <span style={{
              fontFamily: "var(--font-display)", fontSize: "0.85rem",
              fontWeight: 700, color: "var(--green)", letterSpacing: "0.1em",
            }}>
              API KEY CONFIGURATION
            </span>
          </div>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: "4px 6px" }}>
            <X size={16} />
          </button>
        </div>

        {/* Instructions */}
        <div style={{
          background: "var(--bg-secondary)", borderRadius: 6,
          padding: "12px 14px", marginBottom: 18,
          border: "1px solid var(--border)",
        }}>
          <div className="terminal-line">
            <span className="prompt">&gt;</span>
            <span style={{ color: "var(--muted)" }}>Get your key from </span>
            <a href="https://console.anthropic.com" target="_blank" rel="noreferrer"
              style={{ color: "var(--cyan)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 3 }}
            >
              console.anthropic.com <ExternalLink size={10} />
            </a>
          </div>
          <div className="terminal-line" style={{ marginTop: 4 }}>
            <span className="prompt">&gt;</span>
            <span style={{ color: "var(--muted)" }}>Key is stored locally in your browser only.</span>
          </div>
          <div className="terminal-line" style={{ marginTop: 4 }}>
            <span className="prompt">&gt;</span>
            <span style={{ color: "var(--muted)" }}>Or set </span>
            <code style={{ color: "var(--amber)", fontSize: "0.78rem" }}>VITE_CLAUDE_API_KEY</code>
            <span style={{ color: "var(--muted)" }}> in your .env file.</span>
          </div>
        </div>

        {/* Input */}
        <div style={{ marginBottom: 20, position: "relative" }}>
          <label style={{
            fontFamily: "var(--font-mono)", fontSize: "0.68rem",
            color: "var(--muted)", letterSpacing: "0.1em",
            display: "block", marginBottom: 8,
          }}>
            ANTHROPIC API KEY
          </label>
          <div style={{ position: "relative" }}>
            <input
              type={show ? "text" : "password"}
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="sk-ant-api03-..."
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              style={{ padding: "11px 44px 11px 14px" }}
            />
            <button
              onClick={() => setShow(!show)}
              style={{
                position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", cursor: "pointer",
                color: "var(--muted)",
              }}
            >
              {show ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={!val.trim()}
            style={{ flex: 1, justifyContent: "center" }}
          >
            {saved ? <><CheckCircle size={14} /> SAVED!</> : <><Key size={14} /> SAVE KEY</>}
          </button>
          {apiKey && (
            <button className="btn btn-danger" onClick={handleClear}>
              CLEAR
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
