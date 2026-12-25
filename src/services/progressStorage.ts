import {useSyncExternalStore} from 'react'
export interface Progress{xp:number;done:string[];awarded:string[];days:string[];learned:string[];quiz:{at:string;score:number;total:number}[];dark:boolean;sm2:Record<string,{ef:number;n:number;int:number;due:string;lapses:number}>;topics:Record<string,{ok:number;total:number}>;mistakes:any[];time:Record<string,number>;ret:{ok:number;total:number};saved:{ko:string;at:string}[];writing:{id:number;at:string;prompt:string;text:string;fix?:string}[];plan:{daily:number;days:number;target:string}}
const KEY='korean-teacher-progress-v1'
const init:Progress={xp:0,done:[],awarded:[],days:[],learned:[],quiz:[],dark:false,sm2:{},topics:{},mistakes:[],time:{},ret:{ok:0,total:0},saved:[],writing:[],plan:{daily:20,days:5,target:"TOPIK I"}}
const load=():Progress=>{try{return{...init,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return init}}
let state=load()
const subs=new Set<()=>void>()
export const dayStr=(d=new Date())=>d.toLocaleDateString('en-CA')
function set(p:Progress){state=p;localStorage.setItem(KEY,JSON.stringify(p));subs.forEach(f=>f())}
export const useProgress=()=>useSyncExternalStore(f=>{subs.add(f);return()=>subs.delete(f)},()=>state)
const withToday=(s:Progress)=>s.days.includes(dayStr())?s.days:[...s.days,dayStr()]
/** Awards XP once per activity id (anti-farming). Returns true if XP was granted. */
export function award(id:string,xp:number){const s=state
 if(s.awarded.includes(id)){set({...s,days:withToday(s)});return false}
 set({...s,days:withToday(s),xp:s.xp+xp,awarded:[...s.awarded,id]});return true}
export function markLearned(ch:string){const s=state;if(!s.learned.includes(ch))set({...s,days:withToday(s),learned:[...s.learned,ch]})}
export function completeLesson(id:string){const s=state;if(!s.done.includes(id))set({...s,done:[...s.done,id]});return award('lesson:'+id,20)}
export function recordQuiz(score:number,total:number){const s=state;set({...s,days:withToday(s),quiz:[...s.quiz,{at:dayStr(),score,total}]})}
export const setDark=(dark:boolean)=>set({...state,dark})
export function streak(days:string[]){let n=0;const d=new Date();const has=()=>days.includes(dayStr(d));if(!has())d.setDate(d.getDate()-1);while(has()){n++;d.setDate(d.getDate()-1)}return n}
export const level=(xp:number)=>Math.floor(xp/100)+1
export const exportJSON=()=>JSON.stringify(state,null,2)
export function importJSON(t:string){const p=JSON.parse(t);if(typeof p.xp!=='number'||!Array.isArray(p.done))throw new Error('Invalid backup file');set({...init,...p})}
export const resetAll=()=>set({...init})

const addDays=(n:number)=>{const d=new Date();d.setDate(d.getDate()+n);return dayStr(d)}
/** SM-2 spaced repetition. q: 1=Again, 3=Hard, 4=Good, 5=Easy */
export function review(id:string,q:number){const s=state;const c=s.sm2[id]||{ef:2.5,n:0,int:0,due:dayStr(),lapses:0}
 let{ef,n,int,lapses}=c
 if(q<3){n=0;int=1;lapses++}else{n++;int=n===1?1:n===2?6:Math.round(int*ef)}
 ef=Math.max(1.3,ef+0.1-(5-q)*(0.08+(5-q)*0.02))
 set({...s,days:withToday(s),sm2:{...s.sm2,[id]:{ef,n,int,lapses,due:addDays(int)}},ret:c.n>0?{ok:s.ret.ok+(q>=3?1:0),total:s.ret.total+1}:s.ret})}

/** Records every answer: updates per-topic accuracy and saves wrong answers to the Mistake Notebook. */
export function logAnswer(topic:string,cat:string,ok:boolean,q:string,given:string,correct:string,why:string){const s=state;const t=s.topics[topic]||{ok:0,total:0}
 set({...s,days:withToday(s),topics:{...s.topics,[topic]:{ok:t.ok+(ok?1:0),total:t.total+1}},mistakes:ok?s.mistakes:[...s.mistakes,{id:Date.now()+Math.random(),cat,topic,q,given:given||'(no answer)',correct,why,at:dayStr()}].slice(-300)})}
export const dropMistake=(id:number)=>set({...state,mistakes:state.mistakes.filter(m=>m.id!==id)})
export const addTime=(sec:number)=>set({...state,time:{...state.time,[dayStr()]:(state.time[dayStr()]||0)+sec}})
export const acc=(p:Progress,pre:string)=>{const e=Object.entries(p.topics).filter(([k])=>k.startsWith(pre));const o=e.reduce((a,[,v])=>a+v.ok,0),t=e.reduce((a,[,v])=>a+v.total,0);return t?o/t:null}
export const topicRoute=(t:string)=>t.startsWith('lesson:')?'/lessons/'+t.slice(7):'/'+({listening:'dictation',pronunciation:'pronunciation',sentence:'sentences',roleplay:'roleplay',reading:'reading',topik:'topik'} as any)[t.split(/[:]/)[0]]

export const saveWord=(ko:string)=>{if(!state.saved.some(w=>w.ko===ko))set({...state,saved:[...state.saved,{ko,at:dayStr()}]})}
export const unsaveWord=(ko:string)=>set({...state,saved:state.saved.filter(w=>w.ko!==ko)})
export const addWriting=(prompt:string,text:string)=>{const id=Date.now();set({...state,days:withToday(state),writing:[...state.writing,{id,at:dayStr(),prompt,text}]});award('writing:'+dayStr(),5);return id}
export const setFix=(id:number,fix:string)=>set({...state,writing:state.writing.map(w=>w.id===id?{...w,fix}:w)})
export const setPlan=(plan:Progress['plan'])=>set({...state,plan})
