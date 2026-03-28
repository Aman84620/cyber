# 🛡️ ScamShield AI

> AI-Powered Job & Internship Scam Detection System — Cybersecurity Theme

Built with **React + Vite + Claude API (Anthropic)**

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set your API Key (2 ways)

**Option A — .env file (recommended for development):**
```bash
cp .env.example .env
# Edit .env and add your key:
# VITE_CLAUDE_API_KEY=sk-ant-api03-...
```

**Option B — In-app (easier):**
- Open the app → Click **"SET API KEY"** in the top navbar
- Paste your key → It's saved locally in your browser

Get your API key from: [console.anthropic.com](https://console.anthropic.com)

### 3. Run the app
```bash
npm run dev
```
Open: [http://localhost:5173](http://localhost:5173)

### 4. Build for production
```bash
npm run build
npm run preview
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔍 **AI Scam Scanner** | Paste any message → Claude analyzes it instantly |
| 📊 **Fraud Score** | 0–100 animated meter with color-coded risk levels |
| 🏢 **Company Verify** | Extracts company name + checks legitimacy |
| 🚩 **Red Flag Detection** | Lists specific scam indicators found |
| ⚡ **Scam Pattern ID** | Names the exact tactics used (urgency, fee, etc.) |
| 📋 **Trust Report** | Full report — copy or view raw JSON |
| 🕰️ **Scan History** | Last 50 scans saved locally in browser |
| 📈 **Live Stats** | Dashboard with total/scam/safe/suspicious counts |
| 🔐 **Local API Key** | Key stored in localStorage, never sent to any server |
| 💻 **Cybersecurity UI** | Matrix rain, glitch effects, CRT scanlines, neon glow |

---

## 🗂️ Project Structure

```
scamshield-ai/
├── src/
│   ├── App.jsx                 # Root component — layout + state
│   ├── main.jsx                # React entry point
│   ├── index.css               # Global styles + CSS variables
│   ├── components/
│   │   ├── MatrixRain.jsx      # Canvas matrix rain background
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── HeroSection.jsx     # Landing hero with typewriter
│   │   ├── Scanner.jsx         # Message input + scan button
│   │   ├── TrustReport.jsx     # Full results report display
│   │   ├── HistoryPanel.jsx    # Past scan history sidebar
│   │   ├── StatsBar.jsx        # Stats dashboard cards
│   │   └── ApiKeyModal.jsx     # API key setup modal
│   ├── utils/
│   │   └── claudeApi.js        # Claude API call + helpers
│   └── hooks/
│       └── useLocalStorage.js  # Persistent state hook
├── .env.example                # Environment variable template
├── vite.config.js
└── package.json
```

---

## 🔧 Customization

### Change the AI model
In `src/utils/claudeApi.js`:
```js
const CLAUDE_MODEL = "claude-opus-4-20250514"; // More powerful
const CLAUDE_MODEL = "claude-haiku-4-5-20251001"; // Faster, cheaper
```

### Modify the system prompt
Edit `SYSTEM_PROMPT` in `src/utils/claudeApi.js` to customize what the AI analyzes.

### Add more scam patterns
The `scamPatterns` array in the JSON response can be extended via the system prompt.

### Change theme colors
All colors are CSS variables in `src/index.css` under `:root { }`.

---

## 📚 References

- [Anthropic Claude API Docs](https://docs.anthropic.com)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- EMSCAD Dataset — Employment Scam Aegean Dataset
- NCRB Crime in India Report 2023

---

## 🎯 Built For

Hackathon / College project demonstrating AI + Cybersecurity concepts to protect students from job scams.

---

**ScamShield AI** · Made with ❤️ for India's Students
