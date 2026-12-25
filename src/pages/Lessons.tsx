import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Volume2, CheckCircle2 } from "lucide-react";
import { lessons } from "../data/lessons";
import {
  logAnswer,
  award,
  completeLesson,
  recordQuiz,
  useProgress,
} from "../services/progressStorage";
import { speak } from "../services/speech";
export default function Lessons() {
  const p = useProgress();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">Lessons</h1>
      <p className="opacity-70">
        Complete the Hangul lessons first, then continue here in order.
      </p>
      {lessons.map((l) => (
        <Link
          key={l.id}
          to={"/lessons/" + l.id}
          className="card flex items-center justify-between hover:border-emerald-400"
        >
          <div>
            <div className="text-xs opacity-60">Level {l.level}</div>
            <div className="font-bold text-lg">{l.title}</div>
          </div>
          {p.done.includes(l.id) && (
            <CheckCircle2 className="text-emerald-500" />
          )}
        </Link>
      ))}
    </div>
  );
}
export function LessonPage() {
  const { id } = useParams();
  const l = lessons.find((x) => x.id === id);
  const p = useProgress();
  const [ans, setAns] = useState<number[]>([]);
  const [sub, setSub] = useState(false);
  useEffect(() => {
    setAns([]);
    setSub(false);
    window.scrollTo(0, 0);
  }, [id]);
  if (!l) return <p>Lesson not found.</p>;
  const nx = lessons[lessons.findIndex((x) => x.id === l.id) + 1];
  const score = l.quiz.filter((q, i) => ans[i] === q.a).length;
  const pass = score / l.quiz.length >= 0.7;
  const say = (k: string) =>
    speak(k.split("→").pop()!.replace(/·/g, " ").trim());
  const submit = () => {
    setSub(true);
    l.quiz.forEach((q, i) =>
      logAnswer(
        "lesson:" + l.id,
        l.id === "numbers" || l.id === "idioms-slang"
          ? "vocabulary"
          : l.id.startsWith("grammar") || l.level >= 8
            ? "grammar"
            : "spelling",
        ans[i] === q.a,
        q.q,
        q.o[ans[i]],
        q.o[q.a],
        l.title,
      ),
    );
    recordQuiz(score, l.quiz.length);
    if (pass) {
      award("quiz:" + l.id, 10);
      completeLesson(l.id);
    }
  };
  return (
    <div className="space-y-5">
      <Link to="/lessons" className="text-emerald-600">
        ← All lessons
      </Link>
      <h1 className="text-3xl font-black">{l.title}</h1>
      <div className="card space-y-3">
        {l.intro.map((t, i) => (
          <p key={i} className="whitespace-pre-line">
            {t}
          </p>
        ))}
      </div>
      <div className="card">
        <h2 className="font-bold mb-2">Examples (tap to listen)</h2>
        {l.ex.map(([k, d], i) => (
          <button
            key={i}
            onClick={() => say(k)}
            className="w-full flex items-center gap-3 py-2 border-b border-slate-100 dark:border-slate-700 text-left"
          >
            <Volume2 size={16} className="text-emerald-500 shrink-0" />
            <span className="text-2xl w-48 shrink-0">{k}</span>
            <span className="opacity-80">{d}</span>
          </button>
        ))}
      </div>
      <div className="card space-y-4">
        <h2 className="font-bold">Quiz</h2>
        {l.quiz.map((q, qi) => (
          <div key={qi}>
            <p className="font-semibold">
              {qi + 1}. {q.q}
            </p>
            <div className="flex gap-2 flex-wrap mt-1">
              {q.o.map((o, oi) => (
                <button
                  key={oi}
                  disabled={sub}
                  onClick={() => {
                    const a = [...ans];
                    a[qi] = oi;
                    setAns(a);
                  }}
                  className={`btn2 ${ans[qi] === oi ? "!bg-emerald-100 dark:!bg-emerald-900" : ""} ${sub && oi === q.a ? "!border-emerald-500" : ""}`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        ))}
        {!sub ? (
          <button
            className="btn"
            disabled={ans.filter((x) => x !== undefined).length < l.quiz.length}
            onClick={submit}
          >
            Submit
          </button>
        ) : (
          <div>
            <p className="font-bold">
              {score}/{l.quiz.length}{" "}
              {pass ? "— Lesson complete! 🎉" : "— Review and try again."}
            </p>
            <button
              className="btn2 mt-2"
              onClick={() => {
                setSub(false);
                setAns([]);
              }}
            >
              Retry
            </button>
            {pass && nx && (
              <Link
                to={"/lessons/" + nx.id}
                className="btn inline-block mt-2 ml-2"
              >
                Next: {nx.title} →
              </Link>
            )}
            {p.done.includes(l.id) && pass && (
              <p className="text-sm opacity-70 mt-1">
                XP is awarded once per lesson.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
