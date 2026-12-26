/* English reading passages (y5, en5) — passage text shown above a passage's
   questions in a session, so the user reads the passage then answers.
   Book readings: text = the verbatim book paragraphs already on disk (the
   "Translate into Arabic" stems). These are EXCERPTS (2-4 paragraphs each),
   NOT the full reading — the full texts are being retrieved from NotebookLM
   and will replace them (see english-passages.json). Exam passages: text is
   empty until that retrieval lands. NEVER invent passage text. */
export type Passage = { key: string; title_en: string; title_ar: string; chapter: string; kind: "book" | "exam"; text: string; partial: boolean };
export const PASSAGES: Record<string, Passage> = {
  'e5_egy': { key: 'e5_egy', title_en: 'Ancient Egyptian Civilization', title_ar: 'مصر القديمة', chapter: '710', kind: 'book', partial: true, text: "As in all societies of the ancient world, farmers made up the majority of the population. However, the land was owned by the Pharaoh, or by one of the temples, which were extremely wealthy, or by a noble family. Farmers were also paying a labor tax and were at times required to work on public projects such as irrigation or construction works.\n\nThe civilization of Ancient Egypt is known for its obvious achievements in many fields, including art, architecture, engineering, medicine, and stargazing. Its great buildings on the banks of the river still amaze whoever sees them. The civilization of Ancient Egypt was one of the earliest in world history." },
  'e5_chn': { key: 'e5_chn', title_en: "China's One Child Policy", title_ar: 'سياسة الطفل الواحد في الصين', chapter: '711', kind: 'book', partial: true, text: "Women who proceed with an abortion will face pressure to have an abortion or fines for violating the one-child policy. In addition, children are needed in the country to work in the fields. Also, parents in the country need children to support them when they are older, unlike parents in the city who receive retirement pensions and do not need their children to support them.\n\nOn the other hand, critics of the policy say it has led in some cases to the killing of female infan… […]" },
  'e5_cnv': { key: 'e5_cnv', title_en: 'Strategies of Conversation', title_ar: 'استراتيجيات المحادثة', chapter: '712', kind: 'book', partial: true, text: "Conversation strategies are the strategies speakers use to manage conversations — for example, ways to show or check understanding, to start and end conversations, or to involve other speakers in a conversation. Conversations should be like a game of ping-pong: you wait for the ball to come over the net, then you hit it back to the other person. Then you do it all over again, and on it goes. In a good conversation, there is both give and take.\n\nConversation strategies are the strategies speakers use to manage conversations; for example, ways to show or check understanding, ways to ask follow-up questions and listen actively. Conversation is a skill that can be learned, but it is not taught as a skill in school enough... […]" },
  'e5_tec': { key: 'e5_tec', title_en: 'Technology and Foreign Language Learning', title_ar: 'التكنولوجيا وتعلم اللغة', chapter: '713', kind: 'book', partial: true, text: "Technology also lends itself very well to personalized and independent learning, where students can work at their own pace, complete interactive exercises in class or at home, and receive immediate feedback. Gaining points for their efforts and being able to compare their scores with their classmates is motivating for them too, and adds an element of fun to their learning.\n\nTechnology has become more central in our everyday lives than ever before. It helps us in every aspect of our lives, from health and fitness to creativity and social communication. Most people live their lives through technology. They are hungry for more. Therefore, we can guide the natural enthusiasm we have for technology by embedding it purposefully into foreign language learning. Incorporating new technologies as an integral part of foreign language learning allows learners to foster the four C's: communication, creativity, collaboration and critical thinking." },
  'e5_lb': { key: 'e5_lb', title_en: 'Life Balance', title_ar: 'التوازن بين الحياة والعمل', chapter: '714', kind: 'book', partial: true, text: "Work-life balance refers to the balance between a person's work and his personal life. Work-life balance refers to the idea that you need time for both work and other aspects of life. These other aspects of life can be personal interests, family and social or leisure activities. Many people work longer hours and use fewer vacation days, in part because of globalization and job insecurity. Reduced productivity, depression, high levels of stress, and burnout result from such an imbalance.\n\nWork-life balance refers to the balance between a person's work and his personal life. Work-life bal… [...]" },
  'e5_slp': { key: 'e5_slp', title_en: 'Sleeping Tricks', title_ar: 'حيل النوم', chapter: '715', kind: 'book', partial: true, text: "Having trouble falling and staying asleep is not only frustrating, but it can also affect your mental and physical health. Poor sleep can have negative effects on many parts of your body and brain, including learning, memory, mood, emotions and various biological functions. Healthy sleep habits can make a big difference in your quality of life. Having healthy sleep habits is often referred to as having good sleep hygiene. It helps you feel good and makes your body and brain function properly.\n\nSleep. It's technically a daily habit that should come naturally to us. Yet somehow, it's hard to get it right. One night you're tossing and turning for hours, hoping that your mind will eventually shut down. The next, you're asleep as soon as your head hits the pillow, sleeping through your alarm and spending all day in a haze.\n\nWaking up and going to bed at same time help your internal clock, your body adjusts to schedule it will be easier to sleep and wake up around the same time every day.\n\nHaving trouble falling and staying asleep is not only frustrating, but it can also affect your physical and mental health. Poor sleep can have negative effects on many parts of your body. Healthy sleep habits can make a big difference in your quality of life. Having healthy sleep habits is often referred to as having good sleep hygiene. It helps you feel good and makes your body and brain function properly." },
  'e5_str': { key: 'e5_str', title_en: 'Overcoming Stress', title_ar: 'التغلب على التوتر', chapter: '716', kind: 'book', partial: true, text: "I recently went to the doctor with an inexplicable stomach pain that had persisted for several days. After a brief examination, he provided his diagnosis: 'It's probably stress.' I have to admit that I was disappointed with the verdict, as I was hoping that he would find a more concrete cause that could be easily resolved with prescription drugs. Instead, I was going to have to take a look at my lifestyle and try to make some changes.\n\nWe all have problems that can make us feel stressed, but the difference is in how we manage that stress. Apparently, some of us are better at taking charge of our thoughts, feelings, schedule, and the way we deal with problems than others. Some people are able to remain calm and in control, despite the demands and pressures of everyday life.\n\nI recently went to the doctor with an inexplicable stomach pain that had persisted for several days. After a brief examination, he provided his diagnosis: \"It's probably stress\". I have to admit that I was disappointed with the verdict, as I was hoping that he would find a more concrete cause that could be easily resolved with prescription drugs. Instead, I was going to have to take a look at my life-style and try to make some changes." },
  'e5_mis': { key: 'e5_mis', title_en: 'Benefitting from Your Mistakes', title_ar: 'الاستفادة من الأخطاء', chapter: '717', kind: 'book', partial: true, text: "When we accept change as the natural structure of the world, we are able to work with the ebb and flow of life. When we recognize the inevitability of mistakes as part of the ongoing experiment which life is, then we can relax more. In doing so we may make fewer mistakes. It also helps to keep in mind that trial and error is a natural way of living. It is how we have evolved over time. It is better to be with our natural evolution than to fight it and make life harder.\n\nWhen we accept change as the natural structure of the world, we are able to work with the ebb and flow of life's seasons, learning to see the opportunities and challenges in each phase, while we grow and adapt to changing circumstances. We are able to expect that things will change, that some things will come and some will go, and that we will need to adapt to those changes. We can learn to see change as an opportunity, rather than as a threat." },
  'e5_exam_tajmahal': { key: 'e5_exam_tajmahal', title_en: 'Taj Mahal', title_ar: 'تاج محل', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_hypertension': { key: 'e5_exam_hypertension', title_en: 'High Blood Pressure', title_ar: 'ضغط الدم المرتفع', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_extremesports': { key: 'e5_exam_extremesports', title_en: 'Extreme Sports', title_ar: 'الرياضات الخطرة', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_foodexpenses': { key: 'e5_exam_foodexpenses', title_en: 'Food Expenses', title_ar: 'مصاريف الطعام', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_worklifebalance': { key: 'e5_exam_worklifebalance', title_en: 'Work-Life Balance', title_ar: 'التوازن بين العمل والحياة', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_greatwall': { key: 'e5_exam_greatwall', title_en: 'Great Wall of China', title_ar: 'سور الصين العظيم', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_populationchina': { key: 'e5_exam_populationchina', title_en: 'Population of China / One-Child Policy', title_ar: 'سكان الصين / سياسة الطفل الواحد', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_birdmigration': { key: 'e5_exam_birdmigration', title_en: 'Bird Migration / Blue Whale', title_ar: 'هجرة الطيور / الحوت الأزرق', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_yoga': { key: 'e5_exam_yoga', title_en: 'Yoga', title_ar: 'اليوجا', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_naturalmedicines': { key: 'e5_exam_naturalmedicines', title_en: 'Natural Medicines', title_ar: 'الأدوية الطبيعية', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_sleeprem': { key: 'e5_exam_sleeprem', title_en: 'Sleep & REM Stages', title_ar: 'النوم ومراحل REM', chapter: '718', kind: 'exam', partial: true, text: '' },
  'e5_exam_menwomenbrains': { key: 'e5_exam_menwomenbrains', title_en: 'Men vs Women Brains', title_ar: 'عقل الرجل والمرأة', chapter: '718', kind: 'exam', partial: true, text: '' },
};
export function passageOf(key: string | null | undefined): Passage | null { return key ? (PASSAGES[key] || null) : null; }

/* Book-reading topics (ch710-717): the topic IS the passage. */
const BOOK_TOPIC_TO_KEY: Record<string, string> = {
  e5_egy: 'e5_egy', e5_chn: 'e5_chn', e5_cnv: 'e5_cnv', e5_tec: 'e5_tec',
  e5_lb: 'e5_lb', e5_slp: 'e5_slp', e5_str: 'e5_str', e5_mis: 'e5_mis',
};
/* Exam passages (ch718, topic e5_exam): the passage name is in the stem
   ("Read the passage about X, then answer: ...") or, for MCQ/TF, in keywords.
   Ordered most-specific first; a question matching nothing stays ungrouped. */
const EXAM_KEYS: { key: string; pats: RegExp[] }[] = [
  { key: 'e5_exam_tajmahal', pats: [/taj mahal/i, /mumtaz/i, /shah jahan/i] },
  { key: 'e5_exam_hypertension', pats: [/blood pressure/i, /hypertension/i] },
  { key: 'e5_exam_extremesports', pats: [/extreme sports/i, /balloon/i, /hang-?glid/i, /skydiv/i, /\bbasket\b/i] },
  { key: 'e5_exam_foodexpenses', pats: [/food[- ]expenses/i, /food prices/i, /buying unnecessary food/i, /food is the biggest/i] },
  { key: 'e5_exam_worklifebalance', pats: [/work-?life balance/i] },
  { key: 'e5_exam_greatwall', pats: [/great wall/i] },
  { key: 'e5_exam_populationchina', pats: [/population of china/i, /one-?child policy/i] },
  { key: 'e5_exam_birdmigration', pats: [/bird migration/i, /blue whale/i, /\bwhale\b/i] },
  { key: 'e5_exam_yoga', pats: [/\byoga\b/i] },
  { key: 'e5_exam_naturalmedicines', pats: [/natural medicines?/i, /herbal/i] },
  { key: 'e5_exam_sleeprem', pats: [/sleep & rem/i, /\brem stages?\b/i, /\brem\b.*sleep|sleep.*\brem\b/i] },
  { key: 'e5_exam_menwomenbrains', pats: [/men vs women/i, /men.{0,20}women.{0,20}brain/i, /women.{0,20}men.{0,20}brain/i] },
];
/* Which passage a question belongs to (null = not a passage question).
   q is the raw question object: uses q.tp (topic), q.ch (owning chapter) and
   the stem q.q. Book readings group by topic; exam passages by stem. */
export function passageKey(q: any): string | null {
  if (!q) return null;
  if (BOOK_TOPIC_TO_KEY[q.tp]) return BOOK_TOPIC_TO_KEY[q.tp];
  const ch = String(q.ch || '');
  if (ch === '718' || q.tp === 'e5_exam') {
    const s = String(q.q || '') + ' ' + String(q.e || '');
    const m = s.match(/read the passage about\s+(.+?),\s*then answer/i);
    if (m) {
      const name = m[1].trim().toLowerCase();
      const hit = EXAM_KEYS.find((x) => x.pats.some((p) => p.test(name)));
      if (hit) return hit.key;
    }
    for (const x of EXAM_KEYS) if (x.pats.some((p) => p.test(s))) return x.key;
    return null;
  }
  return null;
}
/* Stable grouping: passage questions stay together (each passage's questions
   contiguous, in the order they first appear), non-passage questions keep
   their order. The queue order (rep-first, shuffle) is otherwise untouched. */
export function groupPassages<T extends { id: string }>(list: T[], keyOf: (q: T) => string | null): T[] {
  const out: T[] = [];
  const groups = new Map<string, T[]>();
  const order: (T | string)[] = [];
  for (const q of list) {
    const k = keyOf(q);
    if (!k) { order.push(q); continue; }
    if (!groups.has(k)) { groups.set(k, []); order.push(k); }
    groups.get(k)!.push(q);
  }
  for (const item of order) {
    if (typeof item === 'string') out.push(...(groups.get(item) || []));
    else out.push(item);
  }
  return out;
}
