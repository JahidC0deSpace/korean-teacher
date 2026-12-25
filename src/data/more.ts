export const strokes: Record<string, string> = {
  ㅏ: "1 ↓ vertical; 2 → short stroke at middle right",
  ㅓ: "1 → short stroke at middle left; 2 ↓ vertical",
  ㅗ: "1 ↓ short stroke on top; 2 → long horizontal",
  ㅜ: "1 → long horizontal; 2 ↓ short stroke below",
  ㅡ: "1 → one horizontal line",
  ㅣ: "1 ↓ one vertical line",
  ㅑ: "Like ㅏ with two short strokes →",
  ㅕ: "Like ㅓ with two short strokes ←",
  ㅛ: "Like ㅗ with two short strokes ↓",
  ㅠ: "Like ㅜ with two short strokes ↓",
  ㄱ: "1 → across, then ↓ down, in one motion",
  ㄴ: "1 ↓ down, then → right, in one motion",
  ㄷ: "1 → top line; 2 ↓ then → (ㄴ shape)",
  ㄹ: "Zigzag: → ↓ → ↓ →",
  ㅁ: "1 ↓ left side; 2 → top then ↓ right side; 3 → bottom",
  ㅂ: "1 ↓ left; 2 ↓ right; 3 → middle bar; 4 → bottom bar",
  ㅅ: "1 ↙ from top down-left; 2 ↘ from middle down-right",
  ㅇ: "1 one circle, counter-clockwise from the top",
  ㅈ: "1 → top line; 2 ↙; 3 ↘",
  ㅊ: "1 short ↓ tick; 2 → line; 3 ↙; 4 ↘",
  ㅋ: "Like ㄱ plus 1 → middle line",
  ㅌ: "Like ㄷ plus 1 → middle line",
  ㅍ: "1 → top; 2 ↓ left leg; 3 ↓ right leg; 4 → bottom",
  ㅎ: "1 short ↓; 2 → line; 3 circle",
};
export const doubles: Record<string, string> = {
  ㄲ: "ㄱ",
  ㄸ: "ㄷ",
  ㅃ: "ㅂ",
  ㅆ: "ㅅ",
  ㅉ: "ㅈ",
};
export const compound: Record<string, string> = {
  ㅐ: "ㅏ+ㅣ",
  ㅔ: "ㅓ+ㅣ",
  ㅒ: "ㅑ+ㅣ",
  ㅖ: "ㅕ+ㅣ",
  ㅘ: "ㅗ+ㅏ",
  ㅙ: "ㅗ+ㅐ",
  ㅚ: "ㅗ+ㅣ",
  ㅝ: "ㅜ+ㅓ",
  ㅞ: "ㅜ+ㅔ",
  ㅟ: "ㅜ+ㅣ",
  ㅢ: "ㅡ+ㅣ",
};
export const mouth: [string, string][] = [
  [
    "ㄱ ㅋ ㄲ",
    "Back of the tongue touches the soft palate. ㄱ is gentle, ㅋ has a strong puff of air, ㄲ is tight in the throat with no puff.",
  ],
  ["ㄷ ㅌ ㄸ ㄴ ㄹ", "Tongue tip touches the ridge behind the upper teeth."],
  ["ㅂ ㅍ ㅃ ㅁ", "Both lips close. ㅍ releases a puff, ㅃ is tense."],
  [
    "ㅅ ㅆ",
    "Tongue tip near the ridge; air hisses through. ㅆ is longer and tenser.",
  ],
  ["ㅈ ㅊ ㅉ", "Front of the tongue touches the hard palate."],
  ["ㅏ", "Mouth wide open, tongue low."],
  ["ㅓ", "Mouth half open, lips relaxed, tongue slightly back."],
  ["ㅗ ㅜ", "Lips rounded; ㅜ is pushed further forward."],
  ["ㅡ ㅣ", "Lips flat/spread; ㅡ tongue back, ㅣ tongue forward and high."],
];
export const pairs: [string, string][][] = [
  [
    ["굴", "oyster"],
    ["쿨", "cool"],
    ["꿀", "honey"],
  ],
  [
    ["달", "moon"],
    ["탈", "mask"],
    ["딸", "daughter"],
  ],
  [
    ["불", "fire"],
    ["풀", "grass"],
    ["뿔", "horn"],
  ],
  [
    ["자다", "to sleep"],
    ["차다", "to be cold"],
    ["짜다", "to be salty"],
  ],
];
export const sents = [
  {
    en: "I eat rice.",
    bn: "আমি ভাত খাই।",
    w: ["저는", "밥을", "먹어요"],
    d: "밥이",
    why: "밥 is the object (the thing eaten), so it takes 을/를, not the subject marker 이/가.",
    l: 1,
  },
  {
    en: "I go to school.",
    bn: "আমি স্কুলে যাই।",
    w: ["저는", "학교에", "가요"],
    d: "학교에서",
    why: "에 marks a destination with 가다. 에서 is for where an action happens.",
    l: 1,
  },
  {
    en: "I study at the library.",
    bn: "আমি লাইব্রেরিতে পড়ি।",
    w: ["저는", "도서관에서", "공부해요"],
    d: "도서관에",
    why: "공부하다 is an action done at a place, so use 에서.",
    l: 1,
  },
  {
    en: "A friend is coming.",
    bn: "বন্ধু আসছে।",
    w: ["친구가", "와요"],
    d: "친구를",
    why: "The friend does the action (subject), so 가, not the object marker 를.",
    l: 1,
  },
  {
    en: "I ate kimchi.",
    bn: "আমি কিমচি খেয়েছি।",
    w: ["저는", "김치를", "먹었어요"],
    d: "먹어요",
    why: "Past tense needs 었어요. 먹어요 is present.",
    l: 2,
  },
  {
    en: "I will go to Korea.",
    bn: "আমি কোরিয়া যাব।",
    w: ["저는", "한국에", "갈", "거예요"],
    d: "가요",
    why: "Future uses stem + (으)ㄹ 거예요: 갈 거예요.",
    l: 2,
  },
  {
    en: "Please eat well. (respectful)",
    bn: "ভালো করে খেয়ে নিন (সম্মানসূচক)।",
    w: ["많이", "드세요"],
    d: "먹어요",
    why: "Use the honorific 드세요 when speaking respectfully to someone.",
    l: 2,
  },
  {
    en: "I do not eat meat.",
    bn: "আমি মাংস খাই না।",
    w: ["저는", "고기를", "안", "먹어요"],
    d: "못",
    why: "안 = do not (choice). 못 = cannot (inability).",
    l: 2,
  },
];
const O = (a: string, b: string, c: string, d: string): [string, string][] => [
  [a, b],
  [c, d],
];
export const roles: {
  id: string;
  t: string;
  lv: number;
  turns: {
    say: string;
    en: string;
    o: [string, string][];
    a: number;
    why: string;
  }[];
}[] = [
  {
    id: "intro",
    t: "Self-introduction",
    lv: 1,
    turns: [
      {
        say: "이름이 뭐예요?",
        en: "What is your name?",
        o: O("저는 민수예요.", "I am Minsu.", "감사합니다.", "Thank you."),
        a: 0,
        why: '뭐예요 asks "what"; answer with 저는 + name + 예요/이에요.',
      },
      {
        say: "어디에서 왔어요?",
        en: "Where are you from?",
        o: O(
          "저는 방글라데시에서 왔어요.",
          "I am from Bangladesh.",
          "저는 내일 가요.",
          "I go tomorrow.",
        ),
        a: 0,
        why: "어디 = where; 에서 왔어요 = came from.",
      },
    ],
  },
  {
    id: "food",
    t: "Ordering food",
    lv: 1,
    turns: [
      {
        say: "뭐 드릴까요?",
        en: "What would you like?",
        o: O(
          "비빔밥 하나 주세요.",
          "One bibimbap, please.",
          "안녕히 가세요.",
          "Goodbye.",
        ),
        a: 0,
        why: "Item + count + 주세요 is how to order.",
      },
      {
        say: "더 필요하세요?",
        en: "Do you need anything else?",
        o: O(
          "물도 주세요.",
          "Water too, please.",
          "화장실이 어디예요?",
          "Where is the restroom?",
        ),
        a: 0,
        why: '도 means "also"; it fits "anything else?".',
      },
    ],
  },
  {
    id: "shop",
    t: "Shopping",
    lv: 1,
    turns: [
      {
        say: "뭘 찾으세요?",
        en: "What are you looking for?",
        o: O(
          "모자를 찾아요.",
          "I am looking for a hat.",
          "저는 학생이에요.",
          "I am a student.",
        ),
        a: 0,
        why: "Answer with the object + 를 + verb.",
      },
      {
        say: "만 원이에요.",
        en: "It is 10,000 won.",
        o: O(
          "조금 깎아 주세요.",
          "Please lower it a little.",
          "맛있어요.",
          "It is delicious.",
        ),
        a: 0,
        why: "깎아 주세요 = please give a discount.",
      },
    ],
  },
  {
    id: "dir",
    t: "Asking for directions",
    lv: 1,
    turns: [
      {
        say: "어디에 가세요?",
        en: "Where are you going?",
        o: O(
          "지하철역에 가요.",
          "I am going to the subway station.",
          "어제 갔어요.",
          "I went yesterday.",
        ),
        a: 0,
        why: 'Destination + 에 + 가요 answers a present "where".',
      },
      {
        say: "쭉 가서 오른쪽으로 가세요.",
        en: "Go straight, then turn right.",
        o: O("감사합니다.", "Thank you.", "얼마예요?", "How much?"),
        a: 0,
        why: "Thank the person who helped you.",
      },
    ],
  },
  {
    id: "travel",
    t: "Travelling (taxi)",
    lv: 2,
    turns: [
      {
        say: "어디까지 가세요?",
        en: "Where to?",
        o: O(
          "공항까지 가 주세요.",
          "Please go to the airport.",
          "공부해요.",
          "I study.",
        ),
        a: 0,
        why: "까지 = up to; 가 주세요 = please go.",
      },
      {
        say: "삼십 분쯤 걸려요.",
        en: "It takes about 30 minutes.",
        o: O(
          "알겠습니다.",
          "Understood.",
          "이름이 뭐예요?",
          "What is your name?",
        ),
        a: 0,
        why: "알겠습니다 acknowledges information politely.",
      },
    ],
  },
  {
    id: "friends",
    t: "Meeting friends",
    lv: 2,
    turns: [
      {
        say: "주말에 뭐 했어요?",
        en: "What did you do on the weekend?",
        o: O(
          "영화를 봤어요.",
          "I watched a movie.",
          "영화를 볼 거예요.",
          "I will watch a movie.",
        ),
        a: 0,
        why: "했어요 is past, so answer in the past: 봤어요.",
      },
      {
        say: "같이 갈래요?",
        en: "Shall we go together?",
        o: O(
          "좋아요, 같이 가요!",
          "Sure, let's go!",
          "아니요, 고양이예요.",
          "No, it is a cat.",
        ),
        a: 0,
        why: "좋아요 accepts an invitation.",
      },
    ],
  },
  {
    id: "uni",
    t: "University life",
    lv: 3,
    turns: [
      {
        say: "무슨 질문이에요?",
        en: "What is your question?",
        o: O(
          "수업 시간을 알고 싶어요.",
          "I would like to know the class time.",
          "밥 먹었어요.",
          "I ate.",
        ),
        a: 0,
        why: "-고 싶어요 = want to; it fits a question to a professor.",
      },
      {
        say: "월요일 아홉 시예요.",
        en: "It is Monday at nine.",
        o: O(
          "감사합니다, 교수님.",
          "Thank you, professor.",
          "고마워.",
          "Thanks (casual).",
        ),
        a: 0,
        why: "Use polite/formal speech with a professor, not casual 반말.",
      },
    ],
  },
  {
    id: "work",
    t: "Workplace",
    lv: 3,
    turns: [
      {
        say: "보고서는 다 됐어요?",
        en: "Is the report done?",
        o: O(
          "네, 오후까지 보내 드리겠습니다.",
          "Yes, I will send it by the afternoon.",
          "아니, 몰라.",
          "No, I do not know.",
        ),
        a: 0,
        why: "Formal -겠습니다 with 드리다 (humble give) suits a manager.",
      },
      {
        say: "회의는 몇 시예요?",
        en: "What time is the meeting?",
        o: O(
          "세 시에 시작합니다.",
          "It starts at three (formal).",
          "세 시에 시작해.",
          "It starts at three (casual).",
        ),
        a: 0,
        why: "Workplaces use formal -ㅂ니다.",
      },
    ],
  },
];
export const texts: {
  id: string;
  t: string;
  min: number;
  k: string;
  g: Record<string, string>;
  q: [string, string[]][];
}[] = [
  {
    id: "r1",
    t: "Self-introduction",
    min: 0,
    k: "안녕하세요. 저는 민수예요. 저는 학생이에요. 한국에 살아요.",
    g: {
      저는: "I (topic)",
      민수예요: "am Minsu",
      학생이에요: "am a student",
      한국에: "in Korea",
      살아요: "live",
    },
    q: [
      ["What is Minsu?", ["A student", "A teacher", "A doctor"]],
      ["Where does he live?", ["Korea", "Japan", "China"]],
    ],
  },
  {
    id: "r2",
    t: "A message",
    min: 2,
    k: "수진 씨, 내일 학교에서 만나요. 오후 두 시에 도서관 앞에서 봐요. 책을 가져오세요.",
    g: {
      내일: "tomorrow",
      학교에서: "at school",
      만나요: "let's meet",
      오후: "afternoon",
      두: "two",
      시에: "at … o'clock",
      도서관: "library",
      앞에서: "in front of",
      봐요: "see",
      책을: "book (object)",
      가져오세요: "please bring",
    },
    q: [
      ["When do they meet?", ["2 pm", "2 am", "Next week"]],
      ["Where?", ["In front of the library", "At home", "At a café"]],
    ],
  },
  {
    id: "r3",
    t: "A library notice",
    min: 4,
    k: "알림: 도서관은 월요일부터 금요일까지 아침 아홉 시에 문을 엽니다. 주말에는 쉽니다. 음식을 먹을 수 없습니다.",
    g: {
      알림: "notice",
      월요일부터: "from Monday",
      금요일까지: "until Friday",
      아침: "morning",
      아홉: "nine",
      문을: "the door",
      엽니다: "opens",
      주말에는: "on weekends",
      쉽니다: "is closed (rests)",
      음식을: "food (object)",
      먹을: "to eat",
      수: "way/ability",
      없습니다: "there is not (cannot)",
    },
    q: [
      ["When is the library closed?", ["Weekends", "Mondays", "Every night"]],
      ["Is eating allowed?", ["No", "Yes", "Only water"]],
    ],
  },
];
export const bn: [string, string][] = [
  [
    "বাক্যের গঠন",
    'বাংলার মতো কোরিয়ানেও ক্রিয়া বাক্যের শেষে বসে: "আমি ভাত খাই" = 저는 밥을 먹어요 (আমি ভাত খাই)। তাই ক্রিয়াকে সবশেষে রাখুন।',
  ],
  [
    "কণিকা (Particle) বনাম বিভক্তি",
    "বাংলায় কারক-বিভক্তি (কে, তে, র) শব্দের সাথে লেগে থাকে। কোরিয়ানে 을/를, 에, 에서, 은/는 নামশব্দের পরে বসে এবং আলাদা কণিকা হিসেবে কাজ করে। কর্ম-এর জন্য 을/를, গন্তব্যের জন্য 에 ব্যবহার করুন।",
  ],
  [
    "은/는 (প্রসঙ্গ-চিহ্ন)",
    'বাংলায় এর সরাসরি সমতুল নেই। "আমি তো..." বা "আমার কথা বললে..." ধরনের জোর বা প্রসঙ্গ বোঝাতে 은/는 ব্যবহার হয়। ব্যঞ্জনান্ত শব্দের পরে 은, স্বরান্ত শব্দের পরে 는।',
  ],
  [
    "সম্মান ও ভদ্রতা",
    "বাংলায় তুই/তুমি/আপনি আছে; কোরিয়ানে ক্রিয়ার শেষে -요 (ভদ্র), -ㅂ니다 (আনুষ্ঠানিক) এবং 드세요 (সম্মানসূচক) ব্যবহার হয়। শিক্ষক বা বসের সাথে কখনো বন্ধুদের মতো (반말) বলবেন না।",
  ],
  [
    "উচ্চারণ (সম্পূরক নির্দেশ মাত্র)",
    "বাংলা বর্ণ দিয়ে কোরিয়ান ধ্বনি পুরোপুরি লেখা যায় না। ㅋ ㅌ ㅍ ㅊ = খ থ ফ চ-এর মতো (শ্বাসসহ); ㄲ ㄸ ㅃ = শক্ত, শ্বাসহীন। ㅡ ধ্বনিটি বাংলায় নেই। সবসময় কোরিয়ান অডিও শুনে অনুশীলন করুন।",
  ],
];

