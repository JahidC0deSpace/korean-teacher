export interface TQ {
  say?: string;
  q: string;
  o: string[];
  a: number;
  why: string;
}

// ═══════════════════════════════════════════════════════════
// TOPIK I  (12 original + 23 former push() + 100 new = 135)
// ═══════════════════════════════════════════════════════════
export const topik: TQ[] = [
  // ── Original set ─────────────────────────────────────────
  {
    q: "저는 학교___ 가요.",
    o: ["에", "에서", "를"],
    a: 0,
    why: "에 marks the destination of 가다.",
  },
  {
    q: "밥___ 먹어요.",
    o: ["을", "를", "가"],
    a: 0,
    why: "밥 ends in a consonant, so the object particle is 을.",
  },
  {
    q: "어제 친구를 ___.",
    o: ["만나요", "만났어요", "만날 거예요"],
    a: 1,
    why: "어제 (yesterday) needs the past tense.",
  },
  {
    q: "내일 한국어를 ___.",
    o: ["공부했어요", "공부할 거예요", "공부 안 해요"],
    a: 1,
    why: "내일 (tomorrow) needs the future 할 거예요.",
  },
  {
    q: "사과 is a…",
    o: ["fruit", "animal", "place"],
    a: 0,
    why: "사과 = apple.",
  },
  {
    q: "오천 원 = ?",
    o: ["500 won", "5,000 won", "50,000 won"],
    a: 1,
    why: "오 (5) + 천 (1,000) = 5,000.",
  },
  {
    q: "안 가요 means…",
    o: ["I go", "I don't go", "I went"],
    a: 1,
    why: "안 + verb makes it negative.",
  },
  {
    q: 'Honorific form of "Please eat"?',
    o: ["먹어", "먹었어요", "드세요"],
    a: 2,
    why: "드세요 is the honorific of 먹다.",
  },
  {
    say: "저는 학생이에요.",
    q: "Listen. What did you hear?",
    o: ["I am a student.", "I am a teacher.", "I am a doctor."],
    a: 0,
    why: "학생 = student.",
  },
  {
    say: "화장실이 어디예요?",
    q: "Listen. What did you hear?",
    o: ["Where is the restroom?", "What is your name?", "How much is it?"],
    a: 0,
    why: "어디 = where.",
  },
  {
    say: "세 시예요.",
    q: "Listen. What time is it?",
    o: ["3 o'clock", "4 o'clock", "5 o'clock"],
    a: 0,
    why: "Hours use native numbers: 세 = 3.",
  },
  {
    say: "얼마예요?",
    q: "Listen. What did you hear?",
    o: ["How much is it?", "Where is it?", "What is it?"],
    a: 0,
    why: "얼마 = how much.",
  },

  // ── Former topik.push(...) set ───────────────────────────
  {
    q: "저는 커피___ 마셔요.",
    o: ["를", "가", "에서"],
    a: 0,
    why: "커피 ends in a vowel, so the object particle is 를.",
  },
  {
    q: "친구___ 와요.",
    o: ["가", "를", "에"],
    a: 0,
    why: "The friend does the action (subject): 가 after a vowel.",
  },
  {
    q: "도서관___ 공부해요.",
    o: ["에서", "에", "를"],
    a: 0,
    why: "공부하다 is an action done at a place, so 에서.",
  },
  {
    q: "어제 영화를 ___.",
    o: ["봐요", "봤어요", "볼 거예요"],
    a: 1,
    why: "어제 (yesterday) needs the past tense: 봤어요.",
  },
  {
    q: "내일 부산에 ___.",
    o: ["갔어요", "갈 거예요", "갑니까"],
    a: 1,
    why: "내일 (tomorrow) needs the future: 갈 거예요.",
  },
  {
    q: '"Water, please" is…',
    o: ["물 주세요", "물 먹어요", "물이 없어요"],
    a: 0,
    why: "Item + 주세요 = please give me.",
  },
  {
    q: '"I want to eat" is…',
    o: ["먹고 싶어요", "먹을 수 없어요", "먹지 마세요"],
    a: 0,
    why: "Stem + 고 싶어요 = want to.",
  },
  {
    q: "오늘은 날씨가 ___. (It is cold)",
    o: ["추워요", "춥어요", "추어요"],
    a: 0,
    why: "춥다 is a ㅂ irregular verb: 추워요.",
  },
  {
    q: '"I cannot go" is…',
    o: ["못 가요", "안 가요", "가고 싶어요"],
    a: 0,
    why: "못 = cannot (inability); 안 = do not (choice).",
  },
  {
    q: "삼천 원 = ?",
    o: ["3,000 won", "300 won", "30,000 won"],
    a: 0,
    why: "삼 (3) + 천 (1,000) = 3,000.",
  },
  {
    q: "친구가 두 ___ 있어요.",
    o: ["명", "개", "살"],
    a: 0,
    why: "명 is the counter for people.",
  },
  {
    q: "가족 means…",
    o: ["family", "friend", "school"],
    a: 0,
    why: "가족 = family.",
  },
  {
    q: "Opposite of 크다 (big)?",
    o: ["작다", "많다", "좋다"],
    a: 0,
    why: "작다 = to be small.",
  },
  {
    q: 'Formal "Thank you"?',
    o: ["감사합니다", "고마워", "미안해"],
    a: 0,
    why: "감사합니다 is formal; 고마워 is casual.",
  },
  {
    say: "저는 한국에 살아요.",
    q: "Listen. Where does the speaker live?",
    o: ["Korea", "Japan", "China"],
    a: 0,
    why: "한국 = Korea; 살아요 = live.",
  },
  {
    say: "커피 한 잔 주세요.",
    q: "Listen. What is being ordered?",
    o: ["A cup of coffee", "A bottle of water", "A bowl of rice"],
    a: 0,
    why: "커피 = coffee; 한 잔 = one cup.",
  },
  {
    say: "오늘은 월요일이에요.",
    q: "Listen. What day is it?",
    o: ["Monday", "Friday", "Sunday"],
    a: 0,
    why: "월요일 = Monday.",
  },
  {
    say: "지하철역이 어디예요?",
    q: "Listen. What is the speaker looking for?",
    o: ["The subway station", "The library", "The hospital"],
    a: 0,
    why: "지하철역 = subway station; 어디 = where.",
  },
  {
    say: "열 시에 만나요.",
    q: "Listen. When do they meet?",
    o: ["10 o'clock", "2 o'clock", "7 o'clock"],
    a: 0,
    why: "Hours use native numbers: 열 = 10.",
  },
  {
    say: "친구하고 영화를 봐요.",
    q: "Listen. What do they do?",
    o: ["Watch a movie with a friend", "Eat dinner alone", "Go to school"],
    a: 0,
    why: "친구하고 = with a friend; 영화를 봐요 = watch a movie.",
  },
  {
    say: "비가 와요.",
    q: "Listen. What is the weather?",
    o: ["It is raining", "It is sunny", "It is snowing"],
    a: 0,
    why: "비 = rain.",
  },
  {
    say: "저는 내일 학교에 안 가요.",
    q: "Listen. What is true?",
    o: [
      "The speaker will not go to school tomorrow",
      "The speaker goes to school tomorrow",
      "The speaker went to school yesterday",
    ],
    a: 0,
    why: "내일 = tomorrow; 안 가요 = do not go.",
  },

  // ── New set (001–100) ────────────────────────────────────
  // 001
  {
    q: "저는 매일 아침___ 일어나요.",
    o: ["에", "에서", "을"],
    a: 0,
    why: "에 marks the time when something happens.",
  },
  // 002
  {
    q: "학교___ 공부해요.",
    o: ["에서", "에", "를"],
    a: 0,
    why: "에서 marks the place where an action happens.",
  },
  // 003
  {
    q: "친구___ 만났어요.",
    o: ["를", "가", "에"],
    a: 0,
    why: "친구 ends in a vowel, so the object particle is 를.",
  },
  // 004
  {
    q: "책___ 읽어요.",
    o: ["을", "를", "에"],
    a: 0,
    why: "책 ends in a consonant, so the object particle is 을.",
  },
  // 005
  {
    q: "물___ 마셔요.",
    o: ["을", "를", "가"],
    a: 0,
    why: "물 ends in a consonant, so the object particle is 을.",
  },
  // 006
  {
    q: "집___ 가요.",
    o: ["에", "에서", "를"],
    a: 0,
    why: "에 marks the destination with 가다.",
  },
  // 007
  {
    q: "도서관___ 책을 읽어요.",
    o: ["에서", "에", "를"],
    a: 0,
    why: "에서 marks the location where the action happens.",
  },
  // 008
  {
    q: "어제 영화___ 봤어요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "영화 ends in a vowel, so the object particle is 를.",
  },
  // 009
  {
    q: "오늘 날씨___ 좋아요.",
    o: ["가", "를", "에"],
    a: 0,
    why: "날씨 ends in a vowel, so the subject particle is 가.",
  },
  // 010
  {
    q: "저___ 한국 사람이에요.",
    o: ["는", "를", "에"],
    a: 0,
    why: "는 marks the topic of the sentence.",
  },
  // 011
  {
    q: "이것___ 뭐예요?",
    o: ["은", "를", "에서"],
    a: 0,
    why: "이것 ends in a consonant, so the topic particle is 은.",
  },
  // 012
  {
    q: "저것___ 사과예요.",
    o: ["은", "를", "에"],
    a: 0,
    why: "저것 ends in a consonant, so the topic particle is 은.",
  },
  // 013
  {
    q: "내일 비___ 와요.",
    o: ["가", "를", "에"],
    a: 0,
    why: "비 ends in a vowel, so the subject particle is 가.",
  },
  // 014
  {
    q: "동생___ 밥을 먹어요.",
    o: ["이", "를", "에"],
    a: 0,
    why: "동생 ends in a consonant, so the subject particle is 이.",
  },
  // 015
  {
    q: "선생님___ 계세요.",
    o: ["이", "가", "를"],
    a: 0,
    why: "선생님 ends in a consonant, so the subject particle is 이.",
  },
  // 016
  {
    q: "사람___ 많아요.",
    o: ["이", "가", "를"],
    a: 0,
    why: "사람 ends in a consonant, so the subject particle is 이.",
  },
  // 017
  {
    q: "고양이___ 귀여워요.",
    o: ["가", "를", "에"],
    a: 0,
    why: "고양이 ends in a vowel, so the subject particle is 가.",
  },
  // 018
  {
    q: "한국어___ 배워요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "한국어 ends in a vowel, so the object particle is 를.",
  },
  // 019
  {
    q: "음악___ 들어요.",
    o: ["을", "를", "에"],
    a: 0,
    why: "음악 ends in a consonant, so the object particle is 을.",
  },
  // 020
  {
    q: "커피___ 마실 거예요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "커피 ends in a vowel, so the object particle is 를.",
  },
  // 021
  {
    q: "고양이 is a…",
    o: ["animal", "fruit", "place"],
    a: 0,
    why: "고양이 = cat.",
  },
  // 022
  {
    q: "병원 = ?",
    o: ["hospital", "school", "market"],
    a: 0,
    why: "병원 = hospital.",
  },
  // 023
  {
    q: "시장 = ?",
    o: ["market", "library", "house"],
    a: 0,
    why: "시장 = market.",
  },
  // 024
  {
    q: "의사 = ?",
    o: ["doctor", "teacher", "student"],
    a: 0,
    why: "의사 = doctor.",
  },
  // 025
  {
    q: "학생 = ?",
    o: ["student", "doctor", "driver"],
    a: 0,
    why: "학생 = student.",
  },
  // 026
  {
    q: "물 = ?",
    o: ["water", "fire", "wind"],
    a: 0,
    why: "물 = water.",
  },
  // 027
  {
    q: "빵 = ?",
    o: ["bread", "rice", "milk"],
    a: 0,
    why: "빵 = bread.",
  },
  // 028
  {
    q: "우유 = ?",
    o: ["milk", "water", "juice"],
    a: 0,
    why: "우유 = milk.",
  },
  // 029
  {
    q: "고기 = ?",
    o: ["meat", "fish", "vegetable"],
    a: 0,
    why: "고기 = meat.",
  },
  // 030
  {
    q: "과일 = ?",
    o: ["fruit", "animal", "place"],
    a: 0,
    why: "과일 = fruit.",
  },
  // 031
  {
    q: "책 = ?",
    o: ["book", "pen", "bag"],
    a: 0,
    why: "책 = book.",
  },
  // 032
  {
    q: "가방 = ?",
    o: ["bag", "book", "chair"],
    a: 0,
    why: "가방 = bag.",
  },
  // 033
  {
    q: "의자 = ?",
    o: ["chair", "table", "door"],
    a: 0,
    why: "의자 = chair.",
  },
  // 034
  {
    q: "문 = ?",
    o: ["door", "window", "wall"],
    a: 0,
    why: "문 = door.",
  },
  // 035
  {
    q: "창문 = ?",
    o: ["window", "door", "floor"],
    a: 0,
    why: "창문 = window.",
  },
  // 036
  {
    q: "삼 = ?",
    o: ["1", "3", "5"],
    a: 1,
    why: "삼 = 3.",
  },
  // 037
  {
    q: "칠 = ?",
    o: ["7", "2", "9"],
    a: 0,
    why: "칠 = 7.",
  },
  // 038
  {
    q: "십 = ?",
    o: ["10", "5", "1"],
    a: 0,
    why: "십 = 10.",
  },
  // 039
  {
    q: "이천 원 = ?",
    o: ["200 won", "2,000 won", "20,000 won"],
    a: 1,
    why: "이 (2) + 천 (1,000) = 2,000.",
  },
  // 040
  {
    q: "만 원 = ?",
    o: ["1,000 won", "10,000 won", "100,000 won"],
    a: 1,
    why: "만 = 10,000.",
  },
  // 041
  {
    q: "오늘은 월요일이에요. 내일은 ___.",
    o: ["화요일", "일요일", "토요일"],
    a: 0,
    why: "The day after Monday is Tuesday: 화요일.",
  },
  // 042
  {
    q: "어제는 수요일이었어요. 오늘은 ___.",
    o: ["목요일", "월요일", "금요일"],
    a: 0,
    why: "The day after Wednesday is Thursday: 목요일.",
  },
  // 043
  {
    q: "아침 = ?",
    o: ["morning", "evening", "night"],
    a: 0,
    why: "아침 = morning.",
  },
  // 044
  {
    q: "저녁 = ?",
    o: ["evening", "morning", "noon"],
    a: 0,
    why: "저녁 = evening.",
  },
  // 045
  {
    q: "밤 = ?",
    o: ["night", "day", "morning"],
    a: 0,
    why: "밤 = night.",
  },
  // 046
  {
    q: "한 시 = ?",
    o: ["1 o'clock", "2 o'clock", "3 o'clock"],
    a: 0,
    why: "Hours use native Korean numbers: 한 = 1.",
  },
  // 047
  {
    q: "네 시 = ?",
    o: ["4 o'clock", "5 o'clock", "6 o'clock"],
    a: 0,
    why: "Hours use native Korean numbers: 네 = 4.",
  },
  // 048
  {
    q: "오후 = ?",
    o: ["afternoon", "morning", "night"],
    a: 0,
    why: "오후 = afternoon / p.m.",
  },
  // 049
  {
    q: "주말 = ?",
    o: ["weekend", "weekday", "holiday"],
    a: 0,
    why: "주말 = weekend.",
  },
  // 050
  {
    q: "생일 = ?",
    o: ["birthday", "school", "friend"],
    a: 0,
    why: "생일 = birthday.",
  },
  // 051
  {
    q: "지금 밥을 ___.",
    o: ["먹어요", "먹었어요", "먹을 거예요"],
    a: 0,
    why: "지금 (now) needs the present tense.",
  },
  // 052
  {
    q: "어제 책을 ___.",
    o: ["읽어요", "읽었어요", "읽을 거예요"],
    a: 1,
    why: "어제 (yesterday) needs the past tense.",
  },
  // 053
  {
    q: "내일 영화를 ___.",
    o: ["봐요", "봤어요", "볼 거예요"],
    a: 2,
    why: "내일 (tomorrow) needs the future form.",
  },
  // 054
  {
    q: "매일 학교에 ___.",
    o: ["가요", "갔어요", "갈 거예요"],
    a: 0,
    why: "매일 (every day) needs the present habitual form.",
  },
  // 055
  {
    q: "작년에 한국에 ___.",
    o: ["가요", "갔어요", "갈 거예요"],
    a: 1,
    why: "작년 (last year) needs the past tense.",
  },
  // 056
  {
    q: "다음 주에 친구를 ___.",
    o: ["만나요", "만났어요", "만날 거예요"],
    a: 2,
    why: "다음 주 (next week) needs the future form.",
  },
  // 057
  {
    q: "못 가요 means…",
    o: ["I can't go", "I go", "I went"],
    a: 0,
    why: "못 + verb expresses inability.",
  },
  // 058
  {
    q: "공부하지 않아요 means…",
    o: ["I don't study", "I study", "I studied"],
    a: 0,
    why: "하지 않아요 makes the verb negative.",
  },
  // 059
  {
    q: "먹고 싶어요 means…",
    o: ["I want to eat", "I ate", "I will eat"],
    a: 0,
    why: "고 싶어요 expresses wanting to do something.",
  },
  // 060
  {
    q: "마시고 싶어요 means…",
    o: ["I want to drink", "I drank", "I am drinking"],
    a: 0,
    why: "고 싶어요 expresses wanting to do something.",
  },
  // 061
  {
    q: "지금 한국어를 ___.",
    o: ["공부해요", "공부했어요", "공부할 거예요"],
    a: 0,
    why: "지금 (now) needs the present tense.",
  },
  // 062
  {
    q: "어제 비가 ___.",
    o: ["와요", "왔어요", "올 거예요"],
    a: 1,
    why: "어제 (yesterday) needs the past tense.",
  },
  // 063
  {
    q: "내일 비가 ___.",
    o: ["와요", "왔어요", "올 거예요"],
    a: 2,
    why: "내일 (tomorrow) needs the future form.",
  },
  // 064
  {
    q: "저는 고기를 안 ___.",
    o: ["먹어요", "먹었어요", "먹을 거예요"],
    a: 0,
    why: "안 먹어요 means 'I don't eat.'",
  },
  // 065
  {
    q: "어제 숙제를 ___.",
    o: ["했어요", "해요", "할 거예요"],
    a: 0,
    why: "어제 (yesterday) needs the past tense.",
  },
  // 066
  {
    say: "안녕하세요.",
    q: "Listen. What did you hear?",
    o: ["Hello.", "Goodbye.", "Thank you."],
    a: 0,
    why: "안녕하세요 = Hello.",
  },
  // 067
  {
    say: "감사합니다.",
    q: "Listen. What did you hear?",
    o: ["Thank you.", "Sorry.", "Hello."],
    a: 0,
    why: "감사합니다 = Thank you.",
  },
  // 068
  {
    say: "죄송합니다.",
    q: "Listen. What did you hear?",
    o: ["I'm sorry.", "Thank you.", "Goodbye."],
    a: 0,
    why: "죄송합니다 = I'm sorry.",
  },
  // 069
  {
    say: "네, 맞아요.",
    q: "Listen. What did you hear?",
    o: ["Yes, that's right.", "No, it isn't.", "I don't know."],
    a: 0,
    why: "맞아요 = that's right.",
  },
  // 070
  {
    say: "아니요, 괜찮아요.",
    q: "Listen. What did you hear?",
    o: ["No, it's okay.", "Yes, please.", "I'm hungry."],
    a: 0,
    why: "괜찮아요 = it's okay.",
  },
  // 071
  {
    say: "이름이 뭐예요?",
    q: "Listen. What did you hear?",
    o: ["What is your name?", "Where are you?", "How old are you?"],
    a: 0,
    why: "이름 = name; 뭐예요 = what is it?",
  },
  // 072
  {
    say: "몇 살이에요?",
    q: "Listen. What did you hear?",
    o: ["How old are you?", "What is your name?", "Where is it?"],
    a: 0,
    why: "몇 살 = how old.",
  },
  // 073
  {
    say: "어디에 살아요?",
    q: "Listen. What did you hear?",
    o: ["Where do you live?", "What do you eat?", "When do you go?"],
    a: 0,
    why: "어디 = where; 살아요 = live.",
  },
  // 074
  {
    say: "무슨 음식을 좋아해요?",
    q: "Listen. What did you hear?",
    o: ["What food do you like?", "Where is the food?", "How much is it?"],
    a: 0,
    why: "무슨 음식 = what food.",
  },
  // 075
  {
    say: "오늘은 무슨 요일이에요?",
    q: "Listen. What did you hear?",
    o: ["What day is it today?", "What time is it?", "How is the weather?"],
    a: 0,
    why: "무슨 요일 = what day of the week.",
  },
  // 076
  {
    say: "날씨가 좋아요.",
    q: "Listen. What did you hear?",
    o: ["The weather is nice.", "The weather is bad.", "It is raining."],
    a: 0,
    why: "날씨 = weather; 좋아요 = good/nice.",
  },
  // 077
  {
    say: "비가 와요.",
    q: "Listen. What did you hear?",
    o: ["It is raining.", "It is snowing.", "It is sunny."],
    a: 0,
    why: "비가 와요 = it is raining.",
  },
  // 078
  {
    say: "지하철역이 어디예요?",
    q: "Listen. What did you hear?",
    o: [
      "Where is the subway station?",
      "Where is the bus stop?",
      "Where is the hospital?",
    ],
    a: 0,
    why: "지하철역 = subway station.",
  },
  // 079
  {
    say: "이거 얼마예요?",
    q: "Listen. What did you hear?",
    o: ["How much is this?", "What is this?", "Where is this?"],
    a: 0,
    why: "얼마 = how much.",
  },
  // 080
  {
    say: "천천히 말해 주세요.",
    q: "Listen. What did you hear?",
    o: ["Please speak slowly.", "Please eat slowly.", "Please come quickly."],
    a: 0,
    why: "천천히 = slowly; 말해 주세요 = please speak.",
  },
  // 081
  {
    q: "저는 매일 아침 커피를 ___.",
    o: ["마셔요", "먹어요", "봐요"],
    a: 0,
    why: "커피를 마셔요 = drink coffee.",
  },
  // 082
  {
    q: "도서관에서 책을 ___.",
    o: ["읽어요", "마셔요", "타요"],
    a: 0,
    why: "책을 읽어요 = read a book.",
  },
  // 083
  {
    q: "공원에서 ___.",
    o: ["산책해요", "숙제해요", "전화해요"],
    a: 0,
    why: "공원에서 산책해요 = take a walk in the park.",
  },
  // 084
  {
    q: "매일 밥을 먹고 학교에 ___.",
    o: ["가요", "갔어요", "갈 거예요"],
    a: 0,
    why: "매일 (every day) needs the present habitual form.",
  },
  // 085
  {
    q: "어제 친구하고 영화를 ___.",
    o: ["봤어요", "봐요", "볼 거예요"],
    a: 0,
    why: "어제 (yesterday) needs the past tense.",
  },
  // 086
  {
    q: "내일 친구하고 영화를 ___.",
    o: ["봤어요", "봐요", "볼 거예요"],
    a: 2,
    why: "내일 (tomorrow) needs the future form.",
  },
  // 087
  {
    q: "저는 학생___.",
    o: ["이에요", "예요", "에서"],
    a: 0,
    why: "학생 ends in a consonant, so 이에요 is used.",
  },
  // 088
  {
    q: "저는 의사___.",
    o: ["이에요", "예요", "를"],
    a: 1,
    why: "의사 ends in a vowel, so 예요 is used.",
  },
  // 089
  {
    q: "이것은 책___.",
    o: ["이에요", "예요", "에서"],
    a: 0,
    why: "책 ends in a consonant, so 이에요 is used.",
  },
  // 090
  {
    q: "저것은 사과___.",
    o: ["이에요", "예요", "을"],
    a: 1,
    why: "사과 ends in a vowel, so 예요 is used.",
  },
  // 091
  {
    q: "한국어___ 공부해요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "한국어 ends in a vowel, so the object particle is 를.",
  },
  // 092
  {
    q: "친구___ 만나요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "친구 ends in a vowel, so the object particle is 를.",
  },
  // 093
  {
    q: "우유___ 마셔요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "우유 ends in a vowel, so the object particle is 를.",
  },
  // 094
  {
    q: "빵___ 먹어요.",
    o: ["을", "를", "에"],
    a: 0,
    why: "빵 ends in a consonant, so the object particle is 을.",
  },
  // 095
  {
    q: "고양이___ 좋아해요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "고양이 ends in a vowel, so the object particle is 를.",
  },
  // 096
  {
    q: "노래___ 들어요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "노래 ends in a vowel, so the object particle is 를.",
  },
  // 097
  {
    q: "영화___ 봐요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "영화 ends in a vowel, so the object particle is 를.",
  },
  // 098
  {
    q: "신문___ 읽어요.",
    o: ["을", "를", "에"],
    a: 0,
    why: "신문 ends in a consonant, so the object particle is 을.",
  },
  // 099
  {
    q: "사과___ 사요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "사과 ends in a vowel, so the object particle is 를.",
  },
  // 100
  {
    q: "커피___ 주세요.",
    o: ["를", "을", "에"],
    a: 0,
    why: "커피 ends in a vowel, so the object particle is 를.",
  },
];

