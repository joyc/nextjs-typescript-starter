export type Book = {
  idx?: number;
  bookId: string;
  title: string;
  wordsCount: number;
  coverUrl?: string | null; // camelCase（兼容）
  cover_url?: string | null; // snake_case（优先使用）
  tags?: string | string[] | null;
  createdAt?: string;
  updatedAt?: string;
};

export type Word = {
  wordRank: number;
  headWord: string;
  bookId: string;
  content: any;
};

// 真实示例数据（与后端保持一致）
export const books: Book[] = [
  {
    idx: 0,
    bookId: "ChuZhong_2",
    title: "初中英语词汇（正序版）",
    wordsCount: 1420,
    coverUrl:
      "https://camo.githubusercontent.com/46c3e38f24af0ce0e2c3d7920d8f1c34db2e5a4f0bd673464aad77767595a51c/68747470733a2f2f6e6f732e6e6574656173652e636f6d2f79647363686f6f6c2d6f6e6c696e652f796f7564616f5f4368755a686f6e675f322e6a7067",
    // 同时提供下划线字段，渲染时优先 cover_url
    cover_url:
      "https://camo.githubusercontent.com/46c3e38f24af0ce0e2c3d7920d8f1c34db2e5a4f0bd673464aad77767595a51c/68747470733a2f2f6e6f732e6e6574656173652e636f6d2f79647363686f6f6c2d6f6e6c696e652f796f7564616f5f4368755a686f6e675f322e6a7067",
    tags: '["初中","中考"]',
    createdAt: "2025-09-15 08:50:16.890083",
    updatedAt: "2025-09-15 08:50:16.890083",
  },
];

export const wordsByBookId: Record<string, Word[]> = {
  // 将示例单词对齐真实结构，挂载在 ChuZhong_2 下
  ChuZhong_2: [
    {
      wordRank: 1,
      headWord: "ability",
      bookId: "ChuZhong_2",
      content: {
        word: {
          wordId: "ChuZhong_2_1",
          wordHead: "ability",
          content: {
            star: 0,
            syno: {
              desc: "同近",
              synos: [
                {
                  pos: "n",
                  hwds: [
                    { w: "capacity" },
                    { w: "competence" },
                    { w: "talent" },
                    { w: "quality" },
                    { w: "power" },
                  ],
                  tran: "能力，能耐；才能",
                },
              ],
            },
            phone: "ə'biliti",
            trans: [
              {
                pos: "n",
                descCn: "中释",
                tranCn: "能力，能耐；才能",
                descOther: "英释",
                tranOther: "the state of being able to do something",
              },
            ],
            phrase: {
              desc: "短语",
              phrases: [
                { pCn: "创新能力", pContent: "innovation ability" },
                { pCn: "学习能力", pContent: "learning ability" },
              ],
            },
            speech: "ability",
            ukphone: "ə'bɪlɪtɪ",
            usphone: "ə'bɪləti",
            sentence: {
              desc: "例句",
              sentences: [
                {
                  sCn: "这种测试考查的是数学能力。",
                  sContent: "The test measures your mathematical ability.",
                },
              ],
            },
            ukspeech: "ability&type=1",
            usspeech: "ability&type=2",
            remMethod: { val: " 来自able(adj. 能够…的)", desc: "记忆" },
          },
        },
      },
    },
    {
      wordRank: 2,
      headWord: "able",
      bookId: "ChuZhong_2",
      content: {
        word: {
          wordId: "ChuZhong_2_2",
          wordHead: "able",
          content: {
            ukphone: "'eɪb(ə)l",
            usphone: "'ebl",
            sentence: {
              desc: "例句",
              sentences: [{ sContent: "one of my more able students", sCn: "我班上能力比较强的学生之一" }],
            },
            trans: [
              { pos: "adj", tranCn: "能；有能力的；能干的", tranOther: "clever or good at doing something" },
            ],
            syno: {
              desc: "同近",
              synos: [
                {
                  pos: "adj",
                  tran: "能；有能力的；能干的",
                  hwds: [{ w: "capable" }, { w: "efficient" }, { w: "competent" }],
                },
              ],
            },
            antos: { desc: "反义", anto: [{ hwd: "inept" }] },
            phrase: { desc: "短语", phrases: [{ pCn: "能够做", pContent: "be able to do" }] },
          },
        },
      },
    },
    {
      wordRank: 3,
      headWord: "about",
      bookId: "ChuZhong_2",
      content: {
        word: {
          wordId: "ChuZhong_2_3",
          wordHead: "about",
          content: {
            ukphone: "ə'baʊt",
            sentence: { sentences: [{ sContent: "What about you?", sCn: "你呢？" }] },
            trans: [{ pos: "prep", tranCn: "关于" }],
          },
        },
      },
    },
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

export function getCoverUrl(b: Book): string | undefined {
  return (b.cover_url as string) || (b.coverUrl as string) || undefined;
}

export function getBookById(bookId: string): Book | undefined {
  return books.find((b) => b.bookId === bookId);
}
