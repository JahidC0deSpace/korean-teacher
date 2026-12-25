import { Link } from "react-router-dom";
import { Flame, Star, BookOpen, Target } from "lucide-react";
import {
  dayStr,
  level,
  streak,
  useProgress,
} from "../services/progressStorage";
import { lessons } from "../data/lessons";
import { groups, letters } from "../data/hangul";
export default function Dashboard() {
  const p = useProgress();
  const next: any =
    groups.find((g) => !p.done.includes(g.id)) ||
    lessons.find((l) => !p.done.includes(l.id));
  const tot = p.quiz.reduce((a, q) => [a[0] + q.score, a[1] + q.total], [0, 0]);
  const stat = [
    [Star, "Total XP", p.xp + " (Level " + level(p.xp) + ")"],
    [Flame, "Day streak", streak(p.days)],
    [BookOpen, "Letters learned", p.learned.length + " / " + letters.length],
    [
      Target,
      "Quiz accuracy",
      tot[1] ? Math.round((100 * tot[0]) / tot[1]) + "%" : "—",
    ],
  ] as const;
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">
        {p.learned.length ? "Welcome back! 안녕하세요" : "Welcome! 안녕하세요"}
      </h1>
      <div className="card">
        <div className="text-sm opacity-70">Current level</div>
        <div className="text-xl font-bold">
          {p.learned.length >= letters.length
            ? "Level 2+ · Lessons & Grammar"
            : "Level 1 · Basic Hangul"}
        </div>
        <div className="mt-2 h-3 rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-3 rounded-full bg-emerald-500 transition-all duration-700"
            style={{
              width:
                Math.min(100, (100 * p.learned.length) / letters.length) + "%",
            }}
          />
        </div>
        <p className="mt-3">
          {next ? (
            <>
              Next lesson: <b>{next.title}</b>
            </>
          ) : (
            "All Hangul lessons complete! More modules are coming."
          )}
        </p>
        <Link
          to={next && next.level ? "/lessons/" + next.id : "/hangul"}
          className="btn inline-block mt-3"
        >
          {p.learned.length ? "Continue learning" : "Start learning"}
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stat.map(([I, l, v]) => (
          <div key={l} className="card">
            <I className="text-emerald-500" />
            <div className="text-sm opacity-70 mt-1">{l}</div>
            <div className="text-xl font-black">{v}</div>
          </div>
        ))}
      </div>
      <div className="card">
        Daily goal: study today{" "}
        {p.days.includes(dayStr()) ? "✅ done" : "⬜ not yet"} · Lessons
        completed: {p.done.length}/{groups.length + lessons.length} · Quizzes
        taken: {p.quiz.length} · Vocabulary due:{" "}
        {Object.values(p.sm2).filter((c: any) => c.due <= dayStr()).length}
      </div>
    </div>
  );
}