sents.push(
  {
    en: "I want to eat kimchi.",
    bn: "আমি কিমচি খেতে চাই।",
    w: ["저는", "김치를", "먹고", "싶어요"],
    d: "먹을",
    why: '"Want to" = verb stem + 고 싶어요: 먹고 싶어요.',
    l: 2,
  },
  {
    en: "I can speak Korean.",
    bn: "আমি কোরিয়ান বলতে পারি।",
    w: ["저는", "한국어를", "할", "수", "있어요"],
    d: "해요",
    why: '"Can" = stem + (으)ㄹ 수 있어요: 하다 becomes 할 수 있어요.',
    l: 2,
  },
  {
    en: "I am a doctor.",
    bn: "আমি একজন ডাক্তার।",
    w: ["저는", "의사예요"],
    d: "의사이에요",
    why: "After a vowel (사) use 예요, not 이에요.",
    l: 1,
  },
  {
    en: "I also drink coffee.",
    bn: "আমিও কফি খাই।",
    w: ["저는", "커피도", "마셔요"],
    d: "커피가",
    why: '도 means "also"; it takes the place of the particle on 커피.',
    l: 1,
  },
  {
    en: "I go to school by bus.",
    bn: "আমি বাসে করে স্কুলে যাই।",
    w: ["저는", "버스로", "학교에", "가요"],
    d: "버스에서",
    why: "로 marks the means of transport.",
    l: 2,
  },
  {
    en: "It is tasty but expensive.",
    bn: "সুস্বাদু কিন্তু দামি।",
    w: ["맛있지만", "비싸요"],
    d: "맛있고",
    why: '-지만 means "but"; -고 means "and".',
    l: 2,
  },
);
texts.push(
  {
    id: "r4",
    t: "At the café",
    min: 3,
    k: "저는 카페에 가요. 커피를 마셔요. 커피가 맛있어요. 친구도 와요.",
    g: {
      저는: "I (topic)",
      카페에: "to the café",
      가요: "go",
      커피를: "coffee (object)",
      마셔요: "drink",
      커피가: "coffee (subject)",
      맛있어요: "is tasty",
      친구도: "a friend too",
      와요: "comes",
    },
    q: [
      ["What does the speaker drink?", ["Coffee", "Tea", "Water"]],
      ["Who comes too?", ["A friend", "A teacher", "A doctor"]],
    ],
  },
  {
    id: "r5",
    t: "Weekend plan",
    min: 5,
    k: "이번 주말에 저는 친구를 만날 거예요. 같이 영화를 보고 저녁을 먹을 거예요. 그리고 한국어를 공부할 거예요.",
    g: {
      이번: "this",
      주말에: "on the weekend",
      친구를: "friend (object)",
      만날: "will meet",
      거예요: "will (future)",
      같이: "together",
      영화를: "movie (object)",
      보고: "watch, and then",
      저녁을: "dinner (object)",
      먹을: "will eat",
      그리고: "and then",
      한국어를: "Korean (object)",
      공부할: "will study",
    },
    q: [
      [
        "What will they do together?",
        ["Watch a movie and eat dinner", "Go to school", "Study only"],
      ],
      ["What will the speaker study?", ["Korean", "English", "Math"]],
    ],
  },
);
roles.push(
  {
    id: "pharmacy",
    t: "At the pharmacy",
    lv: 2,
    turns: [
      {
        say: "어디가 아프세요?",
        en: "Where does it hurt?",
        o: O(
          "머리가 아파요.",
          "I have a headache.",
          "머리가 맛있어요.",
          "The head is tasty.",
        ),
        a: 0,
        why: "아프다 = hurts. Body part + 가 + 아파요.",
      },
      {
        say: "이 약을 하루에 세 번 드세요.",
        en: "Take this medicine three times a day.",
        o: O(
          "네, 알겠습니다.",
          "Yes, understood.",
          "네, 학생이에요.",
          "Yes, I am a student.",
        ),
        a: 0,
        why: "알겠습니다 politely acknowledges instructions.",
      },
    ],
  },
  {
    id: "phone",
    t: "Making a plan by phone",
    lv: 2,
    turns: [
      {
        say: "내일 시간 있어요?",
        en: "Do you have time tomorrow?",
        o: O(
          "네, 있어요.",
          "Yes, I do.",
          "네, 어제예요.",
          "Yes, it is yesterday.",
        ),
        a: 0,
        why: "있어요 answers a question about having something.",
      },
      {
        say: "어디에서 만날까요?",
        en: "Where shall we meet?",
        o: O(
          "학교 앞에서 만나요.",
          "Let's meet in front of school.",
          "학교를 먹어요.",
          "I eat school.",
        ),
        a: 0,
        why: "에서 marks where the meeting happens.",
      },
    ],
  },
);