// ═══════════════════════════════════════════════════════════
// TOPIK II  (25 original + 100 new = 125)
// ═══════════════════════════════════════════════════════════
export const topik2: TQ[] = [
  // ── Original set ─────────────────────────────────────────
  {
    q: "날씨가 추우___ 두꺼운 옷을 입으세요.",
    o: ["니까", "지만", "는데도"],
    a: 0,
    why: "-(으)니까 gives a reason and can be followed by a command (춥다 is ㅂ irregular: 추우니까).",
  },
  {
    q: "한국어를 잘 하___ 매일 연습해요.",
    o: ["려고", "면서", "지만"],
    a: 0,
    why: "-(으)려고 = in order to.",
  },
  {
    q: "친구가 내일 ___ 말했어요. (He said he is coming tomorrow)",
    o: ["오냐고", "온다고", "오라고"],
    a: 1,
    why: "Reported statement: verb + ㄴ/는다고.",
  },
  {
    q: "선생님이 빨리 ___ 했어요. (told me to come)",
    o: ["오자고", "온다고", "오라고"],
    a: 2,
    why: "Reported command: -(으)라고.",
  },
  {
    q: "바람 때문에 문이 저절로 ___.",
    o: ["열어요", "열려요", "열게 해요"],
    a: 1,
    why: "열리다 is the passive of 열다 (the door opens by itself).",
  },
  {
    q: "엄마가 아이에게 밥을 ___.",
    o: ["먹혀요", "먹어요", "먹여요"],
    a: 2,
    why: "먹이다 is the causative of 먹다 (feed).",
  },
  {
    q: "내일 비가 올 ___ 같아요.",
    o: ["것", "수", "때"],
    a: 0,
    why: "-(으)ㄹ 것 같아요 = it looks like it will.",
  },
  {
    q: "한국에 가 본 ___ 있어요?",
    o: ["수가", "적이", "때가"],
    a: 1,
    why: "-(으)ㄴ 적이 있다 = have done before.",
  },
  {
    q: "여기에서 사진을 찍___ 돼요? (May I take a photo?)",
    o: ["어도", "으면", "지만"],
    a: 0,
    why: "-아/어도 돼요 = may.",
  },
  {
    q: "여기에서 담배를 피우___ 안 돼요.",
    o: ["어도", "면", "지만"],
    a: 1,
    why: "-(으)면 안 돼요 = must not.",
  },
  {
    q: "Essays and news articles normally use…",
    o: ["한다체 (-ㄴ다/-는다)", "해요체 (-요)", "반말 (-어)"],
    a: 0,
    why: "Written style is 한다체.",
  },
  {
    q: "비가 왔다. ___ 소풍을 갔다. (however)",
    o: ["그래서", "그러나", "그리고"],
    a: 1,
    why: "그러나 = however / but.",
  },
  {
    q: "열심히 공부했다. ___ 시험에 합격했다. (therefore)",
    o: ["그러나", "따라서", "하지만"],
    a: 1,
    why: "따라서 = therefore.",
  },
  {
    q: "발이 넓다 means…",
    o: ["To know many people", "To have big feet", "To walk fast"],
    a: 0,
    why: "Body idiom: well-connected.",
  },
  {
    q: "시작이 반이다 means…",
    o: ["The end is near", "Starting is half the job", "Half is enough"],
    a: 1,
    why: "Proverb: getting started is half the work.",
  },
  {
    q: "왜 안 가요? — 오늘 너무 피곤하___.",
    o: ["네요", "거든요", "지 마세요"],
    a: 1,
    why: "-거든요 gives a reason or background.",
  },
  {
    q: "(Surprised) 한국어를 정말 잘 하___!",
    o: ["네요", "거든요", "지 마세요"],
    a: 0,
    why: "-네요 expresses a new discovery.",
  },
  {
    q: "우리 같이 영화 ___?",
    o: ["봤어요", "볼까요", "보세요"],
    a: 1,
    why: "-(으)ㄹ까요? = Shall we...?",
  },
  {
    q: "길이 막히는 ___ 늦었어요.",
    o: ["바람에", "수록", "더라도"],
    a: 0,
    why: "-는 바람에 = because of an unexpected cause.",
  },
  {
    q: "신발을 신은 ___ 들어갔어요.",
    o: ["채로", "때문에", "뿐만"],
    a: 0,
    why: "-(으)ㄴ 채로 = while remaining in that state.",
  },
  {
    q: "이 영화는 볼 ___.",
    o: ["뿐이에요", "만해요", "채예요"],
    a: 1,
    why: "-(으)ㄹ 만하다 = worth doing.",
  },
  {
    say: "내일 회의가 세 시에서 네 시로 바뀌었습니다.",
    q: "Listen. What changed?",
    o: ["The meeting time", "The meeting place", "The meeting topic"],
    a: 0,
    why: "세 시에서 네 시로 바뀌었습니다 = changed from 3 to 4.",
  },
  {
    say: "죄송하지만 오늘은 약속이 있어서 못 가요.",
    q: "Listen. Why can the speaker not go?",
    o: ["They are sick", "They have another appointment", "They have no money"],
    a: 1,
    why: "약속이 있어서 = because I have an appointment.",
  },
  {
    say: "이 길로 쭉 가다가 은행에서 왼쪽으로 도세요.",
    q: "Listen. Where should you turn?",
    o: ["Right at the bank", "Straight at the bank", "Left at the bank"],
    a: 2,
    why: "은행에서 왼쪽으로 = left at the bank.",
  },
  {
    say: "요즘 한국어를 배우는 사람이 많아졌어요.",
    q: "Listen. What does the speaker say?",
    o: [
      "More people are learning Korean",
      "Fewer people learn Korean",
      "Korean is easy",
    ],
    a: 0,
    why: "많아졌어요 = has become more.",
  },
  {
    q: "다음 글의 내용과 같은 것은? 저는 어제 친구와 도서관에서 공부했습니다. 공부가 끝난 후에 같이 저녁을 먹었습니다.",
    o: [
      "혼자 저녁을 먹었다",
      "어제 친구와 공부하고 저녁을 먹었다",
      "오늘 도서관에 갈 것이다",
    ],
    a: 1,
    why: "공부했습니다 + 저녁을 먹었습니다 = studied, then ate dinner together.",
  },

  // ── New set: Grammar & endings (001–030) ─────────────────
  // 001
  {
    q: "어제는 따뜻하___ 오늘은 춥네요.",
    o: ["더니", "지만", "으면"],
    a: 0,
    why: "-더니 contrasts a past observation with the present result.",
  },
  // 002
  {
    q: "은행에 가___ 우체국에도 들렀어요.",
    o: ["는 김에", "는 통에", "는 바람에"],
    a: 0,
    why: "-는 김에 = while I'm at it / since I'm already doing it.",
  },
  // 003
  {
    q: "야근을 하___ 전화를 못 받았어요.",
    o: ["느라고", "더라도", "ㄹ수록"],
    a: 0,
    why: "-느라고 = because of doing (with a negative result).",
  },
  // 004
  {
    q: "집에 도착하___ 비가 쏟아졌어요.",
    o: ["자마자", "면서", "지만"],
    a: 0,
    why: "-자마자 = as soon as.",
  },
  // 005
  {
    q: "도착하___ 연락 주세요.",
    o: ["는 대로", "는 반면", "ㄹ수록"],
    a: 0,
    why: "-는 대로 = as soon as / just as.",
  },
  // 006
  {
    q: "비가 오___ 우산을 챙겼어요.",
    o: ["길래", "더라도", "ㄹ수록"],
    a: 0,
    why: "-길래 = because (I saw/heard that).",
  },
  // 007
  {
    q: "열심히 공부했___ 성적이 올랐어요.",
    o: ["더니", "지만", "으면"],
    a: 0,
    why: "-았/었더니 = after doing X, result Y (first person action).",
  },
  // 008
  {
    q: "발을 헛디뎌서 넘어___.",
    o: ["질 뻔했어요", "질 수 없어요", "지기 마련이에요"],
    a: 0,
    why: "-(으)ㄹ 뻔하다 = almost happened.",
  },
  // 009
  {
    q: "그렇게 부지런한 사람이 늦___.",
    o: ["을 리가 없어요", "을 뻔했어요", "을 만해요"],
    a: 0,
    why: "-(으)ㄹ 리가 없다 = there is no way that…",
  },
  // 010
  {
    q: "노력하면 발전하___.",
    o: ["기 마련이에요", "는 셈이에요", "ㄹ 뻔했어요"],
    a: 0,
    why: "-기 마련이다 = it is bound to happen.",
  },
  // 011
  {
    q: "지금 출발하면 두 시간 걸리___.",
    o: ["는 셈이에요", "기 마련이에요", "ㄹ 리가 없어요"],
    a: 0,
    why: "-는 셈이다 = it amounts to / it counts as.",
  },
  // 012
  {
    q: "생각하___ 더 복잡해져요.",
    o: ["ㄹ수록", "더라도", "기에는"],
    a: 0,
    why: "-(으)ㄹ수록 = the more you do X, the more Y.",
  },
  // 013
  {
    q: "아무리 바쁘___ 식사는 꼭 하세요.",
    o: ["더라도", "ㄹ수록", "자마자"],
    a: 0,
    why: "-더라도 = even if.",
  },
  // 014
  {
    q: "칭찬을 받___ 꾸중만 들었어요.",
    o: ["기는커녕", "기는 하지만", "을 뿐만 아니라"],
    a: 0,
    why: "-기는커녕 = far from doing X.",
  },
  // 015
  {
    q: "맛있___ 조금 짜요.",
    o: ["기는 하지만", "기는커녕", "을수록"],
    a: 0,
    why: "-기는 하지만 = it is true that…, but.",
  },
  // 016
  {
    q: "그는 영어___ 중국어도 잘해요.",
    o: ["뿐만 아니라", "기 마련이고", "는 반면에"],
    a: 0,
    why: "-(으)ㄹ 뿐만 아니라 = not only… but also.",
  },
  // 017
  {
    q: "형은 활발하___ 동생은 조용해요.",
    o: ["는 반면에", "는 김에", "ㄹ수록"],
    a: 0,
    why: "-는 반면에 = on the other hand / whereas.",
  },
  // 018
  {
    q: "방이 넓___ 밝아서 좋아요.",
    o: ["은 데다가", "는 반면에", "ㄹ 리가 없어서"],
    a: 0,
    why: "-은/ㄴ 데다가 = on top of being…",
  },
  // 019
  {
    q: "유학을 가___ 열심히 준비해요.",
    o: ["기 위해서", "는 김에", "자마자"],
    a: 0,
    why: "-기 위해서 = in order to.",
  },
  // 020
  {
    q: "올해는 작년___ 비가 많이 왔어요.",
    o: ["에 비해서", "에 따라서", "에 의해서"],
    a: 0,
    why: "-에 비해서 = compared to.",
  },
  // 021
  {
    q: "잊지 않___ 메모해 두세요.",
    o: ["도록", "더라도", "ㄹ수록"],
    a: 0,
    why: "-도록 = so that.",
  },
  // 022
  {
    q: "너무 어렵___ 혼자 못 했어요.",
    o: ["기에", "ㄹ수록", "자마자"],
    a: 0,
    why: "-기에 = because (of the degree).",
  },
  // 023
  {
    q: "내가 말했___ 왜 안 들었어요?",
    o: ["잖아요", "거든요", "네요"],
    a: 0,
    why: "-잖아요 = as you know / I already told you.",
  },
  // 024
  {
    q: "A: 한국어 잘하시네요. B: 잘 하___.",
    o: ["기는요", "거든요", "네요"],
    a: 0,
    why: "-기는요 politely denies a compliment.",
  },
  // 025
  {
    q: "그는 모르___.",
    o: ["는 척했어요", "는 김에 했어요", "을 뻔했어요"],
    a: 0,
    why: "-는 척하다 = to pretend to.",
  },
  // 026
  {
    q: "결국 시험에 떨어지___.",
    o: ["고 말았어요", "고 나서요", "어야 해요"],
    a: 0,
    why: "-고 말다 = ended up doing (unfortunately).",
  },
  // 027
  {
    q: "더울 테니까 창문을 열___ 두세요.",
    o: ["어", "고", "지"],
    a: 0,
    why: "-아/어 두다 = do in advance and leave it that way.",
  },
  // 028
  {
    q: "문이 열___ 있어요.",
    o: ["려", "어", "고"],
    a: 0,
    why: "열려 있다 = is open (state after passive).",
  },
  // 029
  {
    q: "지금 비가 오___ 있어요.",
    o: ["고", "서", "며"],
    a: 0,
    why: "-고 있다 = present progressive.",
  },
  // 030
  {
    q: "케이크를 다 먹어 ___.",
    o: ["버렸어요", "주었어요", "보았어요"],
    a: 0,
    why: "-아/어 버리다 = do completely (often with regret).",
  },

  // ── New set: Passive (031–040) ───────────────────────────
  // 031
  {
    q: "문이 바람에 닫___.",
    o: ["혔어요", "았어요", "겠어요"],
    a: 0,
    why: "닫히다 is the passive of 닫다.",
  },
  // 032
  {
    q: "도둑이 경찰에게 잡___.",
    o: ["혔어요", "았어요", "었어요"],
    a: 0,
    why: "잡히다 is the passive of 잡다.",
  },
  // 033
  {
    q: "산이 눈으로 덮___.",
    o: ["였어요", "었어요", "았어요"],
    a: 0,
    why: "덮이다 is the passive of 덮다 → 덮였어요.",
  },
  // 034
  {
    q: "목소리가 잘 안 들___.",
    o: ["려요", "어요", "아요"],
    a: 0,
    why: "들리다 is the passive of 듣다.",
  },
  // 035
  {
    q: "길이 공사 때문에 막___.",
    o: ["혔어요", "았어요", "었어요"],
    a: 0,
    why: "막히다 is the passive of 막다.",
  },
  // 036
  {
    q: "그 소식은 이미 알___ 있어요.",
    o: ["려져", "아져", "어져"],
    a: 0,
    why: "알려지다 = to become known.",
  },
  // 037
  {
    q: "유리컵이 깨___.",
    o: ["졌어요", "뜨렸어요", "웠어요"],
    a: 0,
    why: "깨지다 is the passive of 깨다.",
  },
  // 038
  {
    q: "아이가 엄마 품에 안___.",
    o: ["겼어요", "았어요", "었어요"],
    a: 0,
    why: "안기다 is the passive of 안다.",
  },
  // 039
  {
    q: "이 문제는 쉽게 풀___.",
    o: ["려요", "아요", "어요"],
    a: 0,
    why: "풀리다 is the passive of 풀다.",
  },
  // 040
  {
    q: "사진이 잘 찍___.",
    o: ["혔어요", "았어요", "었어요"],
    a: 0,
    why: "찍히다 is the passive of 찍다.",
  },

  // ── New set: Causative (041–048) ─────────────────────────
  // 041
  {
    q: "엄마가 아이에게 약을 먹___.",
    o: ["였어요", "었어요", "았어요"],
    a: 0,
    why: "먹이다 is the causative of 먹다 → 먹였어요.",
  },
  // 042
  {
    q: "손님을 방에 들___.",
    o: ["였어요", "었어요", "았어요"],
    a: 0,
    why: "들이다 is the causative of 들다 → 들였어요.",
  },
  // 043
  {
    q: "아이에게 옷을 입___.",
    o: ["혔어요", "었어요", "았어요"],
    a: 0,
    why: "입히다 is the causative of 입다 → 입혔어요.",
  },
  // 044
  {
    q: "동생을 웃___.",
    o: ["겼어요", "었어요", "았어요"],
    a: 0,
    why: "웃기다 is the causative of 웃다 → 웃겼어요.",
  },
  // 045
  {
    q: "아기를 재___.",
    o: ["웠어요", "었어요", "았어요"],
    a: 0,
    why: "재우다 is the causative of 자다 → 재웠어요.",
  },
  // 046
  {
    q: "밥을 태___.",
    o: ["웠어요", "었어요", "았어요"],
    a: 0,
    why: "태우다 is the causative of 타다 → 태웠어요.",
  },
  // 047
  {
    q: "차를 세___.",
    o: ["웠어요", "었어요", "았어요"],
    a: 0,
    why: "세우다 is the causative of 서다 → 세웠어요.",
  },
  // 048
  {
    q: "그는 나를 오래 기다리___.",
    o: ["게 했어요", "고 했어요", "지 했어요"],
    a: 0,
    why: "-게 하다 = to make/let someone do.",
  },

  // ── New set: Reported speech (049–052) ───────────────────
  // 049
  {
    q: "친구가 어디에 ___ 물었어요.",
    o: ["가냐고", "간다고", "가라고"],
    a: 0,
    why: "Reported question: -냐고.",
  },
  // 050
  {
    q: "엄마가 밥을 먹___ 했어요.",
    o: ["으라고", "는다고", "냐고"],
    a: 0,
    why: "Reported command: -(으)라고.",
  },
  // 051
  {
    q: "친구가 같이 가___ 했어요.",
    o: ["자고", "라고", "냐고"],
    a: 0,
    why: "Reported suggestion: -자고.",
  },
  // 052
  {
    q: "선생님이 내일 시험이 ___ 하셨어요.",
    o: ["있다고", "있냐고", "있으라고"],
    a: 0,
    why: "Reported statement: -다고.",
  },

  // ── New set: Idioms (053–066) ────────────────────────────
  // 053
  {
    q: "눈이 높다 means…",
    o: ["To have high standards", "To have good eyesight", "To be tall"],
    a: 0,
    why: "Idiom: picky / has high expectations.",
  },
  // 054
  {
    q: "손이 크다 means…",
    o: ["To be generous with money", "To have big hands", "To be clumsy"],
    a: 0,
    why: "Idiom: spends freely / generous.",
  },
  // 055
  {
    q: "귀가 얇다 means…",
    o: ["To be easily swayed", "To have small ears", "To hear well"],
    a: 0,
    why: "Idiom: easily influenced by others' words.",
  },
  // 056
  {
    q: "입이 무겁다 means…",
    o: ["To keep secrets well", "To talk a lot", "To be hungry"],
    a: 0,
    why: "Idiom: tight-lipped, discreet.",
  },
  // 057
  {
    q: "간이 크다 means…",
    o: ["To be bold", "To have a big liver", "To be healthy"],
    a: 0,
    why: "Idiom: fearless / audacious.",
  },
  // 058
  {
    q: "얼굴이 두껍다 means…",
    o: ["To be shameless", "To have a wide face", "To be handsome"],
    a: 0,
    why: "Idiom: thick-skinned, no shame.",
  },
  // 059
  {
    q: "눈코 뜰 새 없다 means…",
    o: ["To be extremely busy", "To be blind", "To sleep well"],
    a: 0,
    why: "Idiom: no time even to open one's eyes and nose.",
  },
  // 060
  {
    q: "발등에 불이 떨어지다 means…",
    o: ["To face an urgent crisis", "To burn one's foot", "To dance"],
    a: 0,
    why: "Idiom: fire has fallen on one's foot — urgent.",
  },
  // 061
  {
    q: "누워서 떡 먹기 means…",
    o: ["Very easy", "Very tiring", "Very delicious"],
    a: 0,
    why: "Idiom: as easy as eating rice cake lying down.",
  },
  // 062
  {
    q: "우물 안 개구리 means…",
    o: ["A narrow-minded person", "A good swimmer", "A noisy person"],
    a: 0,
    why: "Idiom: frog in a well — limited perspective.",
  },
  // 063
  {
    q: "하늘의 별 따기 means…",
    o: ["Extremely difficult", "Very romantic", "A clear night"],
    a: 0,
    why: "Idiom: like plucking a star from the sky.",
  },
  // 064
  {
    q: "원숭이도 나무에서 떨어진다 means…",
    o: [
      "Even experts make mistakes",
      "Monkeys are clumsy",
      "Trees are dangerous",
    ],
    a: 0,
    why: "Proverb: even a monkey falls from a tree.",
  },
  // 065
  {
    q: "빈 수레가 요란하다 means…",
    o: [
      "Empty vessels make the most noise",
      "Carts are loud",
      "Silence is golden",
    ],
    a: 0,
    why: "Proverb: the least knowledgeable talk the most.",
  },
  // 066
  {
    q: "티끌 모아 태산 means…",
    o: ["Small savings add up", "Mountains are dirty", "Dust is harmful"],
    a: 0,
    why: "Proverb: gather dust to make a mountain.",
  },

  // ── New set: Proverbs (067–072) ──────────────────────────
  // 067
  {
    q: "가는 말이 고와야 오는 말이 곱다 means…",
    o: [
      "Speak kindly to be spoken to kindly",
      "Words travel fast",
      "Silence is best",
    ],
    a: 0,
    why: "Proverb about reciprocating kind speech.",
  },
  // 068
  {
    q: "고생 끝에 낙이 온다 means…",
    o: [
      "After hardship comes joy",
      "Hard work is pointless",
      "Rest is important",
    ],
    a: 0,
    why: "Proverb: no pain, no gain.",
  },
  // 069
  {
    q: "백지장도 맞들면 낫다 means…",
    o: ["Two heads are better than one", "Paper is light", "Work alone"],
    a: 0,
    why: "Proverb: even a sheet of paper is easier lifted together.",
  },
  // 070
  {
    q: "발 없는 말이 천리 간다 means…",
    o: ["Words travel fast", "Walking is slow", "Rumors are false"],
    a: 0,
    why: "Proverb: word without feet travels a thousand li.",
  },
  // 071
  {
    q: "세 살 버릇 여든까지 간다 means…",
    o: [
      "Habits last a lifetime",
      "Children are forgetful",
      "Age brings wisdom",
    ],
    a: 0,
    why: "Proverb: habits formed at three last to eighty.",
  },
  // 072
  {
    q: "열 번 찍어 안 넘어가는 나무 없다 means…",
    o: ["Persistence pays off", "Trees are strong", "Give up early"],
    a: 0,
    why: "Proverb: chop ten times and the tree will fall.",
  },

  // ── New set: Advanced vocabulary (073–080) ───────────────
  // 073
  {
    q: "아쉽다 = ?",
    o: [
      "To feel it's a shame / not quite enough",
      "To be angry",
      "To be tired",
    ],
    a: 0,
    why: "아쉽다 = regrettable, leaving something to be desired.",
  },
  // 074
  {
    q: "억울하다 = ?",
    o: ["To feel wronged / unfair", "To be bored", "To be shy"],
    a: 0,
    why: "억울하다 = to feel unjustly treated.",
  },
  // 075
  {
    q: "뿌듯하다 = ?",
    o: ["To feel proud and satisfied", "To feel sick", "To feel lonely"],
    a: 0,
    why: "뿌듯하다 = a swelling sense of pride/satisfaction.",
  },
  // 076
  {
    q: "서운하다 = ?",
    o: ["To feel hurt / let down", "To be hungry", "To be excited"],
    a: 0,
    why: "서운하다 = disappointed by someone's behavior.",
  },
  // 077
  {
    q: "답답하다 = ?",
    o: ["To feel stifled / frustrated", "To be refreshing", "To be loud"],
    a: 0,
    why: "답답하다 = stuffy, stifling, frustrating.",
  },
  // 078
  {
    q: "귀찮다 = ?",
    o: ["To be bothersome / a hassle", "To be noisy", "To be cold"],
    a: 0,
    why: "귀찮다 = annoying, tiresome to do.",
  },
  // 079
  {
    q: "떨리다 = ?",
    o: ["To tremble / be nervous", "To fall down", "To be surprised"],
    a: 0,
    why: "떨리다 = to shake with nerves or excitement.",
  },
  // 080
  {
    q: "속상하다 = ?",
    o: ["To be distressed / upset", "To be pleased", "To be calm"],
    a: 0,
    why: "속상하다 = upset, distressed inside.",
  },

  // ── New set: Discourse connectors (081–087) ──────────────
  // 081
  {
    q: "게다가 = ?",
    o: ["Moreover", "However", "Therefore"],
    a: 0,
    why: "게다가 adds information.",
  },
  // 082
  {
    q: "오히려 = ?",
    o: ["Rather / on the contrary", "In addition", "For example"],
    a: 0,
    why: "오히려 expresses the opposite of what is expected.",
  },
  // 083
  {
    q: "비로소 = ?",
    o: ["Only then", "Always", "Suddenly"],
    a: 0,
    why: "비로소 = finally, only at that point.",
  },
  // 084
  {
    q: "여전히 = ?",
    o: ["Still / as before", "Already", "Never"],
    a: 0,
    why: "여전히 = unchanged from before.",
  },
  // 085
  {
    q: "겨우 = ?",
    o: ["Barely / with difficulty", "Easily", "Quickly"],
    a: 0,
    why: "겨우 = only just, barely.",
  },
  // 086
  {
    q: "도저히 = ?",
    o: ["Absolutely (cannot)", "Certainly (will)", "Probably"],
    a: 0,
    why: "도저히 is used with negatives for 'by no means'.",
  },
  // 087
  {
    q: "좀처럼 = ?",
    o: ["Hardly ever (with negatives)", "Very often", "Right away"],
    a: 0,
    why: "좀처럼 + negative = rarely, hardly.",
  },

  // ── New set: Honorifics (088–094) ────────────────────────
  // 088
  {
    q: "Honorific of 먹다:",
    o: ["드시다 / 잡수시다", "먹이다", "먹히다"],
    a: 0,
    why: "드시다 and 잡수시다 are honorific forms of 먹다.",
  },
  // 089
  {
    q: "Honorific of 있다:",
    o: ["계시다", "있으시다", "있히다"],
    a: 0,
    why: "계시다 is the honorific of 있다 (existence).",
  },
  // 090
  {
    q: "Honorific of 자다:",
    o: ["주무시다", "재우다", "자시다"],
    a: 0,
    why: "주무시다 is the honorific of 자다.",
  },
  // 091
  {
    q: "Honorific of 아프다:",
    o: ["편찮으시다", "아프시다", "아프하다"],
    a: 0,
    why: "편찮으시다 is the honorific of 아프다.",
  },
  // 092
  {
    q: "Honorific word for 나이:",
    o: ["연세", "나잇살", "살"],
    a: 0,
    why: "연세 is the honorific of 나이.",
  },
  // 093
  {
    q: "Humble word for 만나다:",
    o: ["뵙다", "만나시다", "만남"],
    a: 0,
    why: "뵙다 is the humble form of 만나다.",
  },
  // 094
  {
    q: "Humble word for 묻다 (to ask):",
    o: ["여쭙다", "물으시다", "묻히다"],
    a: 0,
    why: "여쭙다 is the humble form of 묻다.",
  },

  // ── New set: Counters (095–097) ──────────────────────────
  // 095
  {
    q: "학생 세 ___ = three students",
    o: ["명", "마리", "권"],
    a: 0,
    why: "명 counts people.",
  },
  // 096
  {
    q: "고양이 두 ___ = two cats",
    o: ["마리", "명", "장"],
    a: 0,
    why: "마리 counts animals.",
  },
  // 097
  {
    q: "책 다섯 ___ = five books",
    o: ["권", "장", "대"],
    a: 0,
    why: "권 counts books.",
  },

  // ── New set: Listening (098–099) ─────────────────────────
  // 098
  {
    say: "죄송하지만 지금은 상담이 어렵습니다. 오후 세 시 이후에 다시 와 주세요.",
    q: "Listen. What should the person do?",
    o: ["Come back after 3 p.m.", "Come back tomorrow", "Call at 3 a.m."],
    a: 0,
    why: "오후 세 시 이후에 다시 와 주세요 = please come back after 3 p.m.",
  },
  // 099
  {
    say: "지하철을 타고 두 정거장 가서 3번 출구로 나오면 바로 앞에 있어요.",
    q: "Listen. Where is the place?",
    o: [
      "Right in front of exit 3",
      "Across from the station",
      "Inside the subway",
    ],
    a: 0,
    why: "3번 출구로 나오면 바로 앞 = right in front of exit 3.",
  },

  // ── New set: Reading comprehension (100) ─────────────────
  // 100
  {
    q: "다음 글의 내용과 같은 것은? 저는 지난주에 이사를 했습니다. 짐이 많아서 친구들이 도와주었습니다. 덕분에 하루 만에 이사를 끝냈습니다.",
    o: [
      "친구들의 도움으로 하루 만에 이사했다",
      "혼자서 이사를 했다",
      "이사를 다음 주로 미뤘다",
    ],
    a: 0,
    why: "친구들이 도와주었습니다 + 하루 만에 끝냈습니다 = finished in one day thanks to friends' help.",
  },
];
