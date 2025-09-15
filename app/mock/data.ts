export type Book = {
  bookId: string;
  title: string;
  wordsCount: number;
  coverUrl?: string | null;
};

export type Word = {
  wordRank: number;
  headWord: string;
  bookId: string;
  content: any;
};

export const books: Book[] = [
  { bookId: "ChuZhong", title: "中考词汇", wordsCount: 3 },
  { bookId: "GaoZhong", title: "高考词汇", wordsCount: 2 },
];

export const wordsByBookId: Record<string, Word[]> = {
  ChuZhong: [
    {
      wordRank: 1,
      headWord: "able",
      bookId: "ChuZhong",
      content: {
        word: {
          wordId: "ChuZhong_2_2",
          wordHead: "able",
          content: {
            ukphone: "'eɪb(ə)l",
            usphone: "'ebl",
            sentence: { desc: "例句", sentences: [ { sContent: "one of my more able students", sCn: "我班上能力比较强的学生之一" } ] },
            trans: [ { pos: "adj", tranCn: "能；有能力的；能干的", tranOther: "clever or good at doing something" } ],
            syno: { desc: "同近", synos: [ { pos: "adj", tran: "能；有能力的；能干的", hwds: [ { w: "capable" }, { w: "efficient" }, { w: "competent" } ] } ] },
            antos: { desc: "反义", anto: [ { hwd: "inept" } ] },
            phrase: { desc: "短语", phrases: [ { pCn: "能够做", pContent: "be able to do" } ] },
            relWord: { desc: "同根", rels: [ { pos: "adv", words: [ { hwd: "ably", tran: "巧妙地；精明能干地" } ] } ] },
          },
        },
      },
    },
    {
      wordRank: 2,
      headWord: "about",
      bookId: "ChuZhong",
      content: { word: { wordHead: "about", content: { ukphone: "ə'baʊt", sentence: { sentences: [ { sContent: "What about you?" } ] }, trans: [ { pos: "prep", tranCn: "关于" } ] } } },
    },
    {
      wordRank: 3,
      headWord: "above",
      bookId: "ChuZhong",
      content: { word: { wordHead: "above", content: { ukphone: "ə'bʌv", sentence: { sentences: [ { sContent: "above the clouds" } ] }, trans: [ { pos: "prep", tranCn: "在……之上" } ] } } },
    },
  ],
  GaoZhong: [
    { wordRank: 1, headWord: "abandon", bookId: "GaoZhong", content: { word: { wordHead: "abandon", content: { ukphone: "ə'bændən", sentence: { sentences: [ { sContent: "abandon a plan" } ] }, trans: [ { pos: "v", tranCn: "放弃" } ] } } } },
    { wordRank: 2, headWord: "ability", bookId: "GaoZhong", content: { word: { wordHead: "ability", content: { ukphone: "ə'bɪlɪtɪ", sentence: { sentences: [ { sContent: "ability to learn" } ] }, trans: [ { pos: "n", tranCn: "能力" } ] } } } },
  ],
};

export type Progress = { lastWordRank: number; updatedAt: string };

export function getLocalProgress(bookId: string): Progress | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(`study:progress:${bookId}`);
  return raw ? JSON.parse(raw) : null;
}

export function setLocalProgress(bookId: string, prog: Progress) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`study:progress:${bookId}`, JSON.stringify(prog));
}

export function getRecentBookId(): string | null {
  if (typeof window === 'undefined') return null;
  const ids = Object.keys(localStorage).filter(k => k.startsWith('study:progress:'));
  if (ids.length === 0) return null;
  // pick most recent by updatedAt
  let best: { id: string; t: number } | null = null;
  for (const key of ids) {
    try {
      const val = JSON.parse(localStorage.getItem(key) || '{}');
      const t = Date.parse(val.updatedAt || '');
      const id = key.split(':').pop() as string;
      if (!best || t > best.t) best = { id, t };
    } catch {}
  }
  return best?.id || null;
}

export function isLoggedIn(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('auth:loggedIn') === '1';
}

export function setLoggedIn(v: boolean) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('auth:loggedIn', v ? '1' : '0');
}

