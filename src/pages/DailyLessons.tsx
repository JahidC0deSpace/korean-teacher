import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { dailyAnswers } from "../data/dailyAnswers";
import { award, recordQuiz, useProgress } from "../services/progressStorage";
import { speak } from "../services/speech";

// Every .json file in src/data/daily becomes a day automatically.
const files = import.meta.glob("../data/daily/*.json", {
  eager: true,
  import: "default",
}) as Record<string, any>;
const days = Object.values(files)
  .map((raw) => {
    const d = raw.entries
      ? { ...raw.entries[0], ...raw.entries[0].lesson }
      : { ...raw };
    delete d.lesson;
    return { n: Number(d.lesson_number), d };
  })
  .sort((a, b) => a.n - b.n);

const HIDDEN = [
  "id",
  "file",
  "series",
  "title",
  "level",
  "lesson_number",
  "estimated_duration",
  "mini_quiz",
  "knowledge_check",
];
const label = (k: string) =>
  k.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

function Text({ v }: { v: unknown }) {
  const s = String(v);
  const korean = s.match(/[ㄱ-ㅣ가-힣][ㄱ-ㅣ가-힣 .?!]*/g);
  if (!korean || s.length > 40) return <>{s}</>;
  return (
    <button
      className="text-left hover:text-emerald-600"
      onClick={() => speak(korean.join(" "))}
    >
      {s} 🔊
    </button>
  );
}

function show(v: any): ReactNode {
  if (v === null || typeof v !== "object") return <Text v={v} />;
  if (Array.isArray(v)) {
    const flat = v.every(
      (x) =>
        x &&
        typeof x === "object" &&
        !Array.isArray(x) &&
        Object.values(x).every((y) => typeof y !== "object"),
    );
    const keys = flat
      ? [...new Set<string>(v.flatMap((x) => Object.keys(x)))]
      : [];
    if (flat && !keys.includes("answer"))
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                {keys.map((k) => (
                  <th key={k} className="text-left p-2">
                    {label(k)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {v.map((x, i) => (
                <tr
                  key={i}
                  className="border-t border-slate-200 dark:border-slate-700"
                >
                  {keys.map((k) => (
                    <td key={k} className="p-2 align-top">
                      {x[k] !== undefined && <Text v={x[k]} />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    return (
      <ul className="list-disc pl-5 space-y-2">
        {v.map((x, i) => (
          <li key={i}>{show(x)}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="space-y-2">
      {Object.entries(v).map(([k, x]) =>
        k === "answer" ? (
          <details key={k}>
            <summary className="cursor-pointer text-emerald-600">
              Show answer
            </summary>
            {show(x)}
          </details>
        ) : (
          <div key={k}>
            <b>{label(k)}: </b>
            {show(x)}
          </div>
        ),
      )}
    </div>
  );
}

export default function DailyLessons() {
  const p = useProgress();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">Daily Korean Lessons</h1>
      {days.map(({ n, d }) => (
        <Link
          key={n}
          to={"/daily/" + n}
          className="card flex items-center justify-between hover:border-emerald-400"
        >
          <div>
            <div className="text-xs opacity-60">Day {n}</div>
            <div className="font-bold">{d.title}</div>
          </div>
          {p.awarded.includes("daily:" + n) && (
            <CheckCircle2 className="text-emerald-500 shrink-0" />
          )}
        </Link>
      ))}
    </div>
  );
}

export function DailyLessonPage() {
  const n = Number(useParams().n);
  const [ans, setAns] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  useEffect(() => {
    setAns([]);
    setDone(false);
    window.scrollTo(0, 0);
  }, [n]);
  const i = days.findIndex((x) => x.n === n);
  if (i < 0) return <p>Lesson not found.</p>;
  const d = days[i].d;
  const quiz: any[] = d.mini_quiz || d.knowledge_check || [];
  const key = quiz.map((q, j) => q.answer ?? dailyAnswers[n]?.[j]);
  const graded = quiz.length > 0 && key.every((a) => a !== undefined);
  const score = key.filter((a, j) => ans[j] === a).length;
  const submit = () => {
    setDone(true);
    recordQuiz(score, quiz.length);
    if (score / quiz.length >= 0.7) award("daily:" + n, 20);
  };
  return (
    <div className="space-y-4">
      <Link to="/daily" className="text-emerald-600">
        ← All days
      </Link>
      <h1 className="text-2xl font-black">
        Day {n}: {d.title}
      </h1>
      {Object.entries(d)
        .filter(([k]) => !HIDDEN.includes(k))
        .map(([k, v]) => (
          <section key={k} className="card">
            <h2 className="font-bold text-lg mb-2">{label(k)}</h2>
            {show(v)}
          </section>
        ))}
      {quiz.length > 0 && (
        <section className="card space-y-4">
          <h2 className="font-bold text-lg">Quiz</h2>
          {quiz.map((q, j) => (
            <div key={j} className="space-y-2">
              <p>
                {j + 1}. {q.question}
              </p>
              {q.options.map((o: string, m: number) => (
                <button
                  key={m}
                  disabled={done}
                  onClick={() =>
                    setAns((a) => {
                      const c = [...a];
                      c[j] = m;
                      return c;
                    })
                  }
                  className={
                    "btn2 block w-full text-left " +
                    (done && key[j] === m
                      ? "bg-emerald-200 dark:bg-emerald-800"
                      : ans[j] === m
                        ? done
                          ? "bg-red-200 dark:bg-red-900"
                          : "bg-emerald-100 dark:bg-emerald-900"
                        : "")
                  }
                >
                  {o}
                </button>
              ))}
            </div>
          ))}
          {!graded ? (
            <p>No answer key for this day yet.</p>
          ) : done ? (
            <p className="font-bold">
              Score: {score}/{quiz.length}.{" "}
              <button
                className="btn2"
                onClick={() => {
                  setAns([]);
                  setDone(false);
                }}
              >
                Retry
              </button>
            </p>
          ) : (
            <button
              className="btn"
              disabled={quiz.some((_, j) => ans[j] === undefined)}
              onClick={submit}
            >
              Check answers
            </button>
          )}
        </section>
      )}
      <div className="flex justify-between">
        {days[i - 1] ? (
          <Link className="btn2" to={"/daily/" + days[i - 1].n}>
            ← Previous
          </Link>
        ) : (
          <span />
        )}
        {days[i + 1] && (
          <Link className="btn" to={"/daily/" + days[i + 1].n}>
            Next day →
          </Link>
        )}
      </div>
    </div>
  );
}
