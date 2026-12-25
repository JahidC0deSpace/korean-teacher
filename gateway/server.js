import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getLlama, LlamaChatSession } from "node-llama-cpp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const {
  PORT = 8787,
  ALLOWED_ORIGIN = "http://localhost:5173",
  AI_API_KEY,
  AI_BASE_URL = "https://openai.com",
  LOCAL_MODEL_PATH = path.join(
    __dirname,
    "models",
    "EXAONE-3.5-7.8B-Instruct-Q4_K_M.gguf",
  ),
  LOCAL_CONTEXT_SIZE = "8192",
} = process.env;

const isOpenAI = AI_BASE_URL.includes("://openai.com");
const DEFAULT_SYSTEM =
  "You are a strict, accurate Korean language tutor for English speakers. Follow these exact rules:\n" +
  "1. Speech Levels: Never confuse casual/banmal (반말, ends in -어/-아, no 요) with polite/haeyoche (해요체, ends in -요) or formal/hasipsioche (하십시오체, ends in -습니다).\n" +
  "2. Honorifics: Never use subject-honorific verbs (like 드시다, 주무시다, 계시다) when the subject is 'I' (저/나). Use 먹었습니다 for formal 'I ate'.\n" +
  "3. Romanization: Use only standard Revised Romanization of Korean (e.g., 어제 = eoje, 맛있는 = masinneun). Do NOT invent English 'sounds like' phonetic spellings.\n" +
  "4. Formatting: Always close all markdown bolding (**) and code blocks properly.";

/* ---------- Local model (node-llama-cpp) ---------- */

const modelFileExists = () => fs.existsSync(LOCAL_MODEL_PATH);

let localPromise = null; // loaded lazily on first local request

function loadLocal() {
  if (!localPromise) {
    localPromise = (async () => {
      console.log("[gateway] loading local model:", LOCAL_MODEL_PATH);
      const llama = await getLlama();
      const model = await llama.loadModel({ modelPath: LOCAL_MODEL_PATH });
      const context = await model.createContext({
        contextSize: Number(LOCAL_CONTEXT_SIZE),
        sequences: 1,
      });
      console.log("[gateway] local model ready");
      return { context };
    })().catch((e) => {
      localPromise = null; // allow retry after a failure
      throw e;
    });
  }
  return localPromise;
}

// One sequence = one request at a time. Queue requests so they never collide.
let queue = Promise.resolve();
function enqueue(fn) {
  const run = queue.then(fn, fn);
  queue = run.catch(() => {});
  return run;
}

async function askLocal(messages) {
  const last = messages[messages.length - 1];
  if (last.role !== "user")
    throw new Error("The last message must be from the user");

  const clientSystem = messages
    .filter((m) => m.role === "system")
    .map((m) => m.content)
    .join("\n\n");

  const systemText = clientSystem
    ? `${DEFAULT_SYSTEM}\n\n${clientSystem}`
    : DEFAULT_SYSTEM;

  const history = [{ type: "system", text: systemText }];
  for (const m of messages.slice(0, -1)) {
    if (m.role === "user") history.push({ type: "user", text: m.content });
    else if (m.role === "assistant")
      history.push({ type: "model", response: [m.content] });
  }

  const { context } = await loadLocal();
  const sequence = context.getSequence();
  const session = new LlamaChatSession({ contextSequence: sequence });
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 180000);
  try {
    session.setChatHistory(history);
    return await session.prompt(last.content, {
      maxTokens: 1500,
      temperature: 0.2,
      topP: 0.85,
      repeatPenalty: {
        penalty: 1.1,
        frequencyPenalty: 0.1,
      },
      signal: ac.signal,
      stopOnAbortSignal: true,
    });
  } finally {
    clearTimeout(timer);
    session.dispose({ disposeSequence: false });
    sequence.dispose(); // free the only sequence for the next request
  }
}

/* ---------- Express app ---------- */

