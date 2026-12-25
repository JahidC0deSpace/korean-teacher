import { useState } from "react";
import { Volume2 } from "lucide-react";
import { words } from "../data/vocab";
import { lessons } from "../data/lessons";
import { letters } from "../data/hangul";
import {
  award,
  dayStr,
  review,
  useProgress,
} from "../services/progressStorage";
import { speak } from "../services/speech";
interface Item {
  id: string;
  front: string;
  back: string;
  say: string;
}
const REV = [
  "hangul-sounds",
  "sound-linking",
  "nasalization-tensification",
  "liquidization",
  "palatalization-h",
  "wants-connectors",
  "modifiers-clauses",
  "irregular-verbs",
  "numbers",
  "communication-patterns",
  "casual-speech",
  "reported-speech",
  "nominalizers-reasoning",
  "passive-causative",
  "formal-writing",
  "idioms-slang",
  "topik2-patterns",
];
const say = (s: string) => s.split("→").pop()!.replace(/·/g, " ").trim();
export default function Revision() {
  const p = useProgress();
  const t = dayStr();
  const raw: Item[] = [
    ...words.map((w) => ({
      id: w.ko,
      front: w.ko,
      back: `${w.rom} — ${w.en} · ${w.bn}`,
      say: w.ko,
    })),
    ...lessons
      .filter(
        (l) =>
          p.done.includes(l.id) &&
          (l.id.startsWith("grammar") || REV.includes(l.id)),
      )
      .flatMap((l) =>
        l.ex.map((e) => ({
          id: "g:" + e[0],
          front: e[0],
          back: e[1],
          say: say(e[0]),
        })),
      ),
    ...letters
      .filter((l) => p.learned.includes(l.ch))
      .map((l) => ({
        id: "letter:" + l.ch,
        front: l.ch,
        back: `${l.rom} ${l.ipa} — ${l.word} (${l.wEn})`,
        say: l.word,
      })),
  ];
  const seen = new Set<string>();
  const all = raw.filter((i) => {
    if (seen.has(i.id)) return false;
    seen.add(i.id);
    return true;
  });
  const due = all.filter((i) => p.sm2[i.id] && p.sm2[i.id].due <= t);
  const newL = all
    .filter(
      (i) =>
        (i.id.startsWith("letter:") || i.id.startsWith("g:")) && !p.sm2[i.id],
    )
    .slice(0, 5);
  const [q, setQ] = useState<Item[] | null>(null);
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0);
  const sched = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const s = dayStr(d);
    return [
      i ? s : "Today",
      Object.values(p.sm2).filter((c: any) => (i ? c.due === s : c.due <= s))
        .length,
    ];
  });
  const go = (g: number) => {
    const c = q![0];
    review(c.id, g);
    const r = g < 3 ? [...q!.slice(1), c] : q!.slice(1);
    if (!r.length) award("revision:" + t, 10);
    setQ(r);
    setShow(false);
  };
  const c = q?.[0];
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">Daily Revision</h1>
      {!q && (
        <>
          <div className="card space-y-2">
            <p>
              <b>{due.length}</b> items due · <b>{newL.length}</b> new items to
              start reviewing
            </p>
            <button
              className="btn"
              disabled={!due.length && !newL.length}
              onClick={() => {
                const x = [...due, ...newL];
                setQ(x);
                setN(x.length);
              }}
            >
              {due.length + newL.length
                ? "Start revision (+10 XP daily)"
                : "Nothing due 🎉"}
            </button>
          </div>
          <div className="card">
            <h2 className="font-bold mb-2">Schedule (next 7 days)</h2>
            {sched.map(([d, c]) => (
              <div
                key={d as string}
                className="flex justify-between border-b border-slate-100 dark:border-slate-700 py-1"
              >
                <span>{d}</span>
                <b>{c}</b>
              </div>
            ))}
          </div>
        </>
      )}
      {q && !c && (
        <div className="card">
          <p className="text-xl font-bold">Revision complete! 🎉</p>
          <button className="btn mt-2" onClick={() => setQ(null)}>
            Back
          </button>
        </div>
      )}
      {c && (
        <div className="card text-center space-y-3">
          <p className="text-sm opacity-60">
            {q!.length} left of {n}
          </p>
          <div className="text-5xl md:text-7xl font-black text-emerald-600 break-words">
            {c.front}
          </div>
          <button
            aria-label="Play"
            className="btn2"
            onClick={() => speak(c.say)}
          >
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
              <p className="text-lg">{c.back}</p>
              <div className="flex gap-2 justify-center">
                {[
                  ["Again", 1],
                  ["Hard", 3],
                  ["Good", 4],
                  ["Easy", 5],
                ].map(([l, g]) => (
                  <button
                    key={l}
                    className="btn2"
                    onClick={() => go(g as number)}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