roles.push(
  {
    id: "greet",
    t: "Greetings & goodbyes",
    lv: 1,
    turns: [
      {
        say: "안녕하세요? 처음 뵙겠습니다.",
        en: "Hello. Nice to meet you (first time).",
        o: O(
          "안녕하세요. 만나서 반갑습니다.",
          "Hello. Nice to meet you.",
          "안녕히 가세요.",
          "Goodbye (to one leaving).",
        ),
        a: 0,
        why: "Reply to a first meeting with 만나서 반갑습니다.",
      },
      {
        say: "요즘 어떻게 지내세요?",
        en: "How have you been lately?",
        o: O(
          "저는 지하철을 타요.",
          "I take the subway.",
          "잘 지내요. 감사합니다.",
          "I am doing well, thank you.",
        ),
        a: 1,
        why: "어떻게 지내세요 asks how you are doing.",
      },
      {
        say: "안녕히 계세요.",
        en: "Goodbye (said by the person leaving).",
        o: O(
          "네, 안녕히 가세요.",
          "Yes, goodbye (to one leaving).",
          "네, 안녕히 계세요.",
          "Yes, goodbye (to one staying).",
        ),
        a: 0,
        why: "The person who stays says 안녕히 가세요 to the one who leaves.",
      },
    ],
  },
  {
    id: "age",
    t: "Age & family",
    lv: 1,
    turns: [
      {
        say: "몇 살이에요?",
        en: "How old are you?",
        o: O("이십오 살이에요.", "I am 25.", "스물다섯 살이에요.", "I am 25."),
        a: 1,
        why: "Age uses native numbers: 스물다섯 살.",
      },
      {
        say: "가족이 몇 명이에요?",
        en: "How many people are in your family?",
        o: O("네 명이에요.", "Four people.", "사 명이에요.", "Four people."),
        a: 0,
        why: "People are counted with native numbers + 명: 네 명.",
      },
    ],
  },
  {
    id: "clock",
    t: "Asking the time",
    lv: 1,
    turns: [
      {
        say: "지금 몇 시예요?",
        en: "What time is it now?",
        o: O(
          "삼 시 삼십 분이에요.",
          "It is 3:30.",
          "세 시 삼십 분이에요.",
          "It is 3:30.",
        ),
        a: 1,
        why: "Hours use native numbers (세 시); minutes use Sino numbers (삼십 분).",
      },
      {
        say: "보통 몇 시에 일어나요?",
        en: "What time do you usually get up?",
        o: O(
          "일곱 시에 일어나요.",
          "I get up at seven.",
          "칠 시에 일어나요.",
          "I get up at seven.",
        ),
        a: 0,
        why: "Hours use native numbers: 일곱 시, not 칠 시.",
      },
    ],
  },
  {
    id: "weather",
    t: "Weather small talk",
    lv: 1,
    turns: [
      {
        say: "오늘 날씨가 어때요?",
        en: "How is the weather today?",
        o: O(
          "날씨가 좋아요.",
          "The weather is nice.",
          "날씨가 학생이에요.",
          "The weather is a student.",
        ),
        a: 0,
        why: '어때요 asks "how is it"; answer with an adjective.',
      },
      {
        say: "비가 와요. 우산 있어요?",
        en: "It is raining. Do you have an umbrella?",
        o: O(
          "아니요, 맛있어요.",
          "No, it is tasty.",
          "네, 있어요.",
          "Yes, I do.",
        ),
        a: 1,
        why: "있어요 answers a question about having something.",
      },
    ],
  },
  {
    id: "market",
    t: "At the market",
    lv: 1,
    turns: [
      {
        say: "어서 오세요. 뭐 드릴까요?",
        en: "Welcome. What can I get you?",
        o: O(
          "사과 있어요?",
          "Do you have apples?",
          "사과가 아파요.",
          "The apple is sick.",
        ),
        a: 0,
        why: "있어요? asks whether the shop has something.",
      },
      {
        say: "네, 있어요. 다섯 개에 오천 원이에요.",
        en: "Yes. Five for 5,000 won.",
        o: O(
          "그럼 다섯 시예요.",
          "Then it is five (time).",
          "그럼 다섯 개 주세요.",
          "Then five, please.",
        ),
        a: 1,
        why: "개 counts things; 주세요 = please give me.",
      },
    ],
  },
  {
    id: "cafe-order",
    t: "Ordering at a café",
    lv: 2,
    turns: [
      {
        say: "주문하시겠어요?",
        en: "Would you like to order?",
        o: O(
          "아이스 아메리카노 한 잔 주세요.",
          "One iced Americano, please.",
          "저는 학생이에요.",
          "I am a student.",
        ),
        a: 0,
        why: "Item + count + 주세요. 잔 counts cups.",
      },
      {
        say: "여기에서 드시고 가세요, 가지고 가세요?",
        en: "For here or to go?",
        o: O(
          "가지고 갔어요.",
          "I took it with me (past).",
          "가지고 갈게요.",
          "To go, please.",
        ),
        a: 1,
        why: "-ㄹ게요 states what you decide to do now.",
      },
      {
        say: "카드로 하시겠어요, 현금으로 하시겠어요?",
        en: "Card or cash?",
        o: O(
          "카드로 할게요.",
          "Card, please.",
          "카드가 맛있어요.",
          "The card is tasty.",
        ),
        a: 0,
        why: "로 marks the means of payment; 카드 ends in a vowel, so 로.",
      },
    ],
  },
  {
    id: "hotel",
    t: "Hotel check-in",
    lv: 2,
    turns: [
      {
        say: "어서 오세요. 예약하셨어요?",
        en: "Welcome. Do you have a reservation?",
        o: O(
          "네, 김민수 이름으로 예약했어요.",
          "Yes, under the name Kim Minsu.",
          "네, 예약을 먹었어요.",
          "Yes, I ate the reservation.",
        ),
        a: 0,
        why: "예약하다 = to reserve; 이름으로 = under the name.",
      },
      {
        say: "며칠 묵으실 거예요?",
        en: "How many days will you stay?",
        o: O(
          "삼 월 사 일이에요.",
          "It is March 4th.",
          "삼 박 사 일이에요.",
          "3 nights, 4 days.",
        ),
        a: 1,
        why: '3박 4일 = 3 nights and 4 days, which answers "how long".',
      },
      {
        say: "방은 삼백오 호입니다.",
        en: "Your room is number 305.",
        o: O(
          "감사합니다. 아침 식사는 몇 시예요?",
          "Thank you. What time is breakfast?",
          "감사합니다. 저는 의사예요.",
          "Thank you. I am a doctor.",
        ),
        a: 0,
        why: "A natural follow-up question about the hotel.",
      },
    ],
  },
  {
    id: "bank",
    t: "At the bank",
    lv: 2,
    turns: [
      {
        say: "어떻게 도와 드릴까요?",
        en: "How can I help you?",
        o: O(
          "통장을 만들고 싶어요.",
          "I want to open an account.",
          "통장을 마시고 싶어요.",
          "I want to drink an account.",
        ),
        a: 0,
        why: "Verb stem + 고 싶어요 = want to; 만들다 = make / open.",
      },
      {
        say: "신분증을 보여 주세요.",
        en: "Please show your ID.",
        o: O(
          "아니요, 학생이에요.",
          "No, I am a student.",
          "여기 있어요.",
          "Here you are.",
        ),
        a: 1,
        why: "여기 있어요 is what you say when handing something over.",
      },
      {
        say: "돈을 찾으실 거예요, 넣으실 거예요?",
        en: "Will you withdraw or deposit?",
        o: O(
          "십만 원을 찾을 거예요.",
          "I will withdraw 100,000 won.",
          "십만 원을 찾았어요.",
          "I withdrew 100,000 won.",
        ),
        a: 0,
        why: "The question is about the future, so answer with -ㄹ 거예요.",
      },
    ],
  },
  {
    id: "hospital",
    t: "At the hospital",
    lv: 2,
    turns: [
      {
        say: "어디가 아프세요?",
        en: "Where does it hurt?",
        o: O(
          "배가 아파요.",
          "My stomach hurts.",
          "학교가 아파요.",
          "The school hurts.",
        ),
        a: 0,
        why: "Body part + 가 + 아파요.",
      },
      {
        say: "언제부터 아팠어요?",
        en: "Since when has it hurt?",
        o: O(
          "내일부터 아팠어요.",
          "Since tomorrow.",
          "어제부터 아팠어요.",
          "Since yesterday.",
        ),
        a: 1,
        why: "아팠어요 is past, so the start time must be in the past: 어제.",
      },
      {
        say: "열이 있어요. 이 약을 드세요.",
        en: "You have a fever. Take this medicine.",
        o: O(
          "네, 알겠습니다. 감사합니다.",
          "Yes, understood. Thank you.",
          "네, 맛있겠습니다.",
          "Yes, it will be tasty.",
        ),
        a: 0,
        why: "Acknowledge instructions with 알겠습니다.",
      },
    ],
  },
  {
    id: "subway",
    t: "Subway directions",
    lv: 2,
    turns: [
      {
        say: "실례합니다. 이 지하철이 강남역에 가요?",
        en: "Excuse me, does this subway go to Gangnam Station?",
        o: O(
          "아니요, 반대쪽에서 타세요.",
          "No, take it from the opposite side.",
          "아니요, 지하철을 먹어요.",
          "No, I eat the subway.",
        ),
        a: 0,
        why: "타세요 = please ride / take.",
      },
      {
        say: "그럼 어디에서 갈아타야 해요?",
        en: "Then where should I transfer?",
        o: O(
          "시청역에서 갈아입으세요.",
          "Change clothes at City Hall Station.",
          "시청역에서 갈아타세요.",
          "Transfer at City Hall Station.",
        ),
        a: 1,
        why: "갈아타다 = transfer; 갈아입다 = change clothes.",
      },
      {
        say: "얼마나 걸려요?",
        en: "How long does it take?",
        o: O(
          "삼십 분쯤 걸려요.",
          "About 30 minutes.",
          "삼십 분쯤 먹어요.",
          "I eat about 30 minutes.",
        ),
        a: 0,
        why: "걸리다 = to take (time).",
      },
    ],
  },
  {
    id: "reserve",
    t: "Booking a restaurant by phone",
    lv: 2,
    turns: [
      {
        say: "여보세요, 한국식당입니다.",
        en: "Hello, this is Hankuk Restaurant.",
        o: O(
          "여보세요, 안녕히 가세요.",
          "Hello, goodbye.",
          "여보세요, 예약하고 싶어요.",
          "Hello, I would like to make a reservation.",
        ),
        a: 1,
        why: "State your purpose: 예약하고 싶어요.",
      },
      {
        say: "몇 분이세요? 몇 시에 오실 거예요?",
        en: "How many people? What time will you come?",
        o: O(
          "네 명이에요. 일곱 시에 갈 거예요.",
          "Four people. We will come at seven.",
          "네 개예요. 칠 시에 갔어요.",
          "Four things. We went at seven.",
        ),
        a: 0,
        why: "People: 네 명. Hour: 일곱 시. Future: -ㄹ 거예요.",
      },
    ],
  },
  {
    id: "hobby",
    t: "Talking about hobbies",
    lv: 2,
    turns: [
      {
        say: "취미가 뭐예요?",
        en: "What is your hobby?",
        o: O(
          "제 취미는 영화 보기예요.",
          "My hobby is watching movies.",
          "제 취미는 학생이에요.",
          "My hobby is a student.",
        ),
        a: 0,
        why: "Verb stem + 기 turns a verb into a noun: 보기.",
      },
      {
        say: "주말에 보통 뭐 해요?",
        en: "What do you usually do on weekends?",
        o: O(
          "내일 친구를 만났어요.",
          "I met a friend tomorrow.",
          "친구를 만나거나 운동해요.",
          "I meet friends or exercise.",
        ),
        a: 1,
        why: "보통 asks about habit, so use the present; -거나 = or.",
      },
    ],
  },
  {
    id: "lost",
    t: "Lost property",
    lv: 2,
    turns: [
      {
        say: "무슨 일이세요?",
        en: "What is the matter?",
        o: O(
          "지갑을 잃어버렸어요.",
          "I lost my wallet.",
          "지갑이 맛있어요.",
          "The wallet is tasty.",
        ),
        a: 0,
        why: "잃어버리다 = to lose; the object takes 을/를.",
      },
      {
        say: "어디에서 잃어버렸어요?",
        en: "Where did you lose it?",
        o: O(
          "지하철에 잃어버릴 거예요.",
          "I will lose it on the subway.",
          "지하철에서 잃어버린 것 같아요.",
          "I think I lost it on the subway.",
        ),
        a: 1,
        why: "Where an action happens takes 에서; -ㄴ 것 같아요 = I think.",
      },
      {
        say: "이름과 전화번호를 알려 주세요.",
        en: "Please tell me your name and phone number.",
        o: O(
          "이름은 민수예요. 번호는 공일공 일이삼사 오육칠팔이에요.",
          "My name is Minsu. My number is 010-1234-5678.",
          "이름은 민수예요. 번호는 열 하나 둘 셋이에요.",
          "My name is Minsu. The number is (native numbers).",
        ),
        a: 0,
        why: "Phone numbers use Sino-Korean numbers, and 0 is 공.",
      },
    ],
  },
  {
    id: "post",
    t: "Post office",
    lv: 2,
    turns: [
      {
        say: "어디로 보내실 거예요?",
        en: "Where will you send it?",
        o: O(
          "미국으로 보낼 거예요.",
          "I will send it to the USA.",
          "미국에서 보냈어요.",
          "I sent it from the USA.",
        ),
        a: 0,
        why: "(으)로 marks direction; 미국 ends in a consonant, so 으로.",
      },
      {
        say: "배로 보내실래요, 비행기로 보내실래요?",
        en: "By ship or by plane?",
        o: O(
          "비행기를 보내 주세요.",
          "Please send the plane.",
          "비행기로 보내 주세요.",
          "Please send it by plane.",
        ),
        a: 1,
        why: "(으)로 marks the means; 비행기 ends in a vowel, so 로.",
      },
    ],
  },
  {
    id: "invite",
    t: "Inviting a friend",
    lv: 2,
    turns: [
      {
        say: "이번 주 토요일에 시간 있어요?",
        en: "Are you free this Saturday?",
        o: O(
          "아니요, 어제 시간 있어요.",
          "No, I am free yesterday.",
          "네, 시간 있어요. 왜요?",
          "Yes, I am free. Why?",
        ),
        a: 1,
        why: "시간 있어요 = I have time; 왜요? = why?",
      },
      {
        say: "같이 영화 볼까요?",
        en: "Shall we watch a movie together?",
        o: O(
          "좋아요! 몇 시에 만날까요?",
          "Sure! What time shall we meet?",
          "좋아요! 몇 시에 만났어요?",
          "Sure! What time did we meet?",
        ),
        a: 0,
        why: "-(으)ㄹ까요 suggests or asks; continue with the same pattern.",
      },
      {
        say: "여섯 시에 극장 앞에서 만나요.",
        en: "Let us meet at six in front of the theater.",
        o: O(
          "네, 그때 봐요.",
          "Yes, see you then.",
          "네, 어제 봤어요.",
          "Yes, I saw it yesterday.",
        ),
        a: 0,
        why: "그때 봐요 = see you then.",
      },
    ],
  },
  {
    id: "interview",
    t: "Job interview",
    lv: 3,
    turns: [
      {
        say: "자기소개를 해 주세요.",
        en: "Please introduce yourself.",
        o: O(
          "안녕. 나는 민수야.",
          "Hi. I am Minsu (casual).",
          "안녕하세요. 저는 김민수라고 합니다.",
          "Hello, my name is Kim Minsu (formal).",
        ),
        a: 1,
        why: "Interviews need formal speech: -(이)라고 합니다.",
      },
      {
        say: "왜 우리 회사에 지원하셨어요?",
        en: "Why did you apply to our company?",
        o: O(
          "한국 문화를 배우고 싶어서 지원했습니다.",
          "I applied because I want to learn Korean culture.",
          "한국 문화가 먹고 싶어서요.",
          "Because I want to eat culture.",
        ),
        a: 0,
        why: "-고 싶어서 = because I want to.",
      },
      {
        say: "언제부터 일할 수 있어요?",
        en: "When can you start working?",
        o: O(
          "다음 달부터 일했습니다.",
          "I worked from next month.",
          "다음 달부터 일할 수 있습니다.",
          "I can start from next month.",
        ),
        a: 1,
        why: "-ㄹ 수 있습니다 = I can; 부터 = from.",
      },
    ],
  },
  {
    id: "refund",
    t: "Returning an item",
    lv: 3,
    turns: [
      {
        say: "무엇을 도와 드릴까요?",
        en: "How may I help you?",
        o: O(
          "이 옷을 환불하고 싶습니다.",
          "I would like a refund for this clothing.",
          "이 옷은 환불이 맛있습니다.",
          "This clothing is a tasty refund.",
        ),
        a: 0,
        why: '-고 싶습니다 is the formal "I would like to".',
      },
      {
        say: "무슨 문제가 있으세요?",
        en: "What is the problem?",
        o: O(
          "사이즈가 너무 작지만 못 입어요.",
          "It is too small but I cannot wear it.",
          "사이즈가 너무 작아서 못 입어요.",
          "It is too small, so I cannot wear it.",
        ),
        a: 1,
        why: '-아서 gives a reason; -지만 means "but".',
      },
      {
        say: "영수증 가지고 계세요?",
        en: "Do you have the receipt?",
        o: O(
          "네, 여기 있습니다.",
          "Yes, here it is.",
          "네, 영수증이 어디예요.",
          "Yes, where is the receipt.",
        ),
        a: 0,
        why: "여기 있습니다 is the formal way to hand something over.",
      },
    ],
  },
  {
    id: "opinion",
    t: "Giving your opinion",
    lv: 3,
    turns: [
      {
        say: "한국어 공부에 대해 어떻게 생각해요?",
        en: "What do you think about studying Korean?",
        o: O(
          "어렵지만 재미있다고 생각해요.",
          "I think it is hard but fun.",
          "어렵지만 재미있으면 생각해요.",
          "If it is fun I think.",
        ),
        a: 0,
        why: "-다고 생각해요 = I think that...; -지만 = but.",
      },
      {
        say: "저는 매일 연습하는 게 중요하다고 생각해요. 어떻게 생각하세요?",
        en: "I think practising every day is important. What do you think?",
        o: O(
          "저는 그렇게 생각하지 않아서 맞아요.",
          "I do not think so, so you are right.",
          "저도 그렇게 생각해요.",
          "I think so too.",
        ),
        a: 1,
        why: "To agree: 저도 그렇게 생각해요.",
      },
      {
        say: "그럼 하루에 몇 시간 공부하는 게 좋을까요?",
        en: "Then how many hours a day would be good?",
        o: O(
          "하루에 한 시간이면 충분할 것 같아요.",
          "I think one hour a day would be enough.",
          "하루에 한 시간을 충분할 것 같아요.",
          "One hour (object) enough, I think.",
        ),
        a: 0,
        why: "-(이)면 = if / with; -ㄹ 것 같아요 = I think it will be.",
      },
    ],
  },
  {
    id: "housing",
    t: "Finding a room",
    lv: 3,
    turns: [
      {
        say: "어떤 방을 찾으세요?",
        en: "What kind of room are you looking for?",
        o: O(
          "방이 학교를 찾아요.",
          "The room looks for the school.",
          "학교에서 가깝고 월세가 싼 방을 찾아요.",
          "A room near school with cheap rent.",
        ),
        a: 1,
        why: "Descriptions come before the noun: 가깝고 월세가 싼 방.",
      },
      {
        say: "보증금은 천만 원이고 월세는 오십만 원이에요.",
        en: "The deposit is 10,000,000 won and rent is 500,000 won.",
        o: O(
          "조금 비싸요. 좀 깎아 주실 수 있어요?",
          "A bit expensive. Could you lower it a little?",
          "조금 비싸요. 좀 깎아 주실 수 없어요 감사합니다.",
          "A bit expensive. You cannot lower it, thank you.",
        ),
        a: 0,
        why: "-아/어 주실 수 있어요? = Could you do it for me?",
      },
    ],
  },
  {
    id: "late",
    t: "Apologising for being late",
    lv: 3,
    turns: [
      {
        say: "왜 이렇게 늦었어요?",
        en: "Why are you so late?",
        o: O(
          "죄송합니다. 지하철이 맛있어서 늦었어요.",
          "Sorry. The subway was tasty, so I was late.",
          "죄송합니다. 지하철이 늦게 와서 늦었어요.",
          "Sorry. The subway came late, so I was late.",
        ),
        a: 1,
        why: "Apologise first, then give a reason with -아서.",
      },
      {
        say: "다음부터는 조심하세요.",
        en: "Be careful from next time.",
        o: O(
          "네, 다음부터는 일찍 오겠습니다.",
          "Yes, from next time I will come early.",
          "네, 다음부터는 일찍 왔습니다.",
          "Yes, from next time I came early.",
        ),
        a: 0,
        why: "-겠습니다 states a firm intention.",
      },
    ],
  },
);

