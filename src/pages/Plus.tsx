import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Volume2 } from "lucide-react";
import { analyze, conjugate, verbs, lex } from "../services/korean";
import {
  DEFAULT_MODEL,
  chat,
  getAI,
  health,
  setAI,
  TUTOR,
  AISettings as AIS,
} from "../services/ai";
import {
  addWriting,
  dayStr,
  level,
  saveWord,
  setFix,
  setPlan,
  unsaveWord,
  useProgress,
} from "../services/progressStorage";
import { speak } from "../services/speech";
import { texts } from "../data/more";
import { lessons } from "../data/lessons";
import { groups, letters } from "../data/hangul";
const Page = ({ t, children }: any) => (
  <div className="space-y-4">
    <h1 className="text-3xl font-black">{t}</h1>
    {children}
  </div>
);
const Opt = ({ on, ...r }: any) => (
  <button
    {...r}
    className={`btn2 ${on ? "!bg-emerald-100 dark:!bg-emerald-900" : ""}`}
  />
);
const LV: [number, string, string, string, string][] = [
  [
    0,
    "Korean Orientation",
    "ready",
    "/lessons/hangul-sounds",
    "Hangul intro, mouth positions, plain / aspirated / tense sounds and syllable blocks.",
  ],
  [
    1,
    "Basic Hangul",
    "ready",
    "/hangul",
    "Letters, audio, quiz, syllable builder, handwriting.",
  ],
  [
    2,
    "Advanced Hangul",
    "ready",
    "/lessons/compound-vowels",
    "Double consonants and compound vowels.",
  ],
  [
    3,
    "Batchim Mastery",
    "ready",
    "/lessons/batchim",
    "Batchim, double batchim, linking, nasalization, tensification, liquidization, palatalization and ㅎ changes.",
  ],
  [
    4,
    "Survival Vocabulary",
    "ready",
    "/vocab",
    "160+ words in 17 topics with Bangla meanings and example sentences, plus the numbers lesson.",
  ],
  [
    5,
    "Beginner Grammar I",
    "ready",
    "/lessons/grammar-particles",
    "Sentence order, main particles and 이에요/예요.",
  ],
  [
    6,
    "Beginner Grammar II",
    "ready",
    "/lessons/wants-connectors",
    "Tenses, negatives, questions, wants, abilities and basic connectors.",
  ],
  [
    7,
    "Everyday Conversation",
    "ready",
    "/roleplay",
    "30 role-plays (greetings to job interviews) plus 4 scenes in Listen & Speak.",
  ],
  [
    8,
    "Intermediate Grammar I",
    "partial",
    "/lessons/modifiers-clauses",
    "One lesson: modifiers, when / if / in order to / must. No drills beyond its quiz.",
  ],
  [
    9,
    "Intermediate Grammar II",
    "partial",
    "/lessons/irregular-verbs",
    "One lesson on irregular verbs; the Conjugator now handles the common ones.",
  ],
  [
    10,
    "Intermediate Communication",
    "partial",
    "/lessons/communication-patterns",
    "Suggestions, permission, experience, casual speech. Practise with the Level 2 role-plays.",
  ],
  [
    11,
    "Advanced Grammar I",
    "partial",
    "/lessons/reported-speech",
    "Reported speech, nominalizers and reasoning. Lessons and quizzes only.",
  ],
  [
    12,
    "Advanced Grammar II",
    "partial",
    "/lessons/passive-causative",
    "Passives, causatives, guessing and sentence-ending nuances. One lesson.",
  ],
  [
    13,
    "Advanced Reading & Writing",
    "partial",
    "/lessons/formal-writing",
    "Formal writing style, connectors, two reading texts. No AI-free writing checker beyond Writing Studio.",
  ],
  [
    14,
    "Native-Level Immersion",
    "partial",
    "/lessons/idioms-slang",
    "Idioms, proverbs, slang and sound words. Use the Immersion Reader with real texts.",
  ],
  [
    15,
    "TOPIK I Preparation",
    "partial",
    "/topik",
    "34-question practice set with an optional timed mode; no official full-length mock.",
  ],
  [
    16,
    "TOPIK II Preparation",
    "partial",
    "/topik",
    "27-question practice set with a timed mode, plus a patterns lesson. Not a full official-length exam.",
  ],
];
export function Path() {
  const p = useProgress();
  return (
    <Page t="Learning Path">
      <p className="opacity-70">
        Honest status of the 16-level curriculum. Levels marked "planned" have
        no content yet. Completed lessons: {p.done.length}/
        {groups.length + lessons.length}.
      </p>
      {LV.map(([n, t, s, to, note]) => {
        const C = (
          <div
            className={`card flex justify-between gap-3 ${s === "planned" ? "opacity-50" : ""}`}
          >
            <div>
              <div className="text-xs opacity-60">Level {n}</div>
              <b>{t}</b>
              {note && <p className="text-sm opacity-70">{note}</p>}
            </div>
            <span
              className={`text-xs h-fit px-2 py-1 rounded-full ${s === "ready" ? "bg-emerald-200 text-emerald-900" : s === "partial" ? "bg-amber-200 text-amber-900" : "bg-slate-200 text-slate-700"}`}
            >
              {s}
            </span>
          </div>
        );
        return to ? (
          <Link key={n} to={to}>
            {C}
          </Link>
        ) : (
          <div key={n}>{C}</div>
        );
      })}
    </Page>
  );
}
export function Conjugator() {
  const [v, setV] = useState("먹다");
  const r = conjugate(v.trim());
  return (
    <Page t="Verb Conjugation Calculator">
      <div className="card space-y-3">
        <input
          value={v}
          onChange={(e) => setV(e.target.value)}
          className="border rounded-xl px-3 py-2 text-xl w-full dark:bg-slate-700"
          placeholder="Dictionary form, e.g. 가다"
        />
        <div className="flex gap-2 flex-wrap">
          {verbs.map((x) => (
            <Opt key={x} onClick={() => setV(x)}>
              {x}
            </Opt>
          ))}
        </div>
        {r ? (
          <div>
            {[
              ["Casual (해체)", r.casual],
              ["Polite present (해요체)", r.present],
              ["Polite past", r.past],
              ["Polite future", r.future],
              ["Formal (합쇼체)", r.formal],
            ].map(([l, f]) => (
              <button
                key={l}
                onClick={() => speak(f)}
                className="flex w-full justify-between py-2 border-b border-slate-100 dark:border-slate-700"
              >
                <span>{l}</span>
                <b className="text-2xl">🔊 {f}</b>
              </button>
            ))}
          </div>
        ) : (
          <p>Enter a verb or adjective ending in 다.</p>
        )}
        {r?.irregular && (
          <p className="text-sm text-amber-600">⚠ {r.irregular}</p>
        )}
        <p className="text-sm opacity-70">
          Handles regular verbs, 하다, ㅡ-stems, ㄹ-stems and the common
          irregular verbs in the built-in list (ㅂ, ㄷ, ㅅ, 르, ㅎ). Irregular
          verbs that are not in the list will be wrong.
        </p>
      </div>
    </Page>
  );
}
export function Reader() {
  const p = useProgress();
  const [txt, setTxt] = useState(texts[1]?.k ?? texts[0]?.k ?? "");
  const [sel, setSel] = useState("");
  const [ai, setAi] = useState("");
  const [busy, setBusy] = useState(false);
  const sents = (txt.match(/[^.?!]+[.?!]*/g) || [])
    .map((s) => s.trim())
    .filter(Boolean);
  const rows = sel ? analyze(sel) : [];
  const ask = async () => {
    setBusy(true);
    setAi("");
    try {
      setAi(
        await chat([
          { role: "system", content: TUTOR },
          {
            role: "user",
            content:
              "Translate this Korean naturally, then explain its grammar step by step: " +
              sel,
          },
        ]),
      );
    } catch (e: any) {
      setAi(e.message);
    }
    setBusy(false);
  };
  return (
    <Page t="Immersion Reader">
      <div className="card space-y-2">
        <div className="flex gap-2 flex-wrap">
          {texts.map((t) => (
            <Opt
              key={t.id}
              onClick={() => {
                setTxt(t.k);
                setSel("");
              }}
            >
              {t.t}
            </Opt>
          ))}
        </div>
        <textarea
          value={txt}
          onChange={(e) => {
            setTxt(e.target.value);
            setSel("");
          }}
          rows={3}
          className="w-full border rounded-xl p-2 text-xl dark:bg-slate-700"
          placeholder="Paste your own Korean text"
        />
      </div>
      <div className="card">
        <p className="text-sm opacity-60 mb-2">Tap a sentence to analyse it.</p>
        {sents.map((s, i) => (
          <button
            key={i}
            onClick={() => {
              setSel(s);
              setAi("");
            }}
            className={`block text-left text-2xl py-1 ${sel === s ? "text-emerald-600" : ""}`}
          >
            {s}
          </button>
        ))}
      </div>
      {sel && (
        <div className="card space-y-2">
          <div className="flex gap-2">
            <button className="btn" onClick={() => speak(sel, 0.8)}>
              <Volume2 size={18} />
            </button>
            <button className="btn2" disabled={busy} onClick={ask}>
              {busy ? "Asking…" : "Explain with AI"}
            </button>
          </div>
          <p className="text-xs opacity-70">
            Rule-based analysis with a small built-in dictionary (not a full
            morphological analyzer). Unknown words are flagged, not guessed. No
            translation is produced without AI.
          </p>
          {rows.map((r, i) => (
            <div
              key={i}
              className="border-b border-slate-100 dark:border-slate-700 py-2"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-2xl font-bold">{r.tok}</span>
                {r.parts.map((x, j) => (
                  <span key={j} className="text-sm">
                    <b className="text-emerald-600">{x.t}</b> = {x.role}
                  </span>
                ))}
                <button
                  className="btn2 !py-0 text-sm"
                  onClick={() => r.parts[0] && saveWord(r.parts[0].t)}
                >
                  + save
                </button>
              </div>
            </div>
          ))}
          {ai && (
            <pre className="whitespace-pre-wrap text-sm bg-slate-100 dark:bg-slate-700 p-3 rounded-xl">
              {ai}
            </pre>
          )}
        </div>
      )}
      <div className="card">
        <h2 className="font-bold mb-2">Saved words ({p.saved.length})</h2>
        <div className="flex flex-wrap gap-2">
          {p.saved.map((w) => (
            <span
              key={w.ko}
              className="px-2 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900"
            >
              <button onClick={() => speak(w.ko)}>{w.ko}</button>{" "}
              <span className="text-xs opacity-70">{lex[w.ko] || ""}</span>{" "}
              <button onClick={() => unsaveWord(w.ko)}>✕</button>
            </span>
          ))}
        </div>
      </div>
    </Page>
  );
}
const PR = [
  "Write 3 sentences about your day (일기).",
  "Introduce yourself in 4 sentences (자기소개).",
  "Write a short message to a friend inviting them somewhere.",
  "Formal email: ask your teacher about the class time.",
  "Opinion: Is studying Korean difficult? Why? (5 sentences)",
];
export function WritingStudio() {
  const p = useProgress();
  const [pi, setPi] = useState(0);
  const [t, setT] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const a = getAI();
  const checks = [
    /[A-Za-z]/.test(t) &&
      "Contains Latin letters. Try writing everything in Hangul.",
    /(니다)/.test(t) &&
      /(어요|아요|해요|에요)/.test(t) &&
      "Mixes formal (-ㅂ니다) and polite (-요) endings. Pick one style per text.",
    t && !/[.?!]/.test(t) && "No sentence-ending punctuation found.",
  ].filter(Boolean);
  const correct = async (id: number) => {
    if (a.mode === "online" && !a.allowWriting) {
      setMsg(
        "Online AI is selected but sending writing samples is not allowed. Enable it in Settings first.",
      );
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const r = await chat([
        {
          role: "system",
          content:
            TUTOR +
            " Correct the learner's Korean. Show: 1) original, 2) corrected, 3) each correction explained, 4) a more natural alternative, 5) new vocabulary. Do not rewrite unless asked; keep their meaning.",
        },
        { role: "user", content: PR[pi] + "\n\n" + t },
      ]);
      setFix(id, r);
    } catch (e: any) {
      setMsg(e.message);
    }
    setBusy(false);
  };
  const last = p.writing.filter((w) => w.text === t).slice(-1)[0];
  return (
    <Page t="Writing Studio">
      <div className="card space-y-2">
        <div className="flex flex-wrap gap-2">
          {PR.map((x, i) => (
            <Opt key={i} on={pi === i} onClick={() => setPi(i)}>
              #{i + 1}
            </Opt>
          ))}
        </div>
        <p className="font-semibold">{PR[pi]}</p>
        <textarea
          value={t}
          onChange={(e) => setT(e.target.value)}
          rows={6}
          className="w-full border rounded-xl p-2 text-xl dark:bg-slate-700"
          placeholder="한글로 쓰세요"
        />
        <p className="text-sm opacity-70">
          {t.length} characters · {(t.match(/[.?!]/g) || []).length} sentences
        </p>
        {checks.map((c, i) => (
          <p key={i} className="text-sm text-amber-600">
            ⚠ {c}
          </p>
        ))}
        <div className="flex gap-2 flex-wrap">
          <button
            className="btn"
            disabled={!t}
            onClick={() => addWriting(PR[pi], t)}
          >
            Save to history (+5 XP daily)
          </button>
          <button
            className="btn2"
            disabled={!last || busy || a.mode === "none"}
            onClick={() => correct(last!.id)}
          >
            {a.mode === "none"
              ? "AI correction (AI is off)"
              : busy
                ? "Checking…"
                : "AI correction (save first)"}
          </button>
        </div>
        {msg && <p className="text-red-500 text-sm">{msg}</p>}
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">History</h2>
        {[...p.writing].reverse().map((w) => (
          <div
            key={w.id}
            className="border-b border-slate-100 dark:border-slate-700 py-2"
          >
            <div className="text-xs opacity-60">
              {w.at} · {w.prompt}
            </div>
            <p className="text-lg">{w.text}</p>
            {w.fix && (
              <pre className="whitespace-pre-wrap text-sm bg-slate-100 dark:bg-slate-700 p-2 rounded-xl mt-1">
                {w.fix}
              </pre>
            )}
          </div>
        ))}
        {!p.writing.length && <p className="opacity-70">Nothing saved yet.</p>}
      </div>
    </Page>
  );
}
export function Tutor() {
  const p = useProgress();
  const a = getAI();
  const [m, setM] = useState<{ role: string; content: string }[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("korean-tutor-chat") || "[]");
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("korean-tutor-chat", JSON.stringify(m.slice(-40)));
    } catch {}
  }, [m]);
  const [v, setV] = useState("");
  const [busy, setBusy] = useState(false);
  const ctx = a.allowHistory
    ? `\nLearner context: level ${level(p.xp)}, letters learned ${p.learned.length}/${letters.length}, lessons done: ${p.done.join(", ") || "none"}, weak topics: ${
        Object.entries(p.topics)
          .filter(([, x]) => x.total >= 3 && x.ok / x.total < 0.7)
          .map(([k]) => k)
          .join(", ") || "none yet"
      }.`
    : "";
  const send = async (text: string) => {
    const nm = [...m, { role: "user", content: text }];
    setM(nm);
    setV("");
    setBusy(true);
    try {
      // Don't send earlier "⚠ ..." error messages back to the AI as if they were real replies
      const clean = nm.filter((x) => !x.content.startsWith("⚠ "));
      const r = await chat([
        { role: "system", content: TUTOR + ctx },
        ...clean,
      ]);
      setM([...nm, { role: "assistant", content: r }]);
    } catch (e: any) {
      setM([...nm, { role: "assistant", content: "⚠ " + e.message }]);
    }
    setBusy(false);
  };
  if (a.mode === "none")
    return (
      <Page t="AI Tutor">
        <div className="card space-y-2">
          <p>
            The AI tutor is turned off. All lessons, revision and quizzes work
            without it. To use it, choose Local (Ollama) or Online AI in{" "}
            <Link className="text-emerald-600" to="/settings">
              Settings
            </Link>
            .
          </p>
        </div>
      </Page>
    );
  return (
    <Page t="AI Tutor">
      <p className="text-sm opacity-70">
        Mode: {a.mode} ({a.model}) · learning history{" "}
        {a.allowHistory ? "shared as context" : "not shared"}. AI can be wrong;
        check important rules against the lessons.
      </p>
      <div className="flex gap-2 flex-wrap">
        {[
          "Explain 은/는 versus 이/가 simply",
          "Quiz me on Hangul vowels (ask one at a time)",
          "What is the difference between 해요 and 합니다?",
        ].map((q) => (
          <Opt key={q} onClick={() => send(q)} disabled={busy}>
            {q}
          </Opt>
        ))}
      </div>
      <div className="card space-y-3 min-h-40">
        {m.length > 0 && (
          <button className="btn2 text-sm" onClick={() => setM([])}>
            Clear chat
          </button>
        )}
        {m.map((x, i) => (
          <div key={i} className={x.role === "user" ? "text-right" : ""}>
            <span
              className={`inline-block max-w-full whitespace-pre-wrap rounded-2xl px-3 py-2 ${x.role === "user" ? "bg-emerald-500 text-white" : "bg-slate-100 dark:bg-slate-700"}`}
            >
              {x.content}
            </span>
          </div>
        ))}
        {busy && <p className="opacity-60">Thinking…</p>}
      </div>
      <div className="flex gap-2">
        <input
          value={v}
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && v && !busy && send(v)}
          className="flex-1 border rounded-xl px-3 py-2 dark:bg-slate-700"
          placeholder="Ask anything about Korean…"
        />
        <button className="btn" disabled={!v || busy} onClick={() => send(v)}>
          Send
        </button>
      </div>
    </Page>
  );
}
export function Planner() {
  const p = useProgress();
  const pl = p.plan;
  const t = dayStr();
  const mins = Math.round((p.time[t] || 0) / 60);
  const wk = [...Array(7)].filter((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return (p.time[dayStr(d)] || 0) >= pl.daily * 30;
  }).length;
  const due = Object.values(p.sm2).filter((c: any) => c.due <= t).length;
  const next = lessons.find((l) => !p.done.includes(l.id));
  const weak = Object.entries(p.topics).filter(
    ([, v]) => v.total >= 3 && v.ok / v.total < 0.8,
  )[0];
  const days = [...Array(14)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 13 + i);
    return Math.round((p.time[dayStr(d)] || 0) / 60);
  });
  const mx = Math.max(1, ...days);
  const todo = [
    due > 0 && ["Daily revision: " + due + " due", "/revision"],
    p.mistakes.length > 0 && [
      "Review " + p.mistakes.length + " saved mistakes",
      "/mistakes",
    ],
    next && ["Next lesson: " + next.title, "/lessons/" + next.id],
    weak && ["Strengthen weak topic: " + weak[0], "/analytics"],
    ["10 minutes of dictation", "/dictation"],
  ].filter(Boolean) as string[][];
  return (
    <Page t="Study Planner">
      <div className="card grid sm:grid-cols-3 gap-3">
        {[
          ["Daily goal (min)", "daily"],
          ["Study days per week", "days"],
        ].map(([l, k]) => (
          <label key={k} className="text-sm">
            {l}
            <input
              type="number"
              min={5}
              max={k === "days" ? 7 : 240}
              value={(pl as any)[k]}
              onChange={(e) => setPlan({ ...pl, [k]: +e.target.value || 1 })}
              className="block w-full border rounded-xl px-2 py-1 dark:bg-slate-700"
            />
          </label>
        ))}
        <label className="text-sm">
          Target
          <select
            value={pl.target}
            onChange={(e) => setPlan({ ...pl, target: e.target.value })}
            className="block w-full border rounded-xl px-2 py-2 dark:bg-slate-700"
          >
            {[
              "None",
              "TOPIK I",
              "TOPIK II (Level 3)",
              "TOPIK II (Level 6)",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="card">
        <p>
          Today:{" "}
          <b>
            {mins}/{pl.daily} min
          </b>
        </p>
        <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 mt-1">
          <div
            className="h-3 rounded-full bg-emerald-500"
            style={{ width: Math.min(100, (100 * mins) / pl.daily) + "%" }}
          />
        </div>
        <p className="mt-2">
          Goal days this week:{" "}
          <b>
            {wk}/{pl.days}
          </b>{" "}
          (a goal day = at least half the daily minutes)
        </p>
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">Suggested tasks today</h2>
        {todo.map(([l, to]) => (
          <Link key={l} to={to} className="block py-1 text-emerald-600">
            → {l}
          </Link>
        ))}
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">Study minutes, last 14 days</h2>
        <div className="flex items-end gap-1 h-24">
          {days.map((d, i) => (
            <div
              key={i}
              className="flex-1 bg-emerald-500 rounded-t"
              title={d + " min"}
              style={{ height: Math.max(2, (100 * d) / mx) + "%" }}
            />
          ))}
        </div>
      </div>
    </Page>
  );
}
export function AISettings() {
  const [s, setS] = useState<AIS>(getAI());
  const [h, setH] = useState<any>(undefined);
  const up = (x: Partial<AIS>) => {
    const n = { ...s, ...x };
    setS(n);
    setAI(n);
  };
  useEffect(() => {
    if (s.mode !== "none") health().then(setH);
  }, [s.mode]);
  return (
    <div className="card space-y-3">
      <h2 className="font-bold text-lg">AI settings</h2>
      <p className="text-sm opacity-70">
        AI is optional. Nothing is sent anywhere unless you click an AI action.
        The core app never needs AI or internet.
      </p>
      <div className="flex gap-2 flex-wrap">
        {[
          ["none", "AI off"],
          ["local", "Local (Ollama)"],
          ["online", "Online (OpenAI)"],
        ].map(([k, l]) => (
          <Opt
            key={k}
            on={s.mode === k}
            onClick={() =>
              up({
                mode: k as any,
                ...(k !== "none" ? { model: (DEFAULT_MODEL as any)[k] } : {}),
              })
            }
          >
            {l}
          </Opt>
        ))}
      </div>
      {s.mode !== "none" && (
        <>
          <label className="text-sm block">
            Model id (online default: gpt-4o-mini, local default: qwen2.5:7b)
            <input
              value={s.model}
              onChange={(e) => up({ model: e.target.value })}
              className="block w-full border rounded-xl px-2 py-1 dark:bg-slate-700"
            />
          </label>
          <label className="block">
            <input
              type="checkbox"
              checked={s.allowHistory}
              onChange={(e) => up({ allowHistory: e.target.checked })}
            />{" "}
            Include my learning summary (level, lessons, weak topics) as tutor
            context{s.mode === "online" && " — sent to the online provider"}
          </label>
          <label className="block">
            <input
              type="checkbox"
              checked={s.allowWriting}
              onChange={(e) => up({ allowWriting: e.target.checked })}
            />{" "}
            Allow sending my writing to online AI for correction
          </label>
          <p className="text-sm">
            Gateway:{" "}
            {h === undefined
              ? "checking…"
              : h
                ? `running · Ollama ${h.ollama ? "found" : "not found"} · online key ${h.onlineKeyConfigured ? "set" : "not set"}`
                : "not running (cd gateway && npm install && npm start)"}
          </p>
        </>
      )}
      <p className="text-xs opacity-70">
        Voice recordings never leave your browser. Browser data can be lost if
        you clear site data: export a backup regularly.
      </p>
    </div>
  );
}
