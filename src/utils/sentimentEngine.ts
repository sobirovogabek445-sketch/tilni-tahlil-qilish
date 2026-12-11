export type SentimentLabel = 'Ijobiy' | 'Salbiy' | 'Neytral';

export type TokenRole =
  | 'positive'
  | 'negative'
  | 'negation'
  | 'intensifier'
  | 'diminisher'
  | 'stopword'
  | 'emoji'
  | 'neutral';

export interface AnalyzedToken {
  id: number;
  raw: string;
  clean: string;
  matchedRoot?: string;
  role: TokenRole;
  baseWeight: number;
  finalWeight: number;
  explanation: string;
}

export interface SentimentResult {
  text: string;
  language: string;
  label: SentimentLabel;
  compound: number; // -1.00 to +1.00
  rawSum: number;
  positiveShare: number; // 0-100
  neutralShare: number; // 0-100
  negativeShare: number; // 0-100
  confidence: number; // 0-100
  tokens: AnalyzedToken[];
  stats: {
    totalTokens: number;
    meaningfulWords: number;
    sentimentMatches: number;
    negationsApplied: number;
    intensifiersApplied: number;
    processingMs: number;
  };
}

export interface SampleTextItem {
  id: string;
  title: string;
  language: string;
  text: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: number;
  text: string;
  label: SentimentLabel;
  compound: number;
  language: string;
}

const UZ_POSITIVE: Record<string, number> = {
  yaxshi: 0.8,
  "zo'r": 1.0,
  zor: 1.0,
  ajoyib: 1.0,
  mukammal: 1.0,
  "a'lo": 1.0,
  alo: 1.0,
  chiroyli: 0.75,
  "go'zal": 0.85,
  gozal: 0.85,
  foydali: 0.8,
  foyda: 0.65,
  qulay: 0.75,
  tez: 0.55,
  oson: 0.7,
  baxtli: 0.9,
  xursand: 0.85,
  minnatdor: 0.85,
  rahmat: 0.8,
  ofarin: 0.9,
  barakalla: 0.9,
  sifatli: 0.85,
  sifat: 0.45,
  ishonchli: 0.8,
  ishonch: 0.65,
  sevimli: 0.8,
  sevaman: 0.9,
  yoqimli: 0.75,
  yoqadi: 0.75,
  yoqdi: 0.8,
  qiziqarli: 0.7,
  qiziq: 0.6,
  muvaffaqiyat: 0.9,
  muvaffaqiyatli: 0.9,
  "g'alaba": 0.95,
  galaba: 0.95,
  tinch: 0.6,
  toza: 0.65,
  shirin: 0.75,
  mazali: 0.85,
  samimiy: 0.75,
  aqlli: 0.75,
  kuchli: 0.65,
  "ilg'or": 0.75,
  ilgor: 0.75,
  yutuq: 0.85,
  mamnun: 0.85,
  zavqli: 0.8,
  mehr: 0.75,
  "do'stona": 0.75,
  samarali: 0.8,
  "ma'qul": 0.7,
  maqul: 0.7,
  halol: 0.75,
  quvonch: 0.85,
  quvonchli: 0.85,
  umid: 0.6,
  umidli: 0.7,
  baraka: 0.7,
  yordam: 0.55,
  tabrik: 0.75,
  hurmat: 0.7,
  super: 0.95,
  ideal: 0.95,
  shoh: 0.6,
  yorqin: 0.75,
  iliq: 0.6,
  shinam: 0.75,
  arzon: 0.5,
  barqaror: 0.65,
  aniq: 0.5,
  tushunarli: 0.7,
  zamonaviy: 0.65,
  xavfsiz: 0.7,
  rohat: 0.8,
  baxt: 0.85,
  muhabbat: 0.85,
};

