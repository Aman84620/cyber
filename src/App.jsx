import { useState, useRef } from "react";
import MatrixRain      from "./components/MatrixRain.jsx";
import Navbar          from "./components/Navbar.jsx";
import HeroSection     from "./components/HeroSection.jsx";
import Scanner         from "./components/Scanner.jsx";
import TrustReport     from "./components/TrustReport.jsx";
import HistoryPanel    from "./components/HistoryPanel.jsx";
import StatsBar        from "./components/StatsBar.jsx";
import ApiKeyModal     from "./components/ApiKeyModal.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { Info, Github, BookOpen, ExternalLink } from "lucide-react";

export default function App() {
  const [apiKey, setApiKey]         = useLocalStorage("scamshield_api_key", "");
  const [history, setHistory]       = useLocalStorage("scamshield_history", []);
  const [result, setResult]         = useState(null);
  const [showModal, setShowModal]   = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const scannerRef                  = useRef(null);

  const handleResult = (data) => {
    setResult(data);
    setSelectedId(data.timestamp);
    setHistory(prev => [data, ...prev].slice(0, 50));
    setTimeout(() => {
      document.getElementById("report-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  };

  const handleHistorySelect = (item) => {
    setResult(item);
    setSelectedId(item.timestamp);
    document.getElementById("report-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToScanner = () => {
    scannerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Matrix rain background */}
      <MatrixRain />

      {/* CRT scanlines overlay */}
      <div className="scanlines" />

      {/* Navbar */}
      <Navbar
        onApiKeyClick={() => setShowModal(true)}
        apiKeySet={!!apiKey}
        scanCount={history.length}
      />

      {/* API Key Modal */}
      {showModal && (
        <ApiKeyModal
          apiKey={apiKey}
          onSave={setApiKey}
          onClose={() => setShowModal(false)}
        />
      )}

      <div className="app-wrapper">
        {/* ── HERO ── */}
        <HeroSection onScrollToScanner={scrollToScanner} />

        {/* ── MAIN SCANNER SECTION ── */}
        <section
          ref={scannerRef}
          style={{
            maxWidth: 1200, margin: "0 auto",
            padding: "0 20px 60px",
          }}
        >
          {/* Section header */}
          <div style={{ marginBottom: 24, textAlign: "center" }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 8 }}>
              <span style={{ flex: "unset" }}>// THREAT ANALYSIS TERMINAL</span>
            </div>
            <p style={{
              fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--muted)",
            }}>
              Paste any suspicious job or internship message below for instant AI analysis
            </p>
          </div>

          {/* Stats bar — only if there's history */}
          {history.length > 0 && <StatsBar history={history} />}

          {/* Main 2-column grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr minmax(260px, 300px)",
            gap: 16,
            alignItems: "flex-start",
          }}
          className="main-grid"
          >
            {/* Left column: Scanner + Report */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Scanner
                apiKey={apiKey}
                onResult={handleResult}
                onApiKeyNeeded={() => setShowModal(true)}
              />

              {/* Report area */}
              <div id="report-section">
                {result ? (
                  <TrustReport result={result} />
                ) : (
                  <EmptyState />
                )}
              </div>
            </div>

            {/* Right column: History */}
            <div style={{ position: "sticky", top: 76, display: "flex", flexDirection: "column", gap: 14 }}>
              <HistoryPanel
                history={history}
                onSelect={handleHistorySelect}
                onClear={() => { setHistory([]); setResult(null); }}
                selectedId={selectedId}
              />
              <InfoCard />
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <Footer />
      </div>

      {/* Responsive grid style */}
      <style>{`
        @media (max-width: 768px) {
          .main-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}

function EmptyState() {
  return (
    <div className="card" style={{
      padding: "40px 24px", textAlign: "center",
      border: "1px dashed var(--border)",
      background: "transparent",
    }}>
      <div style={{
        fontFamily: "var(--font-mono)", fontSize: "0.72rem",
        color: "var(--border)", marginBottom: 12,
      }}>
        // AWAITING_INPUT
      </div>
      <div style={{
        fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--muted)",
        lineHeight: 2,
      }}>
        <div><span style={{ color: "var(--green)" }}>01</span> Paste suspicious message above</div>
        <div><span style={{ color: "var(--green)" }}>02</span> Click INITIATE SCAN</div>
        <div><span style={{ color: "var(--green)" }}>03</span> Review AI trust report here</div>
      </div>
    </div>
  );
}

function InfoCard() {
  return (
    <div className="card" style={{ padding: "16px 18px" }}>
      <div className="section-label" style={{ marginBottom: 12 }}>
        <Info size={10} /> ABOUT
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)", lineHeight: 1.9 }}>
        <div>Model: <span style={{ color: "var(--cyan)" }}>Claude Sonnet</span></div>
        <div>Engine: <span style={{ color: "var(--cyan)" }}>Anthropic API</span></div>
        <div>Version: <span style={{ color: "var(--green)" }}>1.0.0</span></div>
        <div>Built for: <span style={{ color: "var(--amber)" }}>Students 🎓</span></div>
      </div>
      <div className="divider" style={{ margin: "12px 0" }} />
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--border)", lineHeight: 1.8 }}>
        <div>• Data stays in your browser</div>
        <div>• No server-side storage</div>
        <div>• Open source project</div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "24px 24px",
      background: "var(--bg-secondary)",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 16,
      }}>
        <div style={{
          fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)",
        }}>
          <span style={{ color: "var(--green)" }}>ScamShield AI</span> · Built for India's Students ·
          Powered by <span style={{ color: "var(--cyan)" }}>Anthropic Claude</span>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <a href="https://console.anthropic.com" target="_blank" rel="noreferrer"
            style={{
              fontFamily: "var(--font-mono)", fontSize: "0.68rem",
              color: "var(--muted)", textDecoration: "none",
              display: "flex", alignItems: "center", gap: 4,
            }}>
            <ExternalLink size={10} /> Anthropic Console
          </a>
          <a href="https://docs.anthropic.com" target="_blank" rel="noreferrer"
            style={{
              fontFamily: "var(--font-mono)", fontSize: "0.68rem",
              color: "var(--muted)", textDecoration: "none",
              display: "flex", alignItems: "center", gap: 4,
            }}>
            <BookOpen size={10} /> API Docs
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer"
            style={{
              fontFamily: "var(--font-mono)", fontSize: "0.68rem",
              color: "var(--muted)", textDecoration: "none",
              display: "flex", alignItems: "center", gap: 4,
            }}>
            <Github size={10} /> GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
