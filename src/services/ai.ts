export interface AISettings {
  mode: "none" | "local" | "online";
  model: string;
  allowHistory: boolean;
  allowWriting: boolean;
  v?: number;
}
const K = "korean-ai-settings";
const GW = "http://127.0.0.1:8787";
export const DEFAULT_MODEL = { local: "qwen2.5:7b", online: "gpt-4o-mini" };
const BASE: AISettings = {
  mode: "none",
  model: "qwen2.5:7b",
  allowHistory: false,
  allowWriting: false,
  v: 2,
};
export const getAI = (): AISettings => {
  try {
    const stored = JSON.parse(localStorage.getItem(K) || "{}");
    const s: AISettings = { ...BASE, ...stored };
    // One-time migration: older saves may hold a model id that doesn't match the provider
    if (stored.v !== 2) {
      s.v = 2;
      if (s.mode === "online") s.model = DEFAULT_MODEL.online;
      if (s.mode === "local") s.model = DEFAULT_MODEL.local;
      localStorage.setItem(K, JSON.stringify(s));
    }
    return s;
  } catch {
    return BASE;
  }
};
export const setAI = (s: AISettings) =>
  localStorage.setItem(K, JSON.stringify({ ...s, v: 2 }));
export const health = async () => {
  try {
    return await (await fetch(GW + "/api/health")).json();
  } catch {
    return null;
  }
};
/** Sends text to the local gateway ONLY when the learner clicks an AI action. */
export async function chat(
  messages: { role: string; content: string }[],
): Promise<string> {
  const s = getAI();
  if (s.mode === "none")
    throw new Error(
      "AI is turned off in Settings. The built-in lessons still work.",
    );
  let r: Response;
  try {
    r = await fetch(GW + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider: s.mode, model: s.model, messages }),
    });
  } catch {
    throw new Error(
      "Cannot reach the local AI gateway. Start it: cd gateway && npm install && npm start",
    );
  }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "AI request failed");
  return j.reply;
}
export const TUTOR =
  "You are a patient Korean tutor for a beginner who speaks English and Bangla. Explain simply, give Hangul examples with meanings, distinguish formal and casual speech, ask the learner to try recalling before revealing answers, and say clearly when you are unsure. Never invent grammar rules.";
