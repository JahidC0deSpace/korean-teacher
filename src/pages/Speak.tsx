import { useEffect, useRef, useState } from "react";
import { Mic, Square, Turtle, Volume2 } from "lucide-react";
import { dialogue, scenes, sentences } from "../data/speaking";
import {
  award,
  dayStr,
  logAnswer,
  recordQuiz,
} from "../services/progressStorage";
import { speak } from "../services/speech";
const shuf = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
type Retry = { onRetry?: () => void };
function Shadow() {
  const [i, setI] = useState(0);
  const [url, setUrl] = useState("");
  const [on, setOn] = useState(false);
  const r = useRef<MediaRecorder | null>(null);
  const st = useRef<MediaStream | null>(null);
  const s = sentences[i];
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  useEffect(
    () => () => {
      try {
        if (r.current && r.current.state !== "inactive") r.current.stop();
      } catch {}
      st.current?.getTracks().forEach((t) => t.stop());
    },
    [],
  );
  const toggle = async () => {
    if (on) {
      r.current?.stop();
      setOn(false);
      return;
    }
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices) {
      alert(
        "Recording is not supported in this browser. Try Chrome, Edge or Firefox.",
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      st.current = stream;
      const m = new MediaRecorder(stream);
      const ch: Blob[] = [];
      m.ondataavailable = (e) => {
        if (e.data.size) ch.push(e.data);
      };
      m.onstop = () => {
        setUrl(
          URL.createObjectURL(
            new Blob(ch, { type: m.mimeType || "audio/webm" }),
          ),
        );
        stream.getTracks().forEach((t) => t.stop());
        award("shadow:" + dayStr(), 5);
      };
      m.start();
      r.current = m;
      setOn(true);
    } catch {
      alert(
        "Microphone blocked. Click the lock icon in the address bar and allow the microphone.",
      );
    }
  };
  return (
    <div className="card text-center space-y-3">
      <p className="text-sm opacity-60">
        Shadowing {i + 1}/{sentences.length}
      </p>
      <div className="text-4xl font-black">{s[0]}</div>
      <p>
        {s[1]} — {s[2]}
      </p>
      <div className="flex gap-2 justify-center">
        <button
          aria-label="Play normal speed"
          className="btn"
          onClick={() => speak(s[0], 0.9)}
        >
          <Volume2 size={18} />
        </button>
        <button
          aria-label="Play slowly"
          className="btn2"
          onClick={() => speak(s[0], 0.5)}
        >
          <Turtle size={18} />
        </button>
      </div>
      <p className="text-sm opacity-70">
        1. Listen. 2. Record yourself. 3. Compare your recording with the native
        voice. (+5 XP daily)
      </p>
      <button className={on ? "btn !bg-red-500" : "btn"} onClick={toggle}>
        {on ? (
          <>
            <Square className="inline" size={16} /> Stop
          </>
        ) : (
          <>
            <Mic className="inline" size={16} /> Record
          </>
        )}
      </button>
      {url && (
        <div>
          <audio controls src={url} className="mx-auto" />
        </div>
      )}
      <div>
        <button
          className="btn2"
          disabled={on}
          onClick={() => {
            setI((i + 1) % sentences.length);
            setUrl("");
          }}
        >
          Next sentence
        </button>
      </div>
    </div>
  );
}
function Dictation({ onRetry }: Retry) {
  const [set] = useState(() => shuf(sentences).slice(0, 5));
  const [i, setI] = useState(0);
  const [v, setV] = useState("");
  const [ok, setOk] = useState<boolean | null>(null);
  const [sc, setSc] = useState(0);
  const norm = (x: string) => x.replace(/[\s.?!]/g, "");
  const s = set[i];
  const check = () => {
    const g = norm(v) === norm(s[0]);
    setOk(g);
    if (g) setSc(sc + 1);
    logAnswer(
      "listening:dictation",
      "listening",
      g,
      "Dictation: " + s[2],
      v,
      s[0],
      s[1],
    );
  };
  const next = () => {
    if (i + 1 == set.length) {
      recordQuiz(sc, set.length);
      if (sc / set.length >= 0.7) award("quiz:dictation", 10);
    }
    setI(i + 1);
    setV("");
    setOk(null);
  };
  if (i >= set.length)
    return (
      <div className="card text-center">
        <p className="text-2xl font-black">
          {sc}/{set.length}
        </p>
        <p>
          {sc / set.length >= 0.7
            ? "Passed! (+10 XP first time)"
            : "Keep practising."}
        </p>
        <button
          className="btn mt-2"
          onClick={onRetry ?? (() => location.reload())}
        >
          Try new set
        </button>
      </div>
    );
  return (
    <div className="card text-center space-y-3">
      <p className="text-sm opacity-60">
        Dictation {i + 1}/{set.length} — type what you hear in Hangul
      </p>
      <div className="flex gap-2 justify-center">
        <button aria-label="Play" className="btn" onClick={() => speak(s[0])}>
          <Volume2 size={18} />
        </button>
        <button
          aria-label="Play slowly"
          className="btn2"
          onClick={() => speak(s[0], 0.5)}
        >
          <Turtle size={18} />
        </button>
      </div>
      <input
        value={v}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && v && ok === null) check();
        }}
        disabled={ok !== null}
        className="border rounded-xl px-3 py-2 text-xl w-full dark:bg-slate-700"
        placeholder="한글로 쓰세요"
      />
      {ok === null ? (
        <button className="btn" onClick={check} disabled={!v}>
          Check
        </button>
      ) : (
        <>
          <p aria-live="polite">
            {ok ? "✅ Correct!" : "❌ Answer: " + s[0] + " (" + s[2] + ")"}
          </p>
          <button className="btn" onClick={next}>
            Next
          </button>
        </>
      )}
    </div>
  );
}
function Comp({ onRetry }: Retry) {
  const [set] = useState(() =>
    shuf(sentences)
      .slice(0, 5)
      .map((s) => ({
        s,
        o: shuf([s, ...shuf(sentences.filter((x) => x !== s)).slice(0, 2)]),
      })),
  );
  const [i, setI] = useState(0);
  const [sc, setSc] = useState(0);
  const [fb, setFb] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  if (i >= set.length)
    return (
      <div className="card text-center">
        <p className="text-2xl font-black">
          {sc}/{set.length}
        </p>
        <button
          className="btn mt-2"
          onClick={onRetry ?? (() => location.reload())}
        >
          Try new set
        </button>
      </div>
    );
  const q = set[i];
  const pick = (o: any) => {
    if (fb) return;
    const ok = o === q.s;
    const n = sc + (ok ? 1 : 0);
    setSc(n);
    setFb(ok ? "✅" : "❌ " + q.s[2]);
    logAnswer(
      "listening:meaning",
      "listening",
      ok,
      "Heard: " + q.s[0],
      o[2],
      q.s[2],
      q.s[1],
    );
    timer.current = setTimeout(() => {
      setFb("");
      if (i + 1 == set.length) {
        recordQuiz(n, set.length);
        if (n / set.length >= 0.7) award("quiz:listening", 10);
      }
      setI(i + 1);
    }, 1000);
  };
  return (
    <div className="card text-center space-y-3">
      <p className="text-sm opacity-60">
        Listening {i + 1}/{set.length} — what does it mean?
      </p>
      <button aria-label="Play" className="btn" onClick={() => speak(q.s[0])}>
        <Volume2 size={18} />
      </button>
      <div className="grid gap-2">
        {q.o.map((o) => (
          <button key={o[0]} className="btn2" onClick={() => pick(o)}>
            {o[2]}
          </button>
        ))}
      </div>
      <p className="h-6" aria-live="polite">
        {fb}
      </p>
    </div>
  );
}
function Convo() {
  const [sid, setSid] = useState(scenes[0].id);
  const [i, setI] = useState(0);
  const [fb, setFb] = useState("");
  const sc = scenes.find((x) => x.id === sid) || scenes[0];
  const t = sc.turns[i];
  const choose = (id: string) => {
    setSid(id);
    setI(0);
    setFb("");
  };
  const picker = (
    <div className="flex gap-2 flex-wrap justify-center">
      {scenes.map((x) => (
        <button
          key={x.id}
          className={x.id === sid ? "btn" : "btn2"}
          onClick={() => choose(x.id)}
        >
          {x.title}
        </button>
      ))}
    </div>
  );
  if (!t)
    return (
      <div className="card text-center space-y-3">
        {picker}
        <p className="text-xl font-bold">
          Conversation complete! 🎉 (+10 XP first time)
        </p>
        <button
          className="btn mt-2"
          onClick={() => {
            setI(0);
            setFb("");
          }}
        >
          Replay
        </button>
      </div>
    );
  const answer = (oi: number) => {
    const ok = oi === t.a;
    logAnswer(
      "roleplay:" + sc.id,
      "vocabulary",
      ok,
      t.say + " (" + t.en + ")",
      t.o[oi],
      t.o[t.a],
      t.en,
    );
    if (ok) {
      setFb("");
      if (i + 1 == sc.turns.length) award("conversation:" + sc.id, 10);
      speak(t.o[oi]);
      setI(i + 1);
    } else setFb("Not quite — try again.");
  };
  return (
    <div className="card space-y-3">
      {picker}
      <p className="text-sm opacity-60">
        {sc.title} roleplay {i + 1}/{sc.turns.length}
      </p>
      <div className="text-2xl font-bold">
        {t.say}{" "}
        <button aria-label="Play" onClick={() => speak(t.say)}>
          🔊
        </button>
      </div>
      <p className="opacity-70">{t.en}</p>
      <div className="grid gap-2">
        {t.o.map((o, oi) => (
          <button key={oi} className="btn2" onClick={() => answer(oi)}>
            {o}
          </button>
        ))}
      </div>
      <p aria-live="polite">{fb}</p>
    </div>
  );
}
export default function Speak() {
  const [tab, setTab] = useState(0);
  const [run, setRun] = useState(0);
  const retry = () => setRun((n) => n + 1);
  const T = [
    <Shadow />,
    <Comp onRetry={retry} />,
    <Dictation onRetry={retry} />,
    <Convo />,
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">Listening & Speaking</h1>
      <div className="flex gap-2 flex-wrap">
        {[
          "Shadowing + Recording",
          "Listening quiz",
          "Dictation",
          "Conversation",
        ].map((t, i) => (
          <button
            key={t}
            className={i === tab ? "btn" : "btn2"}
            onClick={() => setTab(i)}
          >
            {t}
          </button>
        ))}
      </div>
      <div key={tab + "-" + run}>{T[tab]}</div>
    </div>
  );
}
