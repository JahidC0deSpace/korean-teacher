import { useState } from "react";
import { Volume2 } from "lucide-react";
import { words, Word } from "../data/vocab";
import {
  award,
  dayStr,
  review,
  useProgress,
} from "../services/progressStorage";
import { speak } from "../services/speech";
export default function Vocab() {
  const p = useProgress();
  const due = words.filter((w) => p.sm2[w.ko] && p.sm2[w.ko].due <= dayStr());
  const [nw, setNw] = useState(8);
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(words.map((w) => w.cat)))];
  const fresh = words
    .filter((w) => !p.sm2[w.ko] && (cat === "All" || w.cat === cat))
    .slice(0, nw);
  const [queue, setQueue] = useState<Word[] | null>(null);
  const [show, setShow] = useState(false);
  const [total, setTotal] = useState(0);
  const hard = words.filter((w) => p.sm2[w.ko]?.lapses > 0);
  const start = () => {
    const q = [...due, ...fresh];
    setQueue(q);
    setTotal(q.length);
    setShow(false);
  };
  const grade = (q: number) => {
    const w = queue![0];
    review(w.ko, q);
    const rest = q < 3 ? [...queue!.slice(1), w] : queue!.slice(1);
    if (!rest.length) {
      award("vocab-session:" + dayStr(), 5);
      award("revision:" + dayStr(), 10);
    }
    setQueue(rest);
    setShow(false);
  };
  const w = queue?.[0];
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">Vocabulary</h1>
      {!queue && (
        <div className="card space-y-2">
          <p>
            <b>{due.length}</b> due for revision · <b>{fresh.length}</b> new
            words · <b>{hard.length}</b> difficult ·{" "}
            {words.filter((w) => p.sm2[w.ko]).length}/{words.length} studied
          </p>
          <div className="flex gap-2 flex-wrap text-sm">
            {cats.map((c) => (
              <button
                key={c}
                className={cat === c ? "btn" : "btn2"}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex gap-2 items-center flex-wrap text-sm">
            New words per session:
            {[5, 8, 15, 25].map((n) => (
              <button
                key={n}
                className={nw === n ? "btn" : "btn2"}
                onClick={() => setNw(n)}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            className="btn"
            disabled={!due.length && !fresh.length}
            onClick={start}
          >
            {due.length || fresh.length
              ? "Start session"
              : "All done for today ✅"}
          </button>
        </div>
      )}
      {queue && !w && (
        <div className="card">
          <p className="text-xl font-bold">Session complete! 🎉</p>
          <p>+5 XP session and +10 XP daily revision (once per day).</p>
          <button className="btn mt-2" onClick={() => setQueue(null)}>
            Back
          </button>
        </div>
      )}
      {w && (
        <div className="card text-center space-y-3">
          <p className="text-sm opacity-60">
            {w.cat} · {queue!.length} left of {total}
          </p>
          <div className="text-6xl font-black text-emerald-600">{w.ko}</div>
          <button className="btn2" onClick={() => speak(w.ko)}>
            <Volume2 size={18} />
          </button>
          {!show ? (
            <div>
              <button className="btn" onClick={() => setShow(true)}>
                Show answer
              </button>
            </div>
          ) : (
            <>
              <p className="text-xl">
                {w.rom} — <b>{w.en}</b> · {w.bn}
              </p>
              <p>
                {w.ex}{" "}
                <button
                  onClick={() => speak(w.ex)}
                  className="text-emerald-600"
                >
                  🔊
                </button>
                <br />
                <span className="opacity-70">{w.exEn}</span>
              </p>
              <div className="flex gap-2 justify-center flex-wrap">
                {[
                  ["Again", 1],
                  ["Hard", 3],
                  ["Good", 4],
                  ["Easy", 5],
                ].map(([l, q]) => (
                  <button
                    key={l}
                    className="btn2"
                    onClick={() => grade(q as number)}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
      {!queue && hard.length > 0 && (
        <div className="card">
          <b>Difficult words:</b>{" "}
          {hard.map((h) => h.ko + " (" + h.en + ")").join(", ")}
        </div>
      )}
    </div>
  );
}
