import { useState, useRef } from "react";
import { Scan, Trash2, ClipboardPaste, Zap, AlertCircle } from "lucide-react";
import { analyzeMessage } from "../utils/claudeApi.js";

const SAMPLE_SCAM = `Dear Candidate,

Congratulations! You have been selected for a Work From Home internship at Amazon India. Salary: ₹45,000/month. No experience required. You just need to pay a registration fee of ₹2,500 via UPI to confirm your slot. Reply ASAP — only 3 seats left! Contact HR: hr.amazon.hiring2024@gmail.com. WhatsApp: +91-9876543210. Do not delay, offer expires TODAY!`;

export default function Scanner({ apiKey, onResult, onApiKeyNeeded }) {
  const [message, setMessage]   = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);
  const [phase, setPhase]       = useState("");
  const [charCount, setCharCount] = useState(0);
  const textRef = useRef(null);

  const phases = [
    "Initializing threat scanner...",
    "Tokenizing message content...",
    "Running NLP pattern recognition...",
    "Querying Claude AI engine...",
    "Extracting company signature...",
    "Verifying company authenticity...",
    "Calculating fraud probability...",
    "Generating trust report...",
  ];

  const runPhases = async () => {
    for (let i = 0; i < phases.length; i++) {
      setPhase(phases[i]);
      await new Promise(r => setTimeout(r, 280));
    }
  };

  const handleScan = async () => {
    if (!message.trim() || message.trim().length < 20) {
      setError("Message too short. Paste the full job/internship message.");
      return;
    }
    if (!apiKey) { onApiKeyNeeded(); return; }

    setError(null);
    setLoading(true);

    runPhases();

    try {
      const result = await analyzeMessage(message, apiKey);
      onResult({ ...result, message, timestamp: Date.now() });
      setPhase("Analysis complete.");
    } catch (err) {
      if (err.message === "API_KEY_MISSING" || err.message === "API_KEY_INVALID") {
        setError("Invalid or missing API key. Click 'SET API KEY' in the header.");
        onApiKeyNeeded();
      } else if (err.message === "RATE_LIMITED") {
        setError("Rate limited. Please wait 30 seconds and try again.");
      } else {
        setError(`Analysis failed: ${err.message}`);
      }
      setPhase("");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setMessage(e.target.value);
    setCharCount(e.target.value.length);
    if (error) setError(null);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setMessage(text);
      setCharCount(text.length);
    } catch { setError("Clipboard access denied. Please paste manually (Ctrl+V)."); }
  };

  const handleSample = () => {
    setMessage(SAMPLE_SCAM);
    setCharCount(SAMPLE_SCAM.length);
    setError(null);
  };

  return (
    <div className="card bracket-box" style={{ padding: 0, overflow: "visible" }}>
      <div className="b-bl" /><div className="b-br" />

      {/* Panel header */}
      <div style={{
        padding: "14px 20px",
        borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "linear-gradient(135deg, rgba(0,255,65,0.04), transparent)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Scan size={16} color="var(--green)" />
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: "0.78rem",
            color: "var(--green)", letterSpacing: "0.12em",
          }}>
            INPUT_SCANNER.exe
          </span>
          <span className="tag tag-green" style={{ fontSize: "0.58rem" }}>READY</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-ghost" onClick={handleSample}
            style={{ fontSize: "0.68rem", padding: "5px 10px", gap: 5 }}>
            <Zap size={10} /> SAMPLE
          </button>
          <button className="btn btn-ghost" onClick={handlePaste}
            style={{ fontSize: "0.68rem", padding: "5px 10px", gap: 5 }}>
            <ClipboardPaste size={10} /> PASTE
          </button>
          <button className="btn btn-ghost" onClick={() => { setMessage(""); setCharCount(0); setError(null); }}
            style={{ fontSize: "0.68rem", padding: "5px 10px" }}>
            <Trash2 size={10} />
          </button>
        </div>
      </div>

      {/* Textarea */}
      <div style={{ padding: "16px 20px 14px" }}>
        <div style={{ position: "relative" }}>
          {/* Line numbers */}
          <div style={{
            position: "absolute", left: 0, top: 0,
            padding: "14px 8px",
            fontFamily: "var(--font-mono)", fontSize: "0.72rem",
            color: "var(--border)", userSelect: "none",
            lineHeight: "1.7",
          }}>
            {message.split("\n").map((_, i) => (
              <div key={i}>{String(i + 1).padStart(2, "0")}</div>
            ))}
          </div>

          <textarea
            ref={textRef}
            value={message}
            onChange={handleChange}
            placeholder={`// Paste the suspicious job or internship message here...\n// Supports: Gmail, WhatsApp, Telegram, LinkedIn messages\n// Minimum 20 characters required`}
            rows={11}
            style={{
              padding: "14px 14px 14px 38px",
              resize: "vertical", lineHeight: 1.7,
              fontSize: "0.83rem", minHeight: 200,
            }}
          />
        </div>

        {/* Footer */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginTop: 10,
        }}>
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--muted)",
          }}>
            {charCount > 0
              ? `${charCount} chars · ${message.split(/\s+/).filter(Boolean).length} words`
              : "Awaiting input..."}
          </span>
          {charCount > 0 && (
            <div style={{ display: "flex", gap: 4 }}>
              {[...Array(Math.min(5, Math.floor(charCount / 50)))].map((_, i) => (
                <div key={i} style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: charCount > 500 ? "var(--green)" : "var(--amber)",
                }} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          margin: "0 20px 14px",
          padding: "10px 14px",
          background: "#ff2d5512",
          border: "1px solid var(--red-dim)",
          borderRadius: 5,
          display: "flex", alignItems: "center", gap: 8,
          animation: "fadein 0.25s ease",
        }}>
          <AlertCircle size={13} color="var(--red)" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--red)" }}>
            {error}
          </span>
        </div>
      )}

      {/* Loading phase */}
      {loading && (
        <div style={{
          margin: "0 20px 14px",
          padding: "10px 14px",
          background: "var(--green-faint)",
          border: "1px solid var(--green-dim)",
          borderRadius: 5,
          animation: "pulse-border 1.5s ease infinite",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 10, height: 10, borderRadius: "50%",
              border: "2px solid var(--green)",
              borderTopColor: "transparent",
              animation: "spin 0.8s linear infinite",
            }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--green)" }}>
              {phase}
            </span>
          </div>
          <ScanProgressBar />
        </div>
      )}

      {/* Scan button */}
      <div style={{ padding: "0 20px 20px" }}>
        <button
          className="btn btn-primary"
          onClick={handleScan}
          disabled={loading || !message.trim()}
          style={{
            width: "100%", justifyContent: "center",
            padding: "13px", fontSize: "0.82rem", letterSpacing: "0.15em",
            position: "relative", overflow: "hidden",
          }}
        >
          {loading ? (
            <>
              <div style={{
                width: 14, height: 14, borderRadius: "50%",
                border: "2px solid var(--bg-primary)",
                borderTopColor: "transparent",
                animation: "spin 0.8s linear infinite",
              }} />
              SCANNING THREAT PATTERNS...
            </>
          ) : (
            <><Scan size={15} /> INITIATE SCAN</>
          )}
          {!loading && (
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)",
              transform: "translateX(-100%)",
              animation: "none",
            }} className="btn-shimmer" />
          )}
        </button>
      </div>
    </div>
  );
}

function ScanProgressBar() {
  return (
    <div style={{ marginTop: 8 }}>
      <div className="score-bar-track">
        <div style={{
          height: "100%",
          background: "linear-gradient(90deg, var(--green), var(--cyan))",
          borderRadius: 4,
          animation: "progress-fill 2.5s ease forwards",
          width: "85%",
        }} />
      </div>
    </div>
  );
}