texts.push(
  {
    id: "r6",
    t: "Diary (written style)",
    min: 8,
    k: "오늘은 친구를 만났다. 같이 영화를 보고 저녁을 먹었다. 영화는 조금 길었지만 재미있었다. 정말 즐거운 하루였다.",
    g: {
      오늘은: "today (topic)",
      친구를: "friend (object)",
      만났다: "met (written style)",
      같이: "together",
      영화를: "movie (object)",
      보고: "watch, and then",
      저녁을: "dinner (object)",
      먹었다: "ate",
      영화는: "the movie (topic)",
      조금: "a little",
      길었지만: "was long, but",
      재미있었다: "was fun",
      정말: "really",
      즐거운: "enjoyable",
      하루였다: "was a day",
    },
    q: [
      [
        "What did they do after the movie?",
        ["Ate dinner", "Went home", "Studied"],
      ],
      [
        "How was the movie?",
        ["A little long but fun", "Short and boring", "Scary"],
      ],
    ],
  },
  {
    id: "r7",
    t: "Short essay",
    min: 10,
    k: "나는 한국어 공부가 중요하다고 생각한다. 왜냐하면 언어를 알면 문화를 더 잘 이해할 수 있기 때문이다. 따라서 매일 조금씩 공부해야 한다.",
    g: {
      나는: "I (topic)",
      한국어: "Korean",
      공부가: "study (subject)",
      중요하다고: "that it is important",
      생각한다: "think",
      왜냐하면: "because",
      언어를: "language (object)",
      알면: "if you know",
      문화를: "culture (object)",
      더: "more",
      잘: "well",
      이해할: "to understand",
      수: "way / ability",
      있기: "being able",
      때문이다: "it is because",
      따라서: "therefore",
      매일: "every day",
      조금씩: "little by little",
      공부해야: "must study",
      한다: "do (must)",
    },
    q: [
      [
        "Why is studying Korean important?",
        [
          "It helps you understand culture",
          "It is easy",
          "It is required by law",
        ],
      ],
      [
        "How should one study?",
        ["A little every day", "Only on weekends", "Only before exams"],
      ],
    ],
  },
);