const UZ_NEGATIVE: Record<string, number> = {
  yomon: -0.85,
  rasvo: -1.0,
  dahshat: -0.95,
  dahshatli: -0.95,
  qiyin: -0.6,
  murakkab: -0.45,
  sekin: -0.55,
  noqulay: -0.75,
  zararli: -0.85,
  zarar: -0.75,
  xato: -0.75,
  muammo: -0.75,
  muammoli: -0.8,
  buzilgan: -0.85,
  buzildi: -0.85,
  ishlamaydi: -0.9,
  ishlamadi: -0.9,
  kechikdi: -0.65,
  kech: -0.45,
  afsus: -0.75,
  afsuski: -0.65,
  xafa: -0.8,
  "g'azab": -0.9,
  gazab: -0.9,
  nafrat: -1.0,
  zerikarli: -0.75,
  foydasiz: -0.85,
  befoyda: -0.85,
  qimmat: -0.55,
  sifatsiz: -0.9,
  aldov: -0.95,
  "yolg'on": -0.9,
  yolgon: -0.9,
  "qo'rqinchli": -0.85,
  "og'ir": -0.6,
  ogir: -0.6,
  azob: -0.9,
  dard: -0.75,
  kasal: -0.7,
  "mag'lubiyat": -0.85,
  "yo'qotish": -0.75,
  iflos: -0.85,
  achchiq: -0.55,
  bemaza: -0.8,
  "qo'pol": -0.8,
  qopol: -0.8,
  dangasa: -0.7,
  zaif: -0.65,
  nohaq: -0.8,
  adolatsiz: -0.85,
  uyat: -0.8,
  sharmanda: -0.95,
  ishonchsiz: -0.85,
  "bema'ni": -0.85,
  bemani: -0.85,
  xunuk: -0.8,
  ayanchli: -0.85,
  tushkun: -0.8,
  hasad: -0.75,
  stress: -0.7,
  charchoq: -0.6,
  charchadim: -0.65,
  norozi: -0.8,
  yoqmadi: -0.85,
  yoqmaydi: -0.85,
  "bo'lmadi": -0.7,
  bolmadi: -0.7,
  yaroqsiz: -0.9,
  sust: -0.55,
  kamchilik: -0.65,
  nuqson: -0.75,
  qoniqarsiz: -0.85,
  tushunarsiz: -0.7,
  xavfli: -0.8,
  achinarli: -0.8,
};

const EN_POSITIVE: Record<string, number> = {
  good: 0.75,
  great: 0.9,
  awesome: 0.95,
  excellent: 1.0,
  amazing: 0.95,
  wonderful: 0.9,
  fantastic: 0.95,
  perfect: 1.0,
  love: 0.9,
  loved: 0.9,
  like: 0.55,
  happy: 0.85,
  glad: 0.7,
  helpful: 0.75,
  useful: 0.75,
  fast: 0.55,
  easy: 0.65,
  clean: 0.6,
  best: 0.95,
  better: 0.65,
  nice: 0.7,
  super: 0.9,
  brilliant: 0.9,
  smart: 0.7,
  reliable: 0.8,
  beautiful: 0.85,
  recommend: 0.75,
  satisfied: 0.8,
  success: 0.85,
  successful: 0.85,
  enjoy: 0.75,
  enjoyed: 0.75,
  clear: 0.55,
  comfortable: 0.7,
  impressive: 0.85,
  thank: 0.65,
  thanks: 0.65,
  win: 0.8,
  bright: 0.6,
  smooth: 0.65,
};

const EN_NEGATIVE: Record<string, number> = {
  bad: -0.8,
  terrible: -1.0,
  horrible: -1.0,
  awful: -0.95,
  worst: -1.0,
  poor: -0.75,
  hate: -0.95,
  hated: -0.95,
  sad: -0.75,
  angry: -0.85,
  slow: -0.55,
  hard: -0.45,
  difficult: -0.55,
  broken: -0.85,
  bug: -0.7,
  error: -0.7,
  issue: -0.6,
  problem: -0.7,
  useless: -0.9,
  boring: -0.75,
  disappointed: -0.85,
  disappointing: -0.85,
  ugly: -0.8,
  fake: -0.85,
  wrong: -0.7,
  fail: -0.8,
  failed: -0.85,
  waste: -0.85,
  confusing: -0.65,
  expensive: -0.55,
  dirty: -0.75,
  annoying: -0.8,
  frustrating: -0.85,
  painful: -0.8,
  weak: -0.65,
  unusable: -0.9,
  rude: -0.8,
  late: -0.5,
  crash: -0.85,
};

