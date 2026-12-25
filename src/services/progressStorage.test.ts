// @vitest-environment jsdom
import {beforeEach,describe,expect,it,vi} from 'vitest'
beforeEach(()=>{localStorage.clear();vi.resetModules()})
describe('progress persistence',()=>{
 it('survives a reload (module re-import)',async()=>{
  const a=await import('./progressStorage');a.markLearned('ㄱ');a.award('lesson:x',20)
  vi.resetModules();const b=await import('./progressStorage');const s=(b as any).exportJSON()
  expect(JSON.parse(s)).toMatchObject({xp:20,learned:['ㄱ']})})
 it('does not give XP twice',async()=>{const a=await import('./progressStorage');a.award('q',10);a.award('q',10);expect(JSON.parse(a.exportJSON()).xp).toBe(10)})
 it('export then import restores',async()=>{const a=await import('./progressStorage');a.award('z',30);const j=a.exportJSON();a.resetAll();expect(JSON.parse(a.exportJSON()).xp).toBe(0);a.importJSON(j);expect(JSON.parse(a.exportJSON()).xp).toBe(30)})
 it('wrong answers reach the mistake notebook',async()=>{const a=await import('./progressStorage');a.logAnswer('t','grammar',false,'q','a','b','why');expect(JSON.parse(a.exportJSON()).mistakes).toHaveLength(1)})})
