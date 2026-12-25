import { words } from "../data/vocab";
export const dec = (c: string) => {
  const n = c.charCodeAt(0) - 0xac00;
  return n < 0 || n > 11171
    ? null
    : { l: Math.floor(n / 588), v: Math.floor((n % 588) / 28), t: n % 28 };
};
const mk = (l: number, v: number, t = 0) =>
  String.fromCharCode(0xac00 + (l * 21 + v) * 28 + t);
const tail = (s: string) => dec(s.slice(-1));
const withT = (s: string, t: number) => {
  const d = tail(s);
  return d ? s.slice(0, -1) + mk(d.l, d.v, t) : s;
};
const BR = (v: number) => [0, 8, 9].includes(v);
/** Vowel indexes: ㅏ0 ㅐ1 ㅓ4 ㅔ5 ㅗ8 ㅘ9 ㅙ10 ㅚ11 ㅜ13 ㅝ14 ㅡ18 ㅣ20. Final: ㄹ8 ㅂ17 ㅆ20. */
export function contract(stem: string) {
  if (stem.endsWith("하")) return stem.slice(0, -1) + "해";
  const d = tail(stem);
  if (!d) return stem + "어";
  const pre = stem.slice(0, -1);
  const bright = (v: number) => [0, 8, 9].includes(v);
  if (d.t) return stem + (bright(d.v) ? "아" : "어");
  const rep = (v: number) => pre + mk(d.l, v);
  if (d.v === 18) {
    const pd = pre ? tail(pre) : null;
    return rep(pd && bright(pd.v) ? 0 : 4);
  }
  if ([0, 4, 1, 5].includes(d.v)) return stem;
  if (d.v === 11) return rep(10);
  if (d.v === 8) return rep(9);
  if (d.v === 13) return rep(14);
  if (d.v === 20) return rep(6);
  return stem + "어";
}
const IRR: Record<string, string> = {};
const add = (t: string, l: string) =>
  l.split(" ").forEach((v) => {
    IRR[v] = t;
  });