const RU_POSITIVE: Record<string, number> = {
  хорошо: 0.8,
  хороший: 0.8,
  хорошая: 0.8,
  хорошее: 0.8,
  отлично: 0.95,
  отличный: 0.95,
  прекрасно: 0.9,
  замечательно: 0.9,
  супер: 0.9,
  класс: 0.85,
  круто: 0.85,
  удобно: 0.75,
  удобный: 0.75,
  быстро: 0.6,
  быстрый: 0.6,
  полезно: 0.75,
  полезный: 0.75,
  красивый: 0.8,
  красиво: 0.8,
  люблю: 0.9,
  нравится: 0.8,
  понравилось: 0.85,
  спасибо: 0.75,
  рад: 0.8,
  рада: 0.8,
  счастлив: 0.9,
  качественный: 0.85,
  надежный: 0.8,
  успех: 0.85,
  идеально: 0.95,
  легко: 0.65,
  приятно: 0.75,
  молодец: 0.85,
  рекомендую: 0.8,
};

const RU_NEGATIVE: Record<string, number> = {
  плохо: -0.8,
  плохой: -0.8,
  плохая: -0.8,
  ужасно: -1.0,
  ужасный: -1.0,
  отвратительно: -1.0,
  кошмар: -0.95,
  скучно: -0.75,
  грустно: -0.75,
  медленно: -0.6,
  сложно: -0.5,
  неудобно: -0.75,
  неудобный: -0.75,
  ошибка: -0.75,
  проблема: -0.75,
  сломался: -0.85,
  сломано: -0.85,
  разочарован: -0.85,
  бесполезно: -0.85,
  дорого: -0.55,
  ненавижу: -1.0,
  грязный: -0.8,
  слабый: -0.65,
  фальшивый: -0.85,
  грубый: -0.8,
  обидно: -0.75,
  плохое: -0.8,
  неприятно: -0.75,
  хлам: -0.9,
  брак: -0.9,
};

const PRE_NEGATIONS = new Set([
  'not',
  'no',
  'never',
  'neither',
  'nor',
  'without',
  "don't",
  'dont',
  "doesn't",
  'doesnt',
  "didn't",
  'didnt',
  "isn't",
  'isnt',
  "aren't",
  'arent',
  "wasn't",
  'wasnt',
  "won't",
  'wont',
  "can't",
  'cant',
  'cannot',
  'hech',
  'aslo',
  'mutlaqo',
  'не',
  'нет',
  'никогда',
  'без',
  'ни',
]);

const POST_NEGATIONS = new Set(['emas', "yo'q", 'yoq', 'emasdi', 'emasku']);

const INTENSIFIERS: Record<string, number> = {
  juda: 1.5,
  nihoyatda: 1.6,
  eng: 1.4,
  "o'ta": 1.6,
  ota: 1.6,
  "bag'oyat": 1.5,
  ancha: 1.3,
  benihoya: 1.6,
  haqiqatan: 1.35,
  judayam: 1.5,
  very: 1.45,
  really: 1.4,
  extremely: 1.65,
  so: 1.3,
  super: 1.4,
  totally: 1.4,
  absolutely: 1.55,
  очень: 1.5,
  крайне: 1.6,
  чрезвычайно: 1.65,
  действительно: 1.35,
  слишком: 1.35,
};

const DIMINISHERS: Record<string, number> = {
  biroz: 0.6,
  sal: 0.6,
  ozgina: 0.55,
  unchalik: 0.5,
  qisman: 0.6,
  slightly: 0.6,
  somewhat: 0.65,
  little: 0.6,
  kind: 0.7,
  barely: 0.45,
  чуть: 0.6,
  немного: 0.6,
  слегка: 0.6,
  едва: 0.45,
};

