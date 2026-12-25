import {badges} from '../services/badges'
import {dayStr,streak,useProgress} from '../services/progressStorage'
export default function Badges(){
 const p=useProgress()
 const week=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return[d.toLocaleDateString('en',{weekday:'short'}),p.days.includes(dayStr(d))]as const})
 const q7=p.quiz.filter(q=>q.at>=dayStr(new Date(Date.now()-6*864e5)))
 return <div className="space-y-5"><h1 className="text-3xl font-black">Badges & Weekly Stats</h1>
  <div className="card"><h2 className="font-bold mb-2">Last 7 days</h2><div className="flex gap-2">{week.map(([d,on])=><div key={d} className="text-center flex-1"><div className={`h-12 rounded-lg ${on?'bg-emerald-500':'bg-slate-200 dark:bg-slate-700'}`}/><div className="text-xs mt-1">{d}</div></div>)}</div>
   <p className="mt-3 text-sm">Active days: {week.filter(w=>w[1]).length}/7 · Quizzes this week: {q7.length} · Streak: {streak(p.days)}</p></div>
  <div className="grid sm:grid-cols-2 gap-3">{badges.map(b=>{const on=b.ok(p);return <div key={b.id} className={`card flex gap-3 items-center ${on?'':'opacity-40 grayscale'}`}><span className="text-4xl">{b.icon}</span><div><b>{b.title}</b><div className="text-sm">{b.desc}</div></div></div>})}</div></div>}
