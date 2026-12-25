import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Volume2, Turtle, Mic, Square } from "lucide-react";
import { words } from "../data/vocab";
import { INITIALS, compose, letters } from "../data/hangul";
import { sentences } from "../data/speaking";
import {
  bn,
  compound,
  doubles,
  mouth,
  pairs,
  roles,
  sents,
  strokes,
  texts,
} from "../data/more";
import {
  acc,
  award,
  dayStr,
  dropMistake,
  logAnswer,
  topicRoute,
  useProgress,
} from "../services/progressStorage";
import { speak } from "../services/speech";
const shuf = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
const norm = (x: string) => x.replace(/[\s.,?!]/g, "");
const Page = ({ t, children }: any) => (
  <div className="space-y-4">
    <h1 className="text-3xl font-black">{t}</h1>
    {children}
  </div>
);
const Opt = ({ on, ok, ...r }: any) => (
  <button
    {...r}
    className={`btn2 ${on ? "!bg-emerald-100 dark:!bg-emerald-900" : ""} ${ok ? "!border-emerald-500" : ""}`}
  />
);
function Rec() {
  const [url, setUrl] = useState("");
  const [on, setOn] = useState(false);
  const r = useRef<MediaRecorder | null>(null);
  const tg = async () => {
    if (on) {
      r.current!.stop();
      setOn(false);
      return;
    }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(st);
      const ch: Blob[] = [];
      m.ondataavailable = (e) => ch.push(e.data);
      m.onstop = () => {
        setUrl(URL.createObjectURL(new Blob(ch)));
        st.getTracks().forEach((t) => t.stop());
      };
      m.start();
      r.current = m;
      setOn(true);
    } catch {
      alert(
        "Microphone blocked. Allow it from the lock icon in the address bar.",
      );
    }
  };
  return (
    <div className="space-y-2">
      <button className={on ? "btn !bg-red-500" : "btn"} onClick={tg}>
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
          <audio controls src={url} />
        </div>
      )}
    </div>
  );
}
export function Writing() {
  const chars = Array.from(
    new Set([...letters.map((l) => l.ch), ...Object.keys(compound)]),
  );
  const [ch, setCh] = useState("ㄱ");
  const [trace, setTrace] = useState(true);
  const cv = useRef<HTMLCanvasElement>(null);
  const dr = useRef(false);
  const n = useRef(0);
  const pos = (e: any) => {
    const r = cv.current!.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * 300) / r.width,
      ((e.clientY - r.top) * 300) / r.height,
    ];
  };
  const clear = () => {
    cv.current!.getContext("2d")!.clearRect(0, 0, 300, 300);
    n.current = 0;
  };
  const info =
    strokes[ch] ||
    (doubles[ch]
      ? `Write ${doubles[ch]} twice side by side, each a little narrower. ${strokes[doubles[ch]]}`
      : `Write the parts in order, left → right, then top → bottom: ${compound[ch] || "follow the shape stroke by stroke."}`);
  const down = (e: any) => {
    dr.current = true;
    const c = cv.current!.getContext("2d")!;
    c.lineWidth = 12;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.strokeStyle = "#10b981";
    c.beginPath();
    const [x, y] = pos(e);
    c.moveTo(x, y);
    e.target.setPointerCapture(e.pointerId);
  };
  const move = (e: any) => {
    if (!dr.current) return;
    const c = cv.current!.getContext("2d")!;
    const [x, y] = pos(e);
    c.lineTo(x, y);
    c.stroke();
  };
  const up = () => {
    if (!dr.current) return;
    dr.current = false;
    if (++n.current >= 3) award("write:" + dayStr(), 5);
  };
  return (
    <Page t="Handwriting Studio">
      <div className="flex flex-wrap gap-1">
        {chars.map((c) => (
          <button
            key={c}
            onClick={() => {
              setCh(c);
              clear();
            }}
            className={`w-10 h-10 rounded-lg text-xl ${c === ch ? "bg-emerald-500 text-white" : "bg-white dark:bg-slate-800"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="card space-y-3">
        <p>
          <b>Stroke order for {ch}:</b> {info}
        </p>
        <p className="text-xs opacity-60">
          Strokes go top → bottom and left → right. Text guidance only: this
          studio does not animate or automatically grade your writing.
        </p>
        <div className="flex gap-2">
          <button
            className={trace ? "btn" : "btn2"}
            onClick={() => setTrace(true)}
          >
            Trace
          </button>
          <button
            className={!trace ? "btn" : "btn2"}
            onClick={() => setTrace(false)}
          >
            Blank practice
          </button>
          <button className="btn2" onClick={clear}>
            Clear / repeat
          </button>
        </div>
        <div className="relative w-[300px] max-w-full aspect-square border-2 border-dashed rounded-xl border-slate-300 dark:border-slate-600">
          {trace && (
            <div className="absolute inset-0 flex items-center justify-center text-[200px] font-kr text-slate-200 dark:text-slate-600 select-none pointer-events-none">
              {ch}
            </div>
          )}
          <canvas
            ref={cv}
            width={300}
            height={300}
            className="absolute inset-0 w-full h-full touch-none"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
          />
        </div>
        <p className="text-sm">
          Reference: <span className="text-4xl align-middle">{ch}</span>
        </p>
      </div>
    </Page>
  );
}
const batch = [
  ["한", "han"],
  ["밥", "bap"],
  ["집", "jip"],
  ["책", "chaek"],
  ["꽃", "kkot"],
  ["물", "mul"],
  ["강", "gang"],
  ["밤", "bam"],
];
export function Pron() {
  const mk = () => {
    const r = shuf(pairs)[0];
    const i = Math.floor(Math.random() * 3);
    return { r, i };
  };
  const [q, setQ] = useState(mk);
  const [pk, setPk] = useState(-1);
  const [sc, setSc] = useState([0, 0]);
  const w = q.r[q.i];
  const ans = (i: number) => {
    if (pk >= 0) return;
    setPk(i);
    const ok = i === q.i;
    setSc([sc[0] + (ok ? 1 : 0), sc[1] + 1]);
    logAnswer(
      "pronunciation:minimal-pairs",
      "pronunciation",
      ok,
      "Which word did you hear? (" + q.r.map((x) => x[0]).join(" / ") + ")",
      q.r[i][0],
      w[0],
      "ㄱ ㄷ ㅂ are plain, ㅋ ㅌ ㅍ are aspirated (a puff of air), ㄲ ㄸ ㅃ are tense (tight throat, no puff).",
    );
  };
  return (
    <Page t="Pronunciation Laboratory">
      <div className="card text-sm">
        Audio is your browser's Korean text-to-speech voice, not recordings of
        native speakers. The app does not score your pronunciation; record
        yourself and compare by ear.
      </div>
      <div className="card space-y-2">
        <h2 className="font-bold">Mouth, tongue and lips</h2>
        {mouth.map(([a, b]) => (
          <p key={a}>
            <b className="text-xl">{a}</b> {b}
          </p>
        ))}
        <p className="text-sm opacity-70">
          Tip: hold a sheet of paper before your mouth. It moves for ㅋ ㅌ ㅍ ㅊ
          (aspirated) but barely for ㄲ ㄸ ㅃ.
        </p>
      </div>
      <div className="card space-y-3">
        <h2 className="font-bold">Minimal pairs: plain / aspirated / tense</h2>
        <button className="btn" onClick={() => speak(w[0], 0.7)}>
          <Volume2 size={18} />
        </button>
        <div className="flex gap-2 flex-wrap">
          {q.r.map((x, i) => (
            <Opt
              key={i}
              on={pk === i}
              ok={pk >= 0 && i === q.i}
              onClick={() => ans(i)}
            >
              {x[0]} ({x[1]})
            </Opt>
          ))}
        </div>
        {pk >= 0 && (
          <div>
            <p>
              {pk === q.i ? "✅ Correct" : "❌ It was " + w[0]} · Score {sc[0]}/
              {sc[1]}
            </p>
            <button
              className="btn mt-1"
              onClick={() => {
                setQ(mk());
                setPk(-1);
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">Syllable table (tap to hear)</h2>
        <div className="overflow-x-auto">
          <table className="text-center">
            <tbody>
              {[...INITIALS].map((c) => (
                <tr key={c}>
                  {[..."ㅏㅓㅗㅜㅡㅣ"].map((v) => (
                    <td key={v}>
                      <button
                        className="w-12 h-10 hover:bg-emerald-100 dark:hover:bg-emerald-900 rounded text-xl"
                        onClick={() => speak(compose(c, v))}
                      >
                        {compose(c, v)}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">
          Batchim words (7 final sounds) ·{" "}
          <Link className="text-emerald-600" to="/lessons/batchim">
            lesson
          </Link>{" "}
          ·{" "}
          <Link className="text-emerald-600" to="/lessons/sound-changes">
            sound changes
          </Link>
        </h2>
        <div className="flex flex-wrap gap-2">
          {batch.map(([k, r]) => (
            <button key={k} className="btn2 text-xl" onClick={() => speak(k)}>
              {k} <span className="text-xs">{r}</span>
            </button>
          ))}
        </div>
        <h2 className="font-bold my-2">Sentences</h2>
        {sentences.map((s) => (
          <button
            key={s[0]}
            className="block py-1 text-left"
            onClick={() => speak(s[0])}
          >
            🔊 {s[0]}{" "}
            <span className="opacity-60 text-sm">
              {s[1]} — {s[2]}
            </span>
          </button>
        ))}
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">Record and compare</h2>
        <Rec />
      </div>
    </Page>
  );
}
const lists = [
  words.map((w) => ({
    ko: w.ko,
    en: w.en,
    note: `${w.rom} (${w.cat}). Example: ${w.ex} = ${w.exEn}`,
  })),
  sentences.map((s) => ({
    ko: s[0],
    en: s[2],
    note: "Romanization: " + s[1] + ". Listen again for batchim and linking.",
  })),
  roles.flatMap((r) =>
    r.turns.map((t) => ({
      ko: t.say + " " + t.o[t.a][0],
      en: t.en + " → " + t.o[t.a][1],
      note: t.why,
    })),
  ),
];
export function Dictation() {
  const [m, setM] = useState(0);
  const [sp, setSp] = useState(0.75);
  const pick = (k: number) => shuf(lists[k])[0];
  const [it, setIt] = useState(() => pick(0));
  const [v, setV] = useState("");
  const [res, setRes] = useState<boolean | null>(null);
  const [sc, setSc] = useState([0, 0]);
  const chk = () => {
    const ok = norm(v) === norm(it.ko);
    setRes(ok);
    setSc([sc[0] + (ok ? 1 : 0), sc[1] + 1]);
    logAnswer(
      "listening:" + ["word", "sentence", "conversation"][m],
      "listening",
      ok,
      "Dictation (audio)",
      v,
      it.ko,
      it.note,
    );
  };
  return (
    <Page t="Listening & Dictation">
      <div className="flex gap-2 flex-wrap">
        {["Word", "Sentence", "Conversation"].map((t, i) => (
          <button
            key={t}
            className={i === m ? "btn" : "btn2"}
            onClick={() => {
              setM(i);
              setIt(pick(i));
              setV("");
              setRes(null);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="card space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn" onClick={() => speak(it.ko, sp)}>
            <Volume2 size={18} /> Play
          </button>
          Speed:
          {[0.5, 0.75, 1].map((s) => (
            <Opt key={s} on={sp === s} onClick={() => setSp(s)}>
              {s}×
            </Opt>
          ))}
        </div>
        <input
          value={v}
          onChange={(e) => setV(e.target.value)}
          disabled={res !== null}
          placeholder="Type what you hear in Hangul"
          className="border rounded-xl px-3 py-2 text-xl w-full dark:bg-slate-700"
        />
        {res === null ? (
          <button className="btn" disabled={!v} onClick={chk}>
            Check &amp; reveal
          </button>
        ) : (
          <div className="space-y-1">
            <p>
              {res ? "✅ Correct" : "❌ Not quite"} · Score {sc[0]}/{sc[1]}
            </p>
            <p className="text-2xl">{it.ko}</p>
            <p>{it.en}</p>
            <p className="text-sm opacity-70">{it.note}</p>
            <button
              className="btn"
              onClick={() => {
                setIt(pick(m));
                setV("");
                setRes(null);
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </Page>
  );
}
const mkS = (L: number) => {
  const pool = sents.filter((x) => x.l <= L);
  const s = shuf(pool)[0];
  return { s, chips: shuf([...s.w, s.d]) };
};
export function Sentences() {
  const p = useProgress();
  const t = p.topics.sentence;
  const auto = t && t.total >= 5 && t.ok / t.total >= 0.8 ? 2 : 1;
  const [lv, setLv] = useState(0);
  const L = lv || auto;
  const [bl, setBl] = useState(false);
  const [q, setQ] = useState(() => mkS(1));
  const [sel, setSel] = useState<number[]>([]);
  const [res, setRes] = useState("");
  const chk = () => {
    const ws = sel.map((i) => q.chips[i]);
    const ok = ws.join(" ") === q.s.w.join(" ");
    setRes(
      ok
        ? "✅ Correct!"
        : ws.includes(q.s.d)
          ? "❌ " + q.s.why
          : "❌ Korean order is Subject – Object – Verb, with the verb last. Correct: " +
            q.s.w.join(" "),
    );
    logAnswer(
      "sentence",
      "grammar",
      ok,
      q.s.en,
      ws.join(" "),
      q.s.w.join(" "),
      q.s.why,
    );
  };
  return (
    <Page t="Sentence Construction">
      <div className="flex gap-2 flex-wrap items-center">
        Level:
        {[0, 1, 2].map((l) => (
          <Opt key={l} on={lv === l} onClick={() => setLv(l)}>
            {l ? "Level " + l : "Auto (" + auto + ")"}
          </Opt>
        ))}
        <Opt on={bl} onClick={() => setBl(!bl)}>
          {bl ? "বাংলা" : "English"}
        </Opt>
      </div>
      <div className="card space-y-3">
        <p className="text-xl font-bold">{bl ? q.s.bn : q.s.en}</p>
        <p className="text-sm opacity-70">
          Build the Korean sentence. One word is a trap.
        </p>
        <div className="min-h-12 flex flex-wrap gap-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-700">
          {sel.map((i) => (
            <button
              key={i}
              className="btn"
              onClick={() => !res && setSel(sel.filter((x) => x !== i))}
            >
              {q.chips[i]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {q.chips.map((c, i) => (
            <button
              key={i}
              disabled={sel.includes(i) || !!res}
              className="btn2 text-lg"
              onClick={() => setSel([...sel, i])}
            >
              {c}
            </button>
          ))}
        </div>
        {!res ? (
          <button className="btn" disabled={!sel.length} onClick={chk}>
            Check
          </button>
        ) : (
          <>
            <p>{res}</p>
            <button
              className="btn"
              onClick={() => {
                setQ(mkS(L));
                setSel([]);
                setRes("");
              }}
            >
              Next
            </button>
          </>
        )}
      </div>
    </Page>
  );
}
export function Roleplay() {
  const [lv, setLv] = useState(1);
  const [sc, setSc] = useState<any>(null);
  const [i, setI] = useState(0);
  const [fb, setFb] = useState("");
  const [ok, setOk] = useState(false);
  const t = sc?.turns[i];
  const pick = (oi: number) => {
    const g = oi === t.a;
    logAnswer(
      "roleplay",
      "vocabulary",
      g,
      t.say + " (" + t.en + ")",
      t.o[oi][0],
      t.o[t.a][0],
      t.why,
    );
    setFb((g ? "✅ " : "❌ Try again. ") + t.why);
    if (g) {
      setOk(true);
      speak(t.o[oi][0]);
    }
  };
  const nx = () => {
    setFb("");
    setOk(false);
    if (i + 1 === sc.turns.length) award("role:" + sc.id, 10);
    setI(i + 1);
  };
  return (
    <Page t="Conversation Simulator">
      <div className="flex gap-2 flex-wrap">
        {["Beginner", "Intermediate", "Advanced"].map((l, k) => (
          <Opt
            key={l}
            on={lv === k + 1}
            onClick={() => {
              setLv(k + 1);
              setSc(null);
            }}
          >
            {l}
          </Opt>
        ))}
      </div>
      {!sc && (
        <div className="grid sm:grid-cols-2 gap-3">
          {roles
            .filter((r) => r.lv === lv)
            .map((r) => (
              <button
                key={r.id}
                className="card text-left font-bold hover:border-emerald-400"
                onClick={() => {
                  setSc(r);
                  setI(0);
                  setFb("");
                }}
              >
                {r.t}
              </button>
            ))}
        </div>
      )}
      {sc && !t && (
        <div className="card">
          <p className="text-xl font-bold">
            Scenario complete! 🎉 (+10 XP first time)
          </p>
          <button className="btn mt-2" onClick={() => setSc(null)}>
            Choose another
          </button>
        </div>
      )}
      {t && (
        <div className="card space-y-3">
          <p className="text-sm opacity-60">
            {sc.t} · {i + 1}/{sc.turns.length}
          </p>
          <p className="text-2xl font-bold">
            🗣 {t.say} <button onClick={() => speak(t.say)}>🔊</button>
          </p>
          <p className="opacity-70">{t.en}</p>
          <div className="grid gap-2">
            {t.o.map((o: any, oi: number) => (
              <button
                key={oi}
                disabled={ok}
                className="btn2 text-left"
                onClick={() => pick(oi)}
              >
                {o[0]}
                <span className="block text-xs opacity-60">{o[1]}</span>
              </button>
            ))}
          </div>
          <p>{fb}</p>
          {ok && (
            <button className="btn" onClick={nx}>
              Continue
            </button>
          )}
        </div>
      )}
    </Page>
  );
}
export function Reading() {
  const p = useProgress();
  const [t, setT] = useState<any>(null);
  const [g, setG] = useState("");
  const [a, setA] = useState<number[]>([]);
  const [d, setD] = useState(false);
  const orderRef = useRef<any>({});
  const sub = () => {
    setD(true);
    let c = 0;
    t.q.forEach((q: any, i: number) => {
      const ok = a[i] === 0;
      c += ok ? 1 : 0;
      logAnswer(
        "reading",
        "reading",
        ok,
        q[0],
        q[1][a[i]],
        q[1][0],
        "Re-read: " + t.k,
      );
    });
    if (c === t.q.length) award("reading:" + t.id, 10);
  };
  if (!t)
    return (
      <Page t="Reading Comprehension">
        <p className="opacity-70">
          Texts unlock as you complete lessons (you have completed{" "}
          {p.done.length}).
        </p>
        {texts.map((x) => {
          const lock = p.done.length < x.min;
          return (
            <button
              key={x.id}
              disabled={lock}
              className="card w-full text-left disabled:opacity-40"
              onClick={() => {
                orderRef.current = {};
                setT(x);
                setA([]);
                setD(false);
                setG("");
              }}
            >
              <b>{x.t}</b>{" "}
              {lock && (
                <span className="text-sm">🔒 complete {x.min} lessons</span>
              )}
            </button>
          );
        })}
      </Page>
    );
  const order = orderRef.current;
  return (
    <Page t={t.t}>
      <button className="text-emerald-600" onClick={() => setT(null)}>
        ← All texts
      </button>
      <div className="card text-2xl leading-loose">
        {t.k.split(" ").map((w: string, i: number) => {
          const k = w.replace(/[.,!?:]/g, "");
          return t.g[k] ? (
            <button
              key={i}
              className="mr-2 underline decoration-dotted text-emerald-700 dark:text-emerald-300"
              onClick={() => {
                setG(k + " = " + t.g[k]);
                speak(k);
              }}
            >
              {w}
            </button>
          ) : (
            <span key={i} className="mr-2">
              {w}
            </span>
          );
        })}
        <p className="text-base mt-2 min-h-6">
          {g || "Tap an underlined word for its meaning."}
        </p>
        <button className="btn2 mt-1" onClick={() => speak(t.k, 0.8)}>
          🔊 Read aloud
        </button>
      </div>
      <div className="card space-y-3">
        {t.q.map((q: any, i: number) => {
          order[i] = order[i] || shuf([0, 1, 2]);
          return (
            <div key={i}>
              <p className="font-semibold">{q[0]}</p>
              <div className="flex gap-2 flex-wrap mt-1">
                {order[i].map((oi: number) => (
                  <Opt
                    key={oi}
                    disabled={d}
                    on={a[i] === oi}
                    ok={d && oi === 0}
                    onClick={() => {
                      const n = [...a];
                      n[i] = oi;
                      setA(n);
                    }}
                  >
                    {q[1][oi]}
                  </Opt>
                ))}
              </div>
            </div>
          );
        })}
        {!d ? (
          <button
            className="btn"
            disabled={a.filter((x) => x !== undefined).length < t.q.length}
            onClick={sub}
          >
            Submit
          </button>
        ) : (
          <p className="font-bold">
            {t.q.filter((q: any, i: number) => a[i] === 0).length}/{t.q.length}
          </p>
        )}
      </div>
    </Page>
  );
}
export function Mistakes() {
  const p = useProgress();
  const [cat, setCat] = useState("all");
  const [pr, setPr] = useState<any[] | null>(null);
  const [sh, setSh] = useState(false);
  const list = p.mistakes.filter((m: any) => cat === "all" || m.cat === cat);
  const m = pr?.[0];
  return (
    <Page t="Mistake Notebook">
      <div className="flex gap-2 flex-wrap">
        {[
          "all",
          "vocabulary",
          "grammar",
          "spelling",
          "listening",
          "pronunciation",
          "reading",
        ].map((c) => (
          <Opt
            key={c}
            on={cat === c}
            onClick={() => {
              setCat(c);
              setPr(null);
            }}
          >
            {c}
          </Opt>
        ))}
      </div>
      {!pr && (
        <>
          <button
            className="btn"
            disabled={!list.length}
            onClick={() => {
              setPr(shuf(list));
              setSh(false);
            }}
          >
            Practise these {list.length} mistakes
          </button>
          {list.length === 0 && (
            <p className="opacity-70">
              No mistakes saved here. Incorrect answers in quizzes, dictation,
              sentences, role-play and reading are saved automatically.
            </p>
          )}
          {[...list].reverse().map((x: any) => (
            <div key={x.id} className="card text-sm">
              <div className="opacity-60">
                {x.cat} · {x.topic} · {x.at}
              </div>
              <p className="font-semibold">{x.q}</p>
              <p>
                ❌ {x.given} · ✅ {x.correct}
              </p>
              <p className="opacity-70">{x.why}</p>
            </div>
          ))}
        </>
      )}
      {pr && !m && (
        <div className="card">
          <p className="font-bold">Practice finished 🎉</p>
          <button className="btn mt-2" onClick={() => setPr(null)}>
            Back
          </button>
        </div>
      )}
      {m && (
        <div className="card space-y-3">
          <p className="text-sm opacity-60">
            {pr!.length} left · {m.cat}
          </p>
          <p className="text-xl font-bold">{m.q}</p>
          {!sh ? (
            <button className="btn" onClick={() => setSh(true)}>
              Reveal answer
            </button>
          ) : (
            <>
              <p>✅ {m.correct}</p>
              <p className="text-sm opacity-70">{m.why}</p>
              <div className="flex gap-2">
                <button
                  className="btn"
                  onClick={() => {
                    dropMistake(m.id);
                    setPr(pr!.slice(1));
                    setSh(false);
                  }}
                >
                  I know it now
                </button>
                <button
                  className="btn2"
                  onClick={() => {
                    setPr(pr!.slice(1));
                    setSh(false);
                  }}
                >
                  Still unsure
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </Page>
  );
}
export function Analytics() {
  const p = useProgress();
  const ds = (n: number) =>
    [...Array(n)].reduce((a, _, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return a + (p.time[dayStr(d)] || 0);
    }, 0);
  const mn = (s: number) => Math.round(s / 60) + " min";
  const vk = words.filter((w) => p.sm2[w.ko]);
  const ret = vk.filter((w) => p.sm2[w.ko].n >= 3);
  const gr = Object.entries(p.topics).filter(
    ([k, v]: any) =>
      k.startsWith("lesson:grammar") && v.total >= 3 && v.ok / v.total >= 0.8,
  ).length;
  const pc = (x: number | null) =>
    x == null ? "—" : Math.round(x * 100) + "%";
  const weak = Object.entries(p.topics)
    .filter(([, v]: any) => v.total >= 3)
    .sort((a: any, b: any) => a[1].ok / a[1].total - b[1].ok / b[1].total)
    .filter(([, v]: any) => v.ok / v.total < 0.8)
    .slice(0, 4);
  const rv = p.awarded.filter((a) => a.startsWith("revision:")).length;
  const lis = (() => {
    const a = acc(p, "listening"),
      b = acc(p, "topik:listening");
    return a == null ? b : b == null ? a : (a + b) / 2;
  })();
  const S = [
    ["Study time (7 days)", mn(ds(7))],
    ["Study time (30 days)", mn(ds(30))],
    ["Vocabulary learned", vk.length + "/" + words.length],
    ["Vocabulary retained (3+ successful reviews)", ret.length],
    ["Grammar topics mastered", gr + "/3"],
    ["Listening accuracy", pc(lis)],
    ["Reading accuracy", pc(acc(p, "reading"))],
    [
      "Delayed-review retention",
      p.ret.total
        ? Math.round((100 * p.ret.ok) / p.ret.total) +
          "% (" +
          p.ret.total +
          " reviews)"
        : "—",
    ],
    [
      "Revision completion",
      p.days.length
        ? Math.round((100 * rv) / p.days.length) + "% of study days"
        : "—",
    ],
  ];
  return (
    <Page t="Learning Analytics">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {S.map(([l, v]) => (
          <div key={l as string} className="card">
            <div className="text-sm opacity-70">{l}</div>
            <div className="text-xl font-black">{v}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">
          Weakest topics → recommended next step
        </h2>
        {weak.length ? (
          weak.map(([k, v]: any) => (
            <div key={k} className="flex justify-between py-1">
              <span>
                {k} ({Math.round((100 * v.ok) / v.total)}%)
              </span>
              <Link className="text-emerald-600" to={topicRoute(k)}>
                Practise →
              </Link>
            </div>
          ))
        ) : (
          <p className="opacity-70">
            No weak topics yet (needs 3+ answers per topic below 80%). Keep
            studying.
          </p>
        )}
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">Quiz history</h2>
        {p.quiz
          .slice(-10)
          .reverse()
          .map((q, i) => (
            <div
              key={i}
              className="flex justify-between border-b border-slate-100 dark:border-slate-700 py-1"
            >
              <span>{q.at}</span>
              <b>
                {q.score}/{q.total}
              </b>
            </div>
          ))}
        {!p.quiz.length && <p className="opacity-70">No quizzes yet.</p>}
      </div>
    </Page>
  );
}
export function Bangla() {
  const [s, setS] = useState("");
  const f = words.filter((w) =>
    (w.ko + w.en + w.bn + w.rom).toLowerCase().includes(s.toLowerCase()),
  );
  return (
    <Page t="বাংলা Learning Support">
      <div className="card space-y-3">
        {bn.map(([a, b]) => (
          <div key={a}>
            <b>{a}</b>
            <p>{b}</p>
          </div>
        ))}
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">Korean · English · বাংলা vocabulary</h2>
        <input
          value={s}
          onChange={(e) => setS(e.target.value)}
          placeholder="Search…"
          className="border rounded-xl px-3 py-2 w-full mb-2 dark:bg-slate-700"
        />
        {f.map((w) => (
          <button
            key={w.ko}
            onClick={() => speak(w.ko)}
            className="flex w-full justify-between py-1 border-b border-slate-100 dark:border-slate-700"
          >
            <span className="text-xl">🔊 {w.ko}</span>
            <span>
              {w.en} · {w.bn}
            </span>
          </button>
        ))}
      </div>
    </Page>
  );
}
