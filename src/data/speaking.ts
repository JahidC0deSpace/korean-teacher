export const sentences: [string, string, string][] = [
  ["안녕하세요.", "annyeonghaseyo", "Hello."],
  ["안녕히 가세요.", "annyeonghi gaseyo", "Goodbye (to someone leaving)."],
  ["감사합니다.", "gamsahamnida", "Thank you."],
  ["죄송합니다.", "joesonghamnida", "I am sorry."],
  ["이름이 뭐예요?", "ireumi mwoyeyo", "What is your name?"],
  ["저는 학생이에요.", "jeoneun haksaengieyo", "I am a student."],
  ["만나서 반가워요.", "mannaseo bangawoyo", "Nice to meet you."],
  ["몇 살이에요?", "myeot sarieyo", "How old are you?"],
  [
    "저는 방글라데시에서 왔어요.",
    "jeoneun banggeulladesieseo wasseoyo",
    "I came from Bangladesh.",
  ],
  ["한국어를 공부해요.", "hangugeoreul gongbuhaeyo", "I study Korean."],
  ["물 주세요.", "mul juseyo", "Water, please."],
  ["이거 주세요.", "igeo juseyo", "Please give me this."],
  ["화장실이 어디예요?", "hwajangsiri eodiyeyo", "Where is the restroom?"],
  ["얼마예요?", "eolmayeyo", "How much is it?"],
  ["맛있어요.", "masisseoyo", "It is delicious."],
  ["오늘 날씨가 좋아요.", "oneul nalssiga joayo", "The weather is nice today."],
  ["천천히 말해 주세요.", "cheoncheonhi malhae juseyo", "Please speak slowly."],
  [
    "다시 한번 말해 주세요.",
    "dasi hanbeon malhae juseyo",
    "Please say it once more.",
  ],
  ["잘 모르겠어요.", "jal moreugesseoyo", "I do not understand well."],
  ["도와 주세요.", "dowa juseyo", "Please help me."],
];
export const dialogue: { say: string; en: string; o: string[]; a: number }[] = [
  {
    say: "어서 오세요.",
    en: "Welcome!",
    o: ["커피 주세요.", "안녕히 가세요.", "미안해요."],
    a: 0,
  },
  {
    say: "따뜻한 거 드릴까요?",
    en: "Would you like a hot one?",
    o: ["아니요, 학생이에요.", "네, 따뜻한 거 주세요.", "저는 한국에 가요."],
    a: 1,
  },
  {
    say: "오천 원이에요.",
    en: "It is 5,000 won.",
    o: ["안녕하세요?", "여기 있어요.", "물이 좋아요."],
    a: 1,
  },
];
export interface Scene {
  id: string;
  title: string;
  turns: typeof dialogue;
}
export const scenes: Scene[] = [
  { id: "cafe", title: "☕ Café", turns: dialogue },
  {
    id: "restaurant",
    title: "🍚 Restaurant",
    turns: [
      {
        say: "몇 분이세요?",
        en: "How many people?",
        o: ["세 개예요.", "두 명이에요.", "삼천 원이에요."],
        a: 1,
      },
      {
        say: "뭐 드릴까요?",
        en: "What would you like?",
        o: ["어제 갔어요.", "저는 의사예요.", "비빔밥 주세요."],
        a: 2,
      },
      {
        say: "맵게 해 드릴까요?",
        en: "Shall I make it spicy?",
        o: ["안 맵게 해 주세요.", "학교에 가요.", "여기 없어요."],
        a: 0,
      },
      {
        say: "맛있게 드세요.",
        en: "Enjoy your meal.",
        o: ["안녕히 계세요.", "잘 먹겠습니다.", "죄송해요."],
        a: 1,
      },
    ],
  },
  {
    id: "shop",
    title: "🛍️ Shop",
    turns: [
      {
        say: "뭐 찾으세요?",
        en: "What are you looking for?",
        o: ["내일 만나요.", "네, 맞아요.", "그냥 구경해요."],
        a: 2,
      },
      {
        say: "이거 어때요?",
        en: "How about this one?",
        o: ["너무 비싸요.", "저는 학생이에요.", "화장실이 어디예요?"],
        a: 0,
      },
      {
        say: "만 원이에요.",
        en: "It is 10,000 won.",
        o: ["맛있어요.", "좀 깎아 주세요.", "안녕하세요."],
        a: 1,
      },
      {
        say: "카드로 하시겠어요?",
        en: "Will you pay by card?",
        o: ["네, 카드로 할게요.", "다음 주예요.", "아니요, 학생이에요."],
        a: 0,
      },
    ],
  },
  {
    id: "directions",
    title: "🚇 Directions",
    turns: [
      {
        say: "어디에 가세요?",
        en: "Where are you going?",
        o: ["밥을 먹었어요.", "사천 원이에요.", "지하철역에 가요."],
        a: 2,
      },
      {
        say: "저기 앞으로 쭉 가세요.",
        en: "Go straight ahead.",
        o: ["감사합니다.", "미안해요.", "처음 뵙겠습니다."],
        a: 0,
      },
      {
        say: "멀지 않아요. 5분이에요.",
        en: "It is not far. 5 minutes.",
        o: ["저는 학생이에요.", "안녕히 가세요.", "네, 알겠어요. 감사합니다."],
        a: 2,
      },
    ],
  },
];
