import {describe,expect,it} from 'vitest'
import {analyze,conjugate} from './korean'
describe('conjugate',()=>{
 it('regular vowel stem',()=>expect(conjugate('가다')).toEqual({casual:'가',present:'가요',past:'갔어요',future:'갈 거예요',formal:'갑니다'}))
 it('regular consonant stem',()=>expect(conjugate('먹다')).toEqual({casual:'먹어',present:'먹어요',past:'먹었어요',future:'먹을 거예요',formal:'먹습니다'}))
 it('하다',()=>expect(conjugate('공부하다')).toMatchObject({present:'공부해요',past:'공부했어요',future:'공부할 거예요',formal:'공부합니다'}))
 it('ㅡ stem',()=>expect(conjugate('쓰다')).toMatchObject({present:'써요',past:'썼어요',formal:'씁니다'}))
 it('contractions',()=>{expect(conjugate('보다')!.present).toBe('봐요');expect(conjugate('마시다')!.past).toBe('마셨어요')})
 it('ㄹ stem',()=>expect(conjugate('살다')).toMatchObject({present:'살아요',future:'살 거예요',formal:'삽니다'}))})
describe('analyze',()=>it('splits particles and verb',()=>{const r=analyze('저는 학교에 갑니다.');expect(r[0].parts.map(p=>p.t)).toEqual(['저','는']);expect(r[1].parts.map(p=>p.t)).toEqual(['학교','에']);expect(r[2].parts[0].role).toContain('가다')}))
