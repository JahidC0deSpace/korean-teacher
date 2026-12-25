import { Progress, streak } from "./progressStorage";
import { letters } from "../data/hangul";
import { words } from "../data/vocab";
import { lessons } from "../data/lessons";
export const badges: {
  id: string;
  icon: string;
  title: string;
  desc: string;
  ok: (p: Progress) => boolean;
}[] = [
  {
    id: "first",
    icon: "🌱",
    title: "First Letter",
    desc: "Learn your first Hangul letter",
    ok: (p) => p.learned.length >= 1,
  },
  {
    id: "hangul",
    icon: "🔤",
    title: "Hangul Master",
    desc: "Learn all " + letters.length + " letters",
    ok: (p) => p.learned.length >= letters.length,
  },
  {
    id: "s3",
    icon: "🔥",
    title: "3-Day Streak",
    desc: "Study 3 days in a row",
    ok: (p) => streak(p.days) >= 3,
  },
  {
    id: "s7",
    icon: "🏆",
    title: "7-Day Streak",
    desc: "Study 7 days in a row",
    ok: (p) => streak(p.days) >= 7,
  },
  {
    id: "s30",
    icon: "🚀",
    title: "30-Day Streak",
    desc: "Study 30 days in a row",
    ok: (p) => streak(p.days) >= 30,
  },
  {
    id: "xp100",
    icon: "⭐",
    title: "100 XP",
    desc: "Earn 100 XP",
    ok: (p) => p.xp >= 100,
  },
  {
    id: "xp500",
    icon: "🌟",
    title: "500 XP",
    desc: "Earn 500 XP",
    ok: (p) => p.xp >= 500,
  },
  {
    id: "xp1000",
    icon: "💫",
    title: "1000 XP",
    desc: "Earn 1000 XP",
    ok: (p) => p.xp >= 1000,
  },
  {
    id: "ace",
    icon: "🎯",
    title: "Quiz Ace",
    desc: "Score 100% on a quiz",
    ok: (p) => p.quiz.some((q) => q.total >= 3 && q.score === q.total),
  },
  {
    id: "lessons",
    icon: "📘",
    title: "Lesson Finisher",
    desc: "Complete 5 lessons",
    ok: (p) => p.done.length >= 5,
  },
  {
    id: "alllessons",
    icon: "📚",
    title: "Scholar",
    desc: "Complete all " + lessons.length + " lessons",
    ok: (p) => lessons.every((l) => p.done.includes(l.id)),
  },
  {
    id: "words",
    icon: "🗂️",
    title: "Word Collector",
    desc: "Review 10 vocabulary items",
    ok: (p) => Object.keys(p.sm2).length >= 10,
  },
  {
    id: "words50",
    icon: "📖",
    title: "Word Hunter",
    desc: "Study 50 vocabulary words",
    ok: (p) => words.filter((w) => p.sm2[w.ko]).length >= 50,
  },
  {
    id: "words100",
    icon: "🏅",
    title: "Vocabulary Pro",
    desc: "Study 100 vocabulary words",
    ok: (p) => words.filter((w) => p.sm2[w.ko]).length >= 100,
  },
  {
    id: "talk",
    icon: "💬",
    title: "Conversationalist",
    desc: "Finish a role-play or café scene",
    ok: (p) =>
      p.awarded.some(
        (a) => a.startsWith("conversation:") || a.startsWith("role:"),
      ),
  },
  {
    id: "voice",
    icon: "🎙️",
    title: "Shadow Speaker",
    desc: "Record a shadowing practice",
    ok: (p) => p.awarded.some((a) => a.startsWith("shadow:")),
  },
  {
    id: "writer",
    icon: "✍️",
    title: "Writer",
    desc: "Save a writing sample",
    ok: (p) => p.writing.length >= 1,
  },
  {
    id: "reader",
    icon: "📰",
    title: "Reader",
    desc: "Get full marks on a reading text",
    ok: (p) => p.awarded.some((a) => a.startsWith("reading:")),
  },
  {
    id: "review",
    icon: "🔁",
    title: "Reviewer",
    desc: "Complete Daily Revision 5 times",
    ok: (p) => p.awarded.filter((a) => a.startsWith("revision:")).length >= 5,
  },
  {
    id: "topik",
    icon: "🎓",
    title: "TOPIK Starter",
    desc: "Pass a TOPIK practice test",
    ok: (p) => p.awarded.some((a) => a.startsWith("weekly:")),
  },
];
