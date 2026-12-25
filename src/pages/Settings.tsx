import {useEffect,useRef,useState} from 'react'
import {exportJSON,importJSON,resetAll} from '../services/progressStorage'
import {AISettings} from './Plus'
function StorageStatus(){
 const[per,setPer]=useState<boolean|null>(null);useEffect(()=>{navigator.storage?.persisted?.().then(setPer)},[])
 let ok=true;try{localStorage.setItem('t','1');localStorage.removeItem('t')}catch{ok=false}
 const le=localStorage.getItem('korean-last-export');const d=le?Math.floor((Date.now()-+le)/864e5):null
 return <div className="card text-sm space-y-1"><b>Storage status</b>{!ok&&<p className="text-red-500">⚠ This browser is blocking storage (private window or blocked site data). Progress cannot be saved.</p>}
  <p>Address: <b>{location.origin}</b>. Progress belongs to this exact address. Opening http://127.0.0.1:5173 or another port shows an empty app.</p>
  <p>Persistent storage: {per===null?'unknown':per?'granted':'not granted (the browser may clear it if disk space is low)'}</p>
  <p>Last backup: {le?d+' day(s) ago':'never'} {(d===null||d>6)&&'⚠ Export a backup now.'}</p></div>}
export default function Settings(){
 const f=useRef<HTMLInputElement>(null);const[msg,setMsg]=useState('')
 const save=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([exportJSON()],{type:'application/json'}));a.download='korean-progress.json';a.click();localStorage.setItem('korean-last-export',String(Date.now()))}
 const load=async(e:any)=>{try{importJSON(await e.target.files[0].text());setMsg('Progress imported ✅')}catch(x:any){setMsg('Import failed: '+x.message)}}
 return <div className="space-y-4"><h1 className="text-3xl font-black">Backup & Settings</h1>
  <div className="card space-y-3"><p>Your progress is saved in this browser only (LocalStorage). Back it up regularly.</p>
   <div className="flex gap-3 flex-wrap"><button className="btn" onClick={save}>Export JSON</button>
   <button className="btn2" onClick={()=>f.current?.click()}>Import JSON</button>
   <button className="btn2 !border-red-400 text-red-500" onClick={()=>{if(confirm('Delete ALL progress? This cannot be undone.')){resetAll();setMsg('Progress reset.')}}}>Reset all progress</button></div>
   <input ref={f} type="file" accept=".json" hidden onChange={load}/>{msg&&<p>{msg}</p>}</div><StorageStatus/><AISettings/></div>}
