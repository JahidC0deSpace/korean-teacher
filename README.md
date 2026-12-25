# 한글 선생님 – Personal Korean Teacher
React + Vite + TypeScript + Tailwind. No backend; progress lives in LocalStorage.
## Run (Windows / VS Code)
Install Node.js LTS, then in the project folder:
    npm install
    npm run dev
Open http://localhost:5173
## Included now
Dashboard (XP, level, streak, accuracy, next lesson), Hangul Academy (29 letters with IPA, English and Bangla guidance, examples, mistakes, audio, slow audio), quiz (recognition and listening), visual syllable builder with batchim, XP with anti-farming, JSON export/import/reset, dark mode.
## Audio
Uses the browser's Korean text-to-speech (ko-KR). Install the Korean language pack in Windows for good voices.
## Roadmap (add as data-driven modules under src/features and src/data)
Compound vowels, batchim and pronunciation rules, vocabulary with SM-2, grammar, numbers, listening and speaking, TOPIK.
## Added in v0.2
Lessons (src/data/lessons.ts): compound vowels, batchim, pronunciation rules, numbers, grammar (particles, tenses, questions/negatives/honorifics). Add a lesson by appending an object to the array.
Vocabulary (src/data/vocab.ts) with SM-2 revision (Again/Hard/Good/Easy), difficult-word tracking, daily revision XP.
## Added in v0.3
Listen & Speak (shadowing with microphone recording, listening quiz, dictation, conversation roleplay), Daily Revision (SM-2 queue mixing vocabulary and learned letters), Badges & weekly stats, TOPIK I practice test. Recording needs microphone permission (works on localhost).
## Added in v0.4
Handwriting Studio, Pronunciation Lab, Dictation, Sentence Construction, Conversation Simulator (8 scenarios, 3 levels), Reading Comprehension, Mistake Notebook, Analytics (study time, retention, weak topics), Bangla guide. Add content in src/data/more.ts. Answers are recorded through logAnswer() in progressStorage.ts, which feeds the notebook and analytics.
## Added in v0.5
Learning Path (honest 16-level status), Study Planner, Verb Conjugator, Immersion Reader (rule-based analysis + saved words), Writing Studio with history and optional AI correction, AI Tutor, and the optional local AI gateway.
### Optional AI gateway (Node 20.6+)
    cd gateway
    copy .env.example .env      (put your IteraCompute key in AI_API_KEY)
    npm install
    npm start
Gateway listens on 127.0.0.1:8787 only. For local AI install Ollama, run `ollama pull qwen2.5:7b`, then choose "Local" in Settings. Korean quality depends on the model. Turn AI off in Settings or just don't start the gateway.
### Tests
    npm test

### Online AI: IteraCompute (Qwen3.8-27B)
1. Create an API key on the IteraCompute API Keys page and allow `qwen/qwen3.8-27b` on it.
2. Put it in `gateway/.env` as `AI_API_KEY=...` (never in the frontend, never in Git). `AI_BASE_URL` already points to https://api.iteracompute.com/v1.
3. Start the gateway, open Settings → AI settings → "Online (IteraCompute)". The model id fills in automatically.
Free allowance: 30M tokens per UTC month, 160K TPM; the free promotion ends Nov 24, 2026 00:00 Pacific. Free capacity can queue and be slow.
