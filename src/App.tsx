import { useEffect } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import {
  Home,
  Languages,
  Settings as Cog,
  Moon,
  Sun,
  BookOpen,
  Layers,
  Mic,
  RefreshCw,
  Award,
  GraduationCap,
  PenTool,
  Ear,
  Puzzle,
  MessagesSquare,
  BookText,
  NotebookPen,
  BarChart3,
  Globe,
  Map,
  Calculator,
  FileText,
  Bot,
  CalendarCheck,
  CalendarDays,
} from "lucide-react";
import { addTime, setDark, useProgress } from "./services/progressStorage";
import Dashboard from "./pages/Dashboard";
import Hangul from "./pages/Hangul";
import Lessons, { LessonPage } from "./pages/Lessons";
import DailyLessons, { DailyLessonPage } from "./pages/DailyLessons";
import Vocab from "./pages/Vocab";
import Speak from "./pages/Speak";
import Revision from "./pages/Revision";
import Badges from "./pages/Badges";
import Topik from "./pages/Topik";
import {
  Writing,
  Pron,
  Dictation,
  Sentences,
  Roleplay,
  Reading,
  Mistakes,
  Analytics,
  Bangla,
} from "./pages/More";
import {
  Path,
  Conjugator,
  Reader,
  WritingStudio,
  Tutor,
  Planner,
} from "./pages/Plus";
import Settings from "./pages/Settings";
const nav = [
  ["/", Home, "Dashboard"],
  ["/path", Map, "Learning Path"],
  ["/planner", CalendarCheck, "Study Planner"],
  ["/hangul", Languages, "Hangul Academy"],
  ["/lessons", BookOpen, "Lessons"],
  ["/daily", CalendarDays, "Daily Lessons"],
  ["/vocab", Layers, "Vocabulary"],
  ["/conjugator", Calculator, "Conjugator"],
  ["/reader", FileText, "Immersion Reader"],
  ["/studio", PenTool, "Writing Studio"],
  ["/tutor", Bot, "AI Tutor"],
  ["/writing", PenTool, "Handwriting"],
  ["/pronunciation", Ear, "Pronunciation Lab"],
  ["/dictation", Ear, "Dictation"],
  ["/sentences", Puzzle, "Sentences"],
  ["/roleplay", MessagesSquare, "Role-play"],
  ["/reading", BookText, "Reading"],
  ["/mistakes", NotebookPen, "Mistake Notebook"],
  ["/analytics", BarChart3, "Analytics"],
  ["/bangla", Globe, "বাংলা Guide"],
  ["/speak", Mic, "Listen & Speak"],
  ["/revision", RefreshCw, "Daily Revision"],
  ["/topik", GraduationCap, "TOPIK Prep"],
  ["/badges", Award, "Badges & Stats"],
  ["/settings", Cog, "Backup & Settings"],
] as const;
export default function App() {
  const p = useProgress();
  useEffect(() => {
    const t = setInterval(() => {
      if (!document.hidden) addTime(15);
    }, 15000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", p.dark);
  }, [p.dark]);
  return (
    <div className="min-h-screen md:flex">
      <aside className="md:w-60 md:h-screen md:sticky md:top-0 md:overflow-y-auto p-4 bg-white dark:bg-slate-800 border-r border-slate-100 dark:border-slate-700 flex md:flex-col gap-2 overflow-x-auto">
        <div className="hidden md:block font-kr text-2xl font-black text-emerald-600 mb-4">
          한글 선생님
        </div>
        {nav.map(([to, I, t]) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-xl px-3 py-2 font-semibold whitespace-nowrap ${isActive ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200" : "hover:bg-slate-100 dark:hover:bg-slate-700"}`
            }
          >
            <I size={18} />
            {t}
          </NavLink>
        ))}
        <button
          className="btn2 md:mt-auto flex items-center gap-2"
          onClick={() => setDark(!p.dark)}
        >
          {p.dark ? <Sun size={18} /> : <Moon size={18} />}
          {p.dark ? "Light" : "Dark"} mode
        </button>
      </aside>
      <main className="flex-1 p-4 md:p-8 max-w-5xl font-kr">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/hangul" element={<Hangul />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/lessons/:id" element={<LessonPage />} />
          <Route path="/daily" element={<DailyLessons />} />
          <Route path="/daily/:n" element={<DailyLessonPage />} />
          <Route path="/vocab" element={<Vocab />} />
          <Route path="/speak" element={<Speak />} />
          <Route path="/revision" element={<Revision />} />
          <Route path="/topik" element={<Topik />} />
          <Route path="/badges" element={<Badges />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/pronunciation" element={<Pron />} />
          <Route path="/dictation" element={<Dictation />} />
          <Route path="/sentences" element={<Sentences />} />
          <Route path="/roleplay" element={<Roleplay />} />
          <Route path="/reading" element={<Reading />} />
          <Route path="/mistakes" element={<Mistakes />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/bangla" element={<Bangla />} />
          <Route path="/path" element={<Path />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/conjugator" element={<Conjugator />} />
          <Route path="/reader" element={<Reader />} />
          <Route path="/studio" element={<WritingStudio />} />
          <Route path="/tutor" element={<Tutor />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