const STOPWORDS = new Set([
  'va',
  'ham',
  'bilan',
  'uchun',
  'bu',
  'shu',
  'u',
  'men',
  'sen',
  'biz',
  'siz',
  'ular',
  'edi',
  'ekan',
  'deb',
  'ki',
  'lekin',
  'ammo',
  'biroq',
  'yoki',
  'agar',
  'the',
  'a',
  'an',
  'is',
  'are',
  'was',
  'were',
  'be',
  'to',
  'of',
  'and',
  'in',
  'that',
  'it',
  'for',
  'on',
  'with',
  'as',
  'this',
  'и',
  'в',
  'во',
  'на',
  'с',
  'со',
  'что',
  'это',
  'как',
  'но',
  'а',
  'для',
  'он',
  'она',
  'мы',
  'вы',
  'они',
]);

const EMOJI_SCORES: Record<string, number> = {
  '😊': 0.8,
  '😄': 0.9,
  '😁': 0.9,
  '😍': 1.0,
  '🥰': 1.0,
  '❤️': 0.95,
  '👍': 0.85,
  '🔥': 0.85,
  '🎉': 0.85,
  '👏': 0.8,
  '✨': 0.7,
  '💯': 0.9,
  '🙂': 0.5,
  '😢': -0.8,
  '😭': -0.95,
  '😡': -0.95,
  '🤬': -1.0,
  '👎': -0.85,
  '💔': -0.9,
  '😞': -0.8,
  '😔': -0.75,
  '😒': -0.6,
  '🤮': -1.0,
};

const UZ_SUFFIXES = [
  'larimizdan',
  'laringiz',
  'laridan',
  'lardan',
  'larga',
  'larda',
  'larni',
  'lar',
  'imiz',
  'ingiz',
  'lik',
  'roq',
  'gina',
  'dir',
  'dan',
  'ga',
  'da',
  'ni',
  'ning',
  'si',
  'li',
  'i',
];