const app = express();
app.use(cors({ origin: ALLOWED_ORIGIN.split(",") }));
app.use(express.json({ limit: "200kb" }));

const hits = new Map();
app.use((q, s, n) => {
  const t = Date.now(),
    a = (hits.get(q.ip) || []).filter((x) => t - x < 60000);
  a.push(t);
  hits.set(q.ip, a);
  a.length > 30 ? s.status(429).json({ error: "Too many requests" }) : n();
});

app.get("/api/health", (_, s) => {
  const local = modelFileExists();
  // `ollama` is kept so an existing frontend that reads it keeps working
  s.json({ local, ollama: local, onlineKeyConfigured: !!AI_API_KEY });
});

app.post("/api/chat", async (q, s) => {
  const { provider, model = "local", messages } = q.body || {};
  if (
    !["local", "online"].includes(provider) ||
    (provider === "online" &&
      (typeof model !== "string" || !model || model.length > 100)) ||
    !Array.isArray(messages) ||
    !messages.length ||
    messages.length > 60 ||
    messages.some(
      (m) =>
        !["system", "user", "assistant"].includes(m?.role) ||
        typeof m.content !== "string" ||
        m.content.length > 30000,
    )
  ) {
    console.warn(
      "[gateway] 400 Invalid request:",
      JSON.stringify(q.body).slice(0, 300),
    );
    return s.status(400).json({ error: "Invalid request" });
  }

  try {
    if (provider === "local") {
      if (!modelFileExists())
        return s.status(400).json({
          error:
            "Model file not found at " +
            LOCAL_MODEL_PATH +
            ". Put EXAONE-3.5-7.8B-Instruct-Q4_K_M.gguf in gateway/models/.",
        });
      const reply = await enqueue(() => askLocal(messages));
      if (!reply || !reply.trim())
        return s
          .status(502)
          .json({ error: "The model returned an empty reply. Try again." });
      return s.json({ reply });
    }

    if (!AI_API_KEY)
      return s
        .status(400)
        .json({ error: "AI_API_KEY is not set in gateway/.env" });

    // OpenAI's newer models (GPT-5, o-series) require max_completion_tokens instead of max_tokens
    const body = {
      model,
      messages,
      [isOpenAI ? "max_completion_tokens" : "max_tokens"]: 1500,
    };
    if (model.startsWith("qwen/"))
      body.chat_template_kwargs = { enable_thinking: false };

    const r = await fetch(AI_BASE_URL + "/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + AI_API_KEY,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(180000),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error(
        "[gateway] provider status",
        r.status,
        JSON.stringify(j).slice(0, 300),
      );
      return s.status(r.status === 429 ? 429 : 502).json({
        error:
          (r.status === 401
            ? "The API key was rejected (401). Check AI_API_KEY in gateway/.env, then restart the gateway. "
            : "") +
          (r.status === 404
            ? "Unknown model or endpoint (404). Check the model id. "
            : "") +
          (r.status === 429
            ? "Rate limit or queue full, wait a moment and retry. "
            : r.status === 403
              ? "This API key is not allowed to use " + model + ". "
              : "") +
          (j.error?.message || "Provider error " + r.status),
      });
    }
    const reply = j.choices?.[0]?.message?.content;
    if (!reply || !reply.trim())
      return s
        .status(502)
        .json({ error: "The model returned an empty reply. Try again." });
    s.json({ reply });
  } catch (e) {
    console.error("[gateway] error", e);
    s.status(502).json({
      error:
        (provider === "local"
          ? "Local model error: "
          : "Provider unreachable: ") + e.message,
    });
  }
});

console.log("AI key loaded:", !!AI_API_KEY, "| base URL:", AI_BASE_URL);
console.log("Local model:", LOCAL_MODEL_PATH, "| found:", modelFileExists());
app.listen(PORT, "127.0.0.1", () =>
  console.log(
    "Korean AI gateway: http://127.0.0.1:" + PORT + " (localhost only)",
  ),
);
