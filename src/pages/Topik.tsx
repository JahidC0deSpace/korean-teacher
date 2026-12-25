import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { topik, topik2 } from "../data/topik";
import {
  logAnswer,
  award,
  dayStr,
  recordQuiz,
} from "../services/progressStorage";
import { speak } from "../services/speech";
const lim = (l: number) =>
  Math.max(600, (l === 1 ? topik : topik2).length * 50);
export default function Topik() {
  const [lvl, setLvl] = useState(1);
  const [ans, setAns] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [timed, setTimed] = useState(false);
  const [started, setStarted] = useState(false);
  const [left, setLeft] = useState(lim(1));
  const set = lvl === 1 ? topik : topik2;
  const LIMIT = lim(lvl);
  const score = set.filter((q, i) => ans[i] === q.a).length;
  const pass = score / set.length >= 0.7;
  const submit = () => {
    if (done) return;
    setDone(true);
    set.forEach((q, i) =>
      logAnswer(
        "topik:" + (lvl === 2 ? "ii-" : "") + (q.say ? "listening" : "reading"),
        q.say ? "listening" : "grammar",
        ans[i] === q.a,
        q.q,
        q.o[ans[i]],
        q.o[q.a],
        q.why,
      ),
    );
    recordQuiz(score, set.length);
    if (pass) {
      const d = new Date();
      d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
      award((lvl === 2 ? "weekly2:" : "weekly:") + dayStr(d), 30);
    }
  };
  const ref = useRef(submit);
  ref.current = submit;
  useEffect(() => {
    if (!timed || !started || done) return;
    if (left <= 0) {
      ref.current();
      return;
    }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [timed, started, done, left]);
  const reset = (t: boolean, l: number) => {
    setAns([]);
    setDone(false);
    setLeft(lim(l));
    setStarted(false);
    setTimed(t);
    setLvl(l);
    window.scrollTo(0, 0);
  };
  const running = timed && started && !done;
  const show = !timed || started;
  const mm = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">
        TOPIK {lvl === 1 ? "I" : "II"} Practice
      </h1>
      <p className="opacity-70 text-sm">
        A {set.length}-question practice set in TOPIK style (
        {lvl === 1
          ? "grammar, vocabulary, listening"
          : "intermediate grammar, reading, listening"}
        ). Passing (70%+) completes the weekly assessment (+30 XP, once a week
        per level). This is practice, not an official exam; get real past papers
        from the official TOPIK website.
      </p>
      <div className="flex gap-2 flex-wrap items-center">
        <button
          className={lvl === 1 ? "btn" : "btn2"}
          disabled={running}
          onClick={() => reset(timed, 1)}
        >
          TOPIK I
        </button>
        <button
          className={lvl === 2 ? "btn" : "btn2"}
          disabled={running}
          onClick={() => reset(timed, 2)}
        >
          TOPIK II
        </button>
      </div>
      <div className="flex gap-2 flex-wrap items-center">
        <button
          className={!timed ? "btn" : "btn2"}
          disabled={running}
          onClick={() => reset(false, lvl)}
        >
          Practice
        </button>
        <button
          className={timed ? "btn" : "btn2"}
          disabled={running}
          onClick={() => reset(true, lvl)}
        >
          Timed mock ({Math.round(LIMIT / 60)} min)
        </button>
        {running && <b className="text-xl">⏱ {mm}</b>}
      </div>
      {timed && !started && (
        <div className="card space-y-2">
          <p>
            You have {Math.round(LIMIT / 60)} minutes for {set.length}{" "}
            questions. When time runs out, the test is submitted and unanswered
            questions count as wrong.
          </p>
          <button className="btn" onClick={() => setStarted(true)}>
            Start
          </button>
        </div>
      )}
      {show &&
        set.map((q, i) => (
          <div key={i} className="card space-y-2">
            <p className="font-semibold">
              {i + 1}. {q.q}
            </p>
            {q.say && (
              <button
                className="btn2 inline-flex gap-2"
                onClick={() => speak(q.say!)}
              >
                <Volume2 size={18} />
                Play
              </button>
            )}
            <div className="flex gap-2 flex-wrap">
              {q.o.map((o, oi) => (
                <button
                  key={oi}
                  disabled={done}
                  onClick={() => {
                    const a = [...ans];
                    a[i] = oi;
                    setAns(a);
                  }}
                  className={`btn2 ${ans[i] === oi ? "!bg-emerald-100 dark:!bg-emerald-900" : ""} ${done && oi === q.a ? "!border-emerald-500" : ""}`}
                >
                  {o}
                </button>
              ))}
            </div>
            {done && (
              <p className="text-sm">
                {ans[i] === q.a ? "✅" : "❌"} {q.why}
              </p>
            )}
          </div>
        ))}
      {show &&
        (!done ? (
          <button
            className="btn"
            disabled={
              !timed && ans.filter((x) => x !== undefined).length < set.length
            }
            onClick={submit}
          >
            Submit test
          </button>
        ) : (
          <div className="card">
            <p className="text-xl font-bold">
              {score}/{set.length}{" "}
              {pass ? "— Passed! 🎉" : "— Review the explanations and retry."}
            </p>
            <button className="btn mt-2" onClick={() => reset(timed, lvl)}>
              Retake
            </button>
          </div>
        ))}
    </div>
  );
}