function normalizeApostrophes(input: string): string {
  return input.replace(/[’‘ʼ`ʻ]/g, "'");
}

function lookupLexicon(word: string): { weight: number; root: string; negatedByMorphology: boolean } | null {
  const allPos = { ...UZ_POSITIVE, ...EN_POSITIVE, ...RU_POSITIVE };
  const allNeg = { ...UZ_NEGATIVE, ...EN_NEGATIVE, ...RU_NEGATIVE };

  if (allPos[word] !== undefined) return { weight: allPos[word], root: word, negatedByMorphology: false };
  if (allNeg[word] !== undefined) return { weight: allNeg[word], root: word, negatedByMorphology: false };

  // Handle Uzbek -siz ("without") privative suffix on positive words (e.g. foydasiz, mazmunisiz)
  if (word.endsWith('siz') && word.length > 5) {
    const stem = word.slice(0, -3);
    if (UZ_POSITIVE[stem] !== undefined) {
      return {
        weight: -Math.abs(UZ_POSITIVE[stem]),
        root: `${stem}+siz`,
        negatedByMorphology: true,
      };
    }
  }

  // Handle Uzbek negative verb forms (-madi, -maydi, -mas, -madim)
  for (const negSuffix of ['madim', 'madingiz', 'madi', 'maydi', 'mas']) {
    if (word.endsWith(negSuffix) && word.length > negSuffix.length + 2) {
      const stem = word.slice(0, -negSuffix.length);
      for (const candidate of [stem, `${stem}di`, `${stem}adi`]) {
        if (UZ_POSITIVE[candidate] !== undefined) {
          return {
            weight: -Math.abs(UZ_POSITIVE[candidate]),
            root: `${stem}+${negSuffix}`,
            negatedByMorphology: true,
          };
        }
      }
    }
  }

  // Strip common Uzbek noun/adjective suffixes
  for (const suffix of UZ_SUFFIXES) {
    if (word.endsWith(suffix) && word.length > suffix.length + 2) {
      const stem = word.slice(0, -suffix.length);
      if (allPos[stem] !== undefined) {
        return { weight: allPos[stem], root: stem, negatedByMorphology: false };
      }
      if (allNeg[stem] !== undefined) {
        return { weight: allNeg[stem], root: stem, negatedByMorphology: false };
      }
    }
  }

  return null;
}

function detectLanguage(text: string): string {
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(text);
  const lower = normalizeApostrophes(text.toLowerCase());
  const words = lower.match(/[a-zа-яё']+/g) ?? [];

  let uzScore = 0;
  let enScore = 0;
  let ruScore = hasCyrillic ? 2 : 0;

  for (const w of words) {
    if (UZ_POSITIVE[w] || UZ_NEGATIVE[w] || POST_NEGATIONS.has(w) || ['va', 'juda', 'ham', 'bu', 'men', 'uchun', 'bilan'].includes(w)) {
      uzScore += 1;
    }
    if (EN_POSITIVE[w] || EN_NEGATIVE[w] || ['the', 'is', 'and', 'this', 'very', 'not'].includes(w)) {
      enScore += 1;
    }
    if (RU_POSITIVE[w] || RU_NEGATIVE[w]) {
      ruScore += 1;
    }
  }

  if (uzScore >= enScore && uzScore >= ruScore && uzScore > 0) return "O'zbekcha";
  if (ruScore > uzScore && ruScore >= enScore) return 'Ruscha';
  if (enScore > uzScore && enScore > ruScore) return 'Inglizcha';
  if (hasCyrillic) return 'Ruscha';
  return "O'zbekcha / Umumiy";
}

export function analyzeSentiment(rawText: string): SentimentResult {
  const start = performance.now();
  const text = rawText.trim();

  if (!text) {
    return {
      text: '',
      language: "O'zbekcha",
      label: 'Neytral',
      compound: 0,
      rawSum: 0,
      positiveShare: 0,
      neutralShare: 100,
      negativeShare: 0,
      confidence: 0,
      tokens: [],
      stats: {
        totalTokens: 0,
        meaningfulWords: 0,
        sentimentMatches: 0,
        negationsApplied: 0,
        intensifiersApplied: 0,
        processingMs: 0,
      },
    };
  }

  const normalized = normalizeApostrophes(text);
  // Extract words (including Uzbek apostrophes), standalone emojis, and ! sequences
  const rawMatches = normalized.match(/[A-Za-zА-Яа-яЁё0-9']+|[\p{Extended_Pictographic}]|!+/gu) ?? [];

  const tokens: AnalyzedToken[] = [];
  let negationsApplied = 0;
  let intensifiersApplied = 0;
  let sentimentMatches = 0;
  let meaningfulWords = 0;

  // First pass: classify tokens
  const intermediate = rawMatches.map((raw, idx) => {
    const clean = raw.toLowerCase();

    if (EMOJI_SCORES[raw] !== undefined) {
      return {
        id: idx,
        raw,
        clean,
        role: 'emoji' as TokenRole,
        baseWeight: EMOJI_SCORES[raw],
        matchedRoot: raw,
      };
    }

    if (raw.startsWith('!')) {
      return {
        id: idx,
        raw,
        clean,
        role: 'neutral' as TokenRole,
        baseWeight: 0,
        isExclamation: true,
      };
    }

    if (PRE_NEGATIONS.has(clean) || POST_NEGATIONS.has(clean)) {
      return {
        id: idx,
        raw,
        clean,
        role: 'negation' as TokenRole,
        baseWeight: 0,
      };
    }

    if (INTENSIFIERS[clean] !== undefined) {
      return {
        id: idx,
        raw,
        clean,
        role: 'intensifier' as TokenRole,
        baseWeight: INTENSIFIERS[clean],
      };
    }

    if (DIMINISHERS[clean] !== undefined) {
      return {
        id: idx,
        raw,
        clean,
        role: 'diminisher' as TokenRole,
        baseWeight: DIMINISHERS[clean],
      };
    }

    const lex = lookupLexicon(clean);
    if (lex) {
      return {
        id: idx,
        raw,
        clean,
        role: (lex.weight >= 0 ? 'positive' : 'negative') as TokenRole,
        baseWeight: lex.weight,
        matchedRoot: lex.root,
        negatedByMorphology: lex.negatedByMorphology,
      };
    }

    if (STOPWORDS.has(clean)) {
      return {
        id: idx,
        raw,
        clean,
        role: 'stopword' as TokenRole,
        baseWeight: 0,
      };
    }

    return {
      id: idx,
      raw,
      clean,
      role: 'neutral' as TokenRole,
      baseWeight: 0,
    };
  });

  // Second pass: apply context rules (pre-negation, post-negation, intensifiers, diminishers)
  let rawSum = 0;
  let posMagnitude = 0;
  let negMagnitude = 0;
  let neuCount = 0;

  for (let i = 0; i < intermediate.length; i++) {
    const item = intermediate[i];
    let finalWeight = 0;
    let explanation = '';

    if (item.role !== 'stopword' && !('isExclamation' in item && item.isExclamation)) {
      meaningfulWords++;
    }

    if (item.role === 'positive' || item.role === 'negative') {
      sentimentMatches++;
      let multiplier = 1;
      const notes: string[] = [];

      // Check previous 1-2 tokens for intensifiers/diminishers or pre-negations
      for (let back = 1; back <= 2; back++) {
        const prev = intermediate[i - back];
        if (!prev) break;
        if (prev.role === 'intensifier' && back === 1) {
          multiplier *= prev.baseWeight;
          intensifiersApplied++;
          notes.push(`"${prev.raw}" kuchaytirgichi (×${prev.baseWeight})`);
        } else if (prev.role === 'diminisher' && back === 1) {
          multiplier *= prev.baseWeight;
          intensifiersApplied++;
          notes.push(`"${prev.raw}" yumshatgichi (×${prev.baseWeight})`);
        } else if (PRE_NEGATIONS.has(prev.clean)) {
          multiplier *= -0.85;
          negationsApplied++;
          notes.push(`"${prev.raw}" inkori (×-0.85)`);
          break;
        }
      }

      // Check next 1 token for Uzbek post-positional negation ("emas", "yo'q")
      const next = intermediate[i + 1];
      if (next && POST_NEGATIONS.has(next.clean)) {
        multiplier *= -0.85;
        negationsApplied++;
        notes.push(`"${next.raw}" inkori (×-0.85)`);
      }

      finalWeight = Number((item.baseWeight * multiplier).toFixed(2));
      rawSum += finalWeight;

      if (finalWeight > 0) posMagnitude += finalWeight;
      else if (finalWeight < 0) negMagnitude += Math.abs(finalWeight);

      const baseSign = item.baseWeight > 0 ? `+${item.baseWeight}` : `${item.baseWeight}`;
      const morpNote = item.negatedByMorphology ? ` · qo'shimcha orqali inkor` : '';
      explanation =
        notes.length > 0
          ? `Asosiy ball: ${baseSign} (${item.matchedRoot}${morpNote}) → ${notes.join(', ')} → Yakuniy: ${finalWeight > 0 ? `+${finalWeight}` : finalWeight}`
          : `Leksikon so'z (${item.matchedRoot}${morpNote}), ball: ${baseSign}`;
    } else if (item.role === 'emoji') {
      sentimentMatches++;
      finalWeight = item.baseWeight;
      rawSum += finalWeight;
      if (finalWeight > 0) posMagnitude += finalWeight;
      else negMagnitude += Math.abs(finalWeight);
      explanation = `Emoji emotsiyasi: ${finalWeight > 0 ? `+${finalWeight}` : finalWeight}`;
    } else if (item.role === 'negation') {
      explanation = "Inkor so'zi — qo'shni so'z qutbliligini teskarisiga o'zgartiradi";
    } else if (item.role === 'intensifier') {
      explanation = `Kuchaytirgich — keyingi so'z ta'sirini ×${item.baseWeight} oshiradi`;
    } else if (item.role === 'diminisher') {
      explanation = `Yumshatgich — keyingi so'z ta'sirini ×${item.baseWeight} kamaytiradi`;
    } else if (item.role === 'stopword') {
      explanation = "Stop-so'z (bog'lovchi/olmosh) — hisoblashda e'tiborsiz qoldiriladi";
    } else if ('isExclamation' in item && item.isExclamation) {
      const boost = Math.min(item.raw.length, 3) * 0.08;
      if (rawSum !== 0) {
        finalWeight = rawSum > 0 ? boost : -boost;
        rawSum += finalWeight;
      }
      explanation = `Undov belgisi — umumiy hissiy kuchni biroz oshiradi`;
    } else {
      neuCount++;
      explanation = "Neytral so'z — ijobiy yoki salbiy lug'atda yo'q";
    }

    // Update effective visual role if negation flipped polarity
    let effectiveRole: TokenRole = item.role;
    if ((item.role === 'positive' || item.role === 'negative') && finalWeight !== 0) {
      effectiveRole = finalWeight > 0 ? 'positive' : 'negative';
    }

    tokens.push({
      id: item.id,
      raw: item.raw,
      clean: item.clean,
      matchedRoot: item.matchedRoot,
      role: effectiveRole,
      baseWeight: item.baseWeight,
      finalWeight,
      explanation,
    });
  }

  // VADER normalization: compound = sum / sqrt(sum^2 + alpha), alpha = 15
  const alpha = 15;
  const compound = rawSum === 0 ? 0 : Number((rawSum / Math.sqrt(rawSum * rawSum + alpha)).toFixed(3));

  let label: SentimentLabel = 'Neytral';
  if (compound >= 0.05) label = 'Ijobiy';
  else if (compound <= -0.05) label = 'Salbiy';

  const neuMagnitude = neuCount * 0.35;
  const totalMag = posMagnitude + negMagnitude + neuMagnitude;

  let positiveShare = 0;
  let negativeShare = 0;
  let neutralShare = 100;

  if (totalMag > 0) {
    positiveShare = Math.round((posMagnitude / totalMag) * 100);
    negativeShare = Math.round((negMagnitude / totalMag) * 100);
    neutralShare = Math.max(0, 100 - positiveShare - negativeShare);
  }

  const confidence =
    sentimentMatches === 0
      ? 35
      : Math.min(98, Math.round(50 + Math.abs(compound) * 45 + Math.min(sentimentMatches, 4) * 2));

  const end = performance.now();

  return {
    text,
    language: detectLanguage(text),
    label,
    compound,
    rawSum: Number(rawSum.toFixed(2)),
    positiveShare,
    neutralShare,
    negativeShare,
    confidence,
    tokens,
    stats: {
      totalTokens: tokens.length,
      meaningfulWords,
      sentimentMatches,
      negationsApplied,
      intensifiersApplied,
      processingMs: Number(Math.max(0.1, end - start).toFixed(2)),
    },
  };
}

