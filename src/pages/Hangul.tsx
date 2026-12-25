import { useState } from "react";
import { Volume2, Check, Turtle } from "lucide-react";
import { compose, finals, groups, letters, Letter } from "../data/hangul";
import {
  award,
  completeLesson,
  markLearned,
  recordQuiz,
  useProgress,
} from "../services/progressStorage";
import { hasKoreanVoice, speak } from "../services/speech";
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
function Chart() {
  const p = useProgress();
  const [sel, setSel] = useState<Letter>(letters[0]);
  const learn = (l: Letter) => {
    markLearned(l.ch);
    const done = letters
      .filter((x) => x.group === l.group)
      .every((x) => x.ch === l.ch || p.learned.includes(x.ch));
    if (done) completeLesson(l.group);
  };
  return (
    <div className="space-y-6">
      {!hasKoreanVoice() && (
        <div className="card text-sm">
          ⚠️ No Korean voice found. On Windows: Settings → Time & Language →
          Language → add Korean (with speech). Then restart the browser.
        </div>
      )}
      <div className="card flex flex-col md:flex-row gap-6">
        <div className="text-center">
          <div className="text-9xl font-black text-emerald-600">{sel.ch}</div>
          <div className="flex gap-2 justify-center mt-2">
            <button
              className="btn"
              onClick={() => speak(sel.ch.length ? sel.word : sel.ch)}
            >
              <Volume2 size={18} />
            </button>
            <button className="btn2" onClick={() => speak(sel.word, 0.5)}>
              <Turtle size={18} />
            </button>
          </div>
        </div>
        <div className="space-y-1">
          <p>
            <b>Sound:</b> {sel.rom}{" "}
            <span className="opacity-60">IPA {sel.ipa}</span>
          </p>
          <p>
            <b>Like English:</b> {sel.eng}
          </p>
          <p>
            <b>বাংলা:</b> {sel.bn}
          </p>
          <p>
            <b>Example:</b> <span className="text-2xl">{sel.word}</span> (
            {sel.wRom}) = {sel.wEn}
          </p>
          <p>
            <b>Common mistake:</b> {sel.tip}
          </p>
          <button
            className="btn mt-2 flex items-center gap-1"
            onClick={() => learn(sel)}
          >
            <Check size={18} />
            {p.learned.includes(sel.ch) ? "Learned ✓" : "Mark as learned"}
          </button>
        </div>
      </div>
      {groups.map((g) => (
        <div key={g.id}>
          <h2 className="text-xl font-bold">
            {g.title} {p.done.includes(g.id) && "✅"}
          </h2>
          <p className="text-sm opacity-70 mb-2">{g.intro}</p>
          <div className="flex flex-wrap gap-2">
            {letters
              .filter((l) => l.group === g.id)
              .map((l) => (
                <button
                  key={l.ch}
                  onClick={() => {
                    setSel(l);
                    speak(l.word);
                  }}
                  className={`w-16 h-16 rounded-xl text-3xl font-bold border-2 ${sel.ch === l.ch ? "border-emerald-500" : "border-transparent"} ${p.learned.includes(l.ch) ? "bg-emerald-100 dark:bg-emerald-900" : "bg-white dark:bg-slate-800"}`}
                >
                  {l.ch}
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
function Quiz() {
  const p = useProgress();
  const [qs, setQs] = useState(() => mk(p.learned));
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState("");
  const [end, setEnd] = useState(false);
  function mk(learned: string[]) {
    const pool =
      learned.length >= 4
        ? letters.filter((l) => learned.includes(l.ch))
        : letters;
    return shuffle(pool)
      .slice(0, 8)
      .map((l, n) => {
        const audio = n % 2 == 1 && !"ㅐㅔㅒㅖㅙㅚㅞ".includes(l.ch);
        return {
          l,
          audio,
          opts: shuffle([
            l,
            ...shuffle(pool.filter((x) => x !== l)).slice(0, 3),
          ]),
        };
      });
  }
  const q = qs[i];
  const pick = (o: Letter) => {
    if (fb) return;
    const ok = o === q.l;
    setFb(ok ? "✅ Correct!" : "❌ It was " + q.l.ch + " (" + q.l.rom + ")");
    const s = score + (ok ? 1 : 0);
    setScore(s);
    setTimeout(() => {
      setFb("");
      if (i + 1 >= qs.length) {
        recordQuiz(s, qs.length);
        if (s / qs.length >= 0.7) award("quiz:hangul-first-pass", 10);
        setEnd(true);
      } else setI(i + 1);
    }, 900);
  };
  if (end)
    return (
      <div className="card text-center space-y-3">
        <h2 className="text-2xl font-black">
          {score}/{qs.length}
        </h2>
        <p>
          {score / qs.length >= 0.7
            ? "Passed! (+10 XP the first time)"
            : "Keep practising — you need 70% to pass."}
        </p>
        <button
          className="btn"
          onClick={() => {
            setQs(mk(p.learned));
            setI(0);
            setScore(0);
            setEnd(false);
          }}
        >
          Try again
        </button>
      </div>
    );
  return (
    <div className="card text-center space-y-4">
      <p className="text-sm opacity-70">
        Question {i + 1}/{qs.length}
      </p>
      {q.audio ? (
        <>
          <p>Listen and choose the letter</p>
          <button className="btn" onClick={() => speak(q.l.word)}>
            <Volume2 />
          </button>
        </>
      ) : (
        <>
          <p>What sound is this?</p>
          <div className="text-8xl font-black text-emerald-600">{q.l.ch}</div>
        </>
      )}
      <div className="grid grid-cols-2 gap-3">
        {q.opts.map((o) => (
          <button key={o.ch} className="btn2 text-2xl" onClick={() => pick(o)}>
            {q.audio ? o.ch : o.rom}
          </button>
        ))}
      </div>
      <p className="h-6">{fb}</p>
    </div>
  );
}
function Builder() {
  const cons = letters
    .filter((l) => l.group !== "vowels")
    .map((l) => l.ch)
    .filter((c) => "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ".includes(c));
  const vows = letters
    .filter((l) => l.group !== "consonants" && l.group !== "double")
    .map((l) => l.ch);
  const [c, setC] = useState("ㅎ");
  const [v, setV] = useState("ㅏ");
  const [f, setF] = useState(0);
  const rm = (ch: string) =>
    ch === "ㅇ"
      ? ""
      : (letters.find((l) => l.ch === ch)?.rom.split("/")[0] ?? "");
  const fin = finals.find((x) => x.idx === f);
  const s = compose(c, v, f);
  const Row = ({
    a,
    cur,
    on,
  }: {
    a: string[];
    cur: string;
    on: (x: string) => void;
  }) => (
    <div className="flex flex-wrap gap-2 justify-center">
      {a.map((x) => (
        <button
          key={x}
          onClick={() => on(x)}
          className={`w-12 h-12 rounded-xl text-2xl border-2 ${cur === x ? "border-emerald-500 bg-emerald-100 dark:bg-emerald-900" : "border-slate-200 dark:border-slate-600"}`}
        >
          {x}
        </button>
      ))}
    </div>
  );
  return (
    <div className="card space-y-4 text-center">
      <h2 className="font-bold text-lg">Syllable Builder</h2>
      <div className="text-xl">
        {c} + {v}
        {fin && " + " + fin.ch} =
      </div>
      <button
        className="text-9xl font-black text-emerald-600"
        onClick={() => speak(s)}
      >
        {s}
      </button>
      <p>
        Sounds like:{" "}
        <b>
          {rm(c) +
            (letters.find((l) => l.ch === v)?.rom ?? "") +
            (fin ? fin.rom : "")}
        </b>{" "}
        (tap to hear)
      </p>
      <p className="text-sm opacity-70">1. Starting consonant</p>
      <Row a={cons} cur={c} on={setC} />
      <p className="text-sm opacity-70">2. Vowel</p>
      <Row a={vows} cur={v} on={setV} />
      <p className="text-sm opacity-70">
        3. Final consonant (batchim, optional)
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          className={`btn2 ${!f && "!bg-emerald-100"}`}
          onClick={() => setF(0)}
        >
          none
        </button>
        {finals.map((x) => (
          <button
            key={x.ch}
            className={`w-12 h-12 rounded-xl text-2xl border-2 ${f === x.idx ? "border-emerald-500 bg-emerald-100 dark:bg-emerald-900" : "border-slate-200 dark:border-slate-600"}`}
            onClick={() => setF(x.idx)}
          >
            {x.ch}
          </button>
        ))}
      </div>
    </div>
  );
}
export default function Hangul() {
  const [tab, setTab] = useState(0);
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">Hangul Academy</h1>
      <div className="flex gap-2">
        {["Letters", "Quiz", "Syllable Builder"].map((t, i) => (
          <button
            key={t}
            className={i === tab ? "btn" : "btn2"}
            onClick={() => setTab(i)}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === 0 ? <Chart /> : tab === 1 ? <Quiz /> : <Builder />}
    </div>
  );
}
