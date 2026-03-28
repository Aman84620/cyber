// ─── claudeApi.js ─────────────────────────────────────────────────────────
// ScamShield AI — Claude API Integration
// Replace VITE_CLAUDE_API_KEY in your .env file
// ─────────────────────────────────────────────────────────────────────────

const CLAUDE_MODEL  = "claude-sonnet-4-20250514";
const API_URL       = "https://api.anthropic.com/v1/messages";

const SYSTEM_PROMPT = `You are ScamShield AI — an elite cybersecurity analyst specializing in detecting fraudulent job and internship offers targeting students in India and globally.

Analyze the provided message and return ONLY a JSON object. No explanation text. No markdown. Raw JSON only.

Return this exact structure:
{
  "fraudScore": <integer 0-100, where 0=safe, 100=definite scam>,
  "riskLevel": <"LOW" | "MEDIUM" | "HIGH" | "CRITICAL">,
  "companyName": <extracted company name string, or "Unknown" if not found>,
  "companyVerdict": <"LEGITIMATE" | "SUSPICIOUS" | "FAKE" | "UNVERIFIABLE">,
  "officialWebsite": <official website URL string if company is known, else null>,
  "redFlags": [<array of specific red flag strings found in the message>],
  "greenFlags": [<array of legitimate signals if any, empty array if none>],
  "scamPatterns": [<array of specific scam tactic names detected, e.g. "Urgency Pressure", "Unrealistic Salary", "No Interview Process", "Advance Fee Request", "Generic Greeting", "Grammar Errors", "Unofficial Email Domain", "Too Good To Be True">],
  "messageType": <"Job Offer" | "Internship Offer" | "Work From Home" | "Part Time Job" | "Freelance Offer" | "Unknown">,
  "language": <detected language of the message>,
  "explanation": <2-3 sentence expert analysis explaining the verdict>,
  "finalVerdict": <"SAFE" | "SUSPICIOUS" | "SCAM">,
  "recommendation": <one clear, actionable sentence telling the user exactly what to do>
}

Scoring guide:
- 0-25: Safe, appears legitimate
- 26-50: Some concerns, verify before proceeding
- 51-75: High risk, likely a scam
- 76-100: Definite scam, do not respond

Analyze: urgency language, salary claims, contact info (personal email vs corporate), grammar quality, company legitimacy, interview process mentioned, advance payment requests, vague job descriptions, work-from-home unrealistic claims.`;

export async function analyzeMessage(message, apiKey) {
  const key = apiKey || import.meta.env.VITE_CLAUDE_API_KEY;
  if (!key || key === "YOUR_API_KEY_HERE") {
    throw new Error("API_KEY_MISSING");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1200,
      system: SYSTEM_PROMPT,
      messages: [{
        role: "user",
        content: `Analyze this job/internship message for scam detection:\n\n"""\n${message}\n"""`
      }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    if (response.status === 401) throw new Error("API_KEY_INVALID");
    if (response.status === 429) throw new Error("RATE_LIMITED");
    throw new Error(err?.error?.message || `HTTP ${response.status}`);
  }

  const data = await response.json();
  const raw = data.content?.[0]?.text || "";
  const cleaned = raw.replace(/```json\s*/gi, "").replace(/```/g, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    throw new Error("PARSE_ERROR");
  }
}

export function getRiskColor(riskLevel) {
  switch (riskLevel) {
    case "CRITICAL": return "var(--red)";
    case "HIGH":     return "#ff6b2b";
    case "MEDIUM":   return "var(--amber)";
    case "LOW":      return "var(--green)";
    default:         return "var(--muted)";
  }
}

export function getVerdictColor(verdict) {
  switch (verdict) {
    case "SCAM":       return "var(--red)";
    case "SUSPICIOUS": return "var(--amber)";
    case "SAFE":       return "var(--green)";
    default:           return "var(--muted)";
  }
}

export function getScoreColor(score) {
  if (score >= 75) return "var(--red)";
  if (score >= 50) return "#ff6b2b";
  if (score >= 25) return "var(--amber)";
  return "var(--green)";
}

export function formatTimestamp(ts) {
  return new Date(ts).toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true,
  });
}