export const SAMPLE_TEXTS: SampleTextItem[] = [
  {
    id: 'uz-pos',
    title: "Ijobiy (O'zbekcha)",
    language: "O'zbekcha",
    text: "Bu dastur juda qulay va ajoyib ishlaydi! Dizayni chiroyli, natijalari esa nihoyatda aniq va foydali. Katta rahmat!",
  },
  {
    id: 'uz-neg',
    title: "Salbiy (Inkor bilan)",
    language: "O'zbekcha",
    text: "Afsuski, xizmat sifati yaxshi emas. Yetkazib berish juda sekin bo'ldi va ilova umuman ishlamaydi.",
  },
  {
    id: 'uz-mix',
    title: "Neytral / Aralash",
    language: "O'zbekcha",
    text: "Telefonning kamerasi yaxshi, lekin batareyasi biroz tez tugaydi. Narxi o'rtacha.",
  },
  {
    id: 'en-pos',
    title: 'Inglizcha namuna',
    language: 'Inglizcha',
    text: 'The natural language processing model is extremely fast and helpful, not boring at all!',
  },
  {
    id: 'ru-pos',
    title: 'Ruscha namuna',
    language: 'Ruscha',
    text: 'Очень удобный и качественный сервис, работает быстро и без ошибок.',
  },
];

export const SAMPLE_BATCH_TEXT = `Bu yangi telefon juda sifatli va tez ishlaydi, menga yoqdi!
Afsuski yetkazib berish kechikdi va qutisi buzilgan ekan.
Dars jadvali bugun soat 9:00 da boshlanadi.
Kurs juda qiziqarli va foydali bo'ldi, ustozga katta rahmat!
Ilova sekin ishlaydi, dizayni esa unchalik qulay emas.
The interface is clean, easy to use, and very reliable.
Сервис ужасный, поддержка не отвечает и ничего не работает.`;