add(
  "b",
  "춥다 덥다 어렵다 쉽다 맵다 가깝다 무겁다 가볍다 아름답다 고맙다 귀엽다 즐겁다 반갑다 새롭다 무섭다 그립다 눕다",
);
add("bw", "돕다 곱다");
add("d", "듣다 걷다 묻다 싣다 깨닫다");
add("reu", "모르다 빠르다 다르다 부르다 고르다 자르다 기르다 흐르다");
add("s", "낫다 짓다 붓다 잇다");
add("h", "그렇다 이렇다 저렇다 어떻다 노랗다 하얗다 빨갛다 파랗다 까맣다");
const KIND: Record<string, string> = {
  b: "ㅂ irregular: ㅂ becomes 우",
  bw: "ㅂ irregular: ㅂ becomes 오/와",
  d: "ㄷ irregular: ㄷ becomes ㄹ",
  reu: "르 irregular: 르 becomes ㄹ라 / ㄹ러",
  s: "ㅅ irregular: ㅅ drops",
  h: "ㅎ irregular: ㅎ drops",
};
function irr(
  v: string,
  s: string,
  d: { l: number; v: number; t: number },
): { c: string; fut?: string } | null {
  const t = IRR[v];
  if (!t) return null;
  if (t === "b" || t === "bw") {
    const b = withT(s, 0);
    return {
      c: b + (t === "bw" ? "와" : "워"),
      fut: withT(b + "우", 8) + " 거예요",
    };
  }
  if (t === "d") {
    const l = withT(s, 8);
    return { c: l + (BR(d.v) ? "아" : "어"), fut: l + "을 거예요" };
  }
  if (t === "reu") {
    const pre = s.slice(0, -1);
    const pd = tail(pre);
    return { c: withT(pre, 8) + (pd && BR(pd.v) ? "라" : "러") };
  }
  if (t === "s") {
    const b = withT(s, 0);
    const bd = tail(b);
    return { c: b + (bd && BR(bd.v) ? "아" : "어"), fut: b + "을 거예요" };
  }
  const nv: Record<number, number> = { 0: 1, 2: 3, 4: 1 };
  return {
    c: s.slice(0, -1) + mk(d.l, nv[d.v] ?? d.v),
    fut: withT(s, 8) + " 거예요",
  };
}
/** Regular verbs/adjectives, 하다, ㅡ-stems, ㄹ-stems and the irregular verbs listed above. Irregular verbs not in the list will be wrong. */
export function conjugate(v: string) {
  if (!v.endsWith("다") || v.length < 2) return null;
  const s = v.slice(0, -1);
  const d = tail(s);
  if (!d) return null;
  const o = irr(v, s, d);
  const c = o ? o.c : contract(s);
  return {
    casual: c,
    present: c + "요",
    past: withT(c, 20) + "어요",
    future:
      o?.fut ??
      (d.t === 0
        ? withT(s, 8) + " 거예요"
        : d.t === 8
          ? s + " 거예요"
          : s + "을 거예요"),
    formal: d.t === 0 || d.t === 8 ? withT(s, 17) + "니다" : s + "습니다",
    irregular: IRR[v] ? KIND[IRR[v]] : undefined,
  };
}
export const lex: Record<string, string> = {
  저: "I (humble)",
  나: "I (casual)",
  학생: "student",
  선생님: "teacher",
  한국: "Korea",
  영화: "movie",
  커피: "coffee",
  ...Object.fromEntries(
    words
      .filter((w) => !w.ko.endsWith("다") && !w.ko.endsWith("요"))
      .map((w) => [w.ko, w.en]),
  ),
};
export const verbs = [
  "가다",
  "오다",
  "먹다",
  "마시다",
  "보다",
  "하다",
  "공부하다",
  "읽다",
  "쓰다",
  "자다",
  "살다",
  "만나다",
  "좋다",
  "크다",
  "되다",
  "주다",
  "춥다",
  "듣다",
  "모르다",
  "돕다",
  "낫다",
  "그렇다",
];
const PN: Record<string, string> = {
  에서: "location particle: where an action happens",
  에게: "to (a person)",
  한테: "to (a person, spoken)",
  부터: "from",
  까지: "until / up to",
  으로: "direction / means",
  로: "direction / means",
  하고: "and / with",
  은: "topic particle",
  는: "topic particle",
  이: "subject particle",
  가: "subject particle",
  을: "object particle",
  를: "object particle",
  에: "destination / time particle",
  도: "also",
  와: "and / with",
  과: "and / with",
  의: "possessive",
  만: "only",
};
const P = Object.keys(PN).sort((a, b) => b.length - a.length);
const CO = ["이에요", "예요", "입니다"];
const FORMS: Record<string, string> = {
  casual: "casual (해체)",
  present: "polite present (해요체)",
  past: "polite past",
  formal: "formal polite (합쇼체)",
};
export interface Row {
  tok: string;
  parts: { t: string; role: string }[];
}
/** Rule-based analysis with a SMALL lexicon. Not a morphological analyzer (like Kiwi). */
export function analyze(sent: string): Row[] {
  return sent
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const tok = raw.replace(/[.,!?]/g, "");
      for (const v of verbs) {
        const f = conjugate(v)!;
        const k = Object.keys(f).find(
          (k) => k !== "future" && k !== "irregular" && (f as any)[k] === tok,
        );
        if (k)
          return {
            tok,
            parts: [
              {
                t: tok,
                role: `verb ${v} (${lex[v] || words.find((w) => w.ko === v)?.en || "verb"}), ${FORMS[k]}`,
              },
            ],
          };
      }
      for (const c of CO)
        if (
          tok.endsWith(c) &&
          tok.length > c.length &&
          lex[tok.slice(0, -c.length)]
        )
          return {
            tok,
            parts: [
              {
                t: tok.slice(0, -c.length),
                role: lex[tok.slice(0, -c.length)],
              },
              {
                t: c,
                role:
                  'copula "to be" (' +
                  (c === "입니다" ? "formal" : "polite") +
                  ")",
              },
            ],
          };
      if (lex[tok]) return { tok, parts: [{ t: tok, role: lex[tok] }] };
      for (const p of P)
        if (
          tok.endsWith(p) &&
          tok.length > p.length &&
          lex[tok.slice(0, -p.length)]
        )
          return {
            tok,
            parts: [
              {
                t: tok.slice(0, -p.length),
                role: lex[tok.slice(0, -p.length)],
              },
              { t: p, role: PN[p] },
            ],
          };
      return {
        tok,
        parts: [{ t: tok, role: "not in the built-in dictionary" }],
      };
    });
}
