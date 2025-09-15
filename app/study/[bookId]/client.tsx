"use client";
import * as React from "react";
import BottomTabs from "../../../components/bottom-tabs";
import MobileHeader from "../../../components/mobile-header";
import { Card, CardContent } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Volume2 } from "lucide-react";
import { getLocalProgress, setLocalProgress } from "../../mock/data";
import { useRouter, useSearchParams } from "next/navigation";

type WordRow = {
  wordRank: number;
  headWord: string;
  bookId: string | null;
  content: any;
};

export default function StudyClient({ words, bookId }: { words: WordRow[]; bookId: string }) {
  const router = useRouter();
  const search = useSearchParams();
  const [index, setIndex] = React.useState(0);
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    const idxParam = search.get("idx");
    if (idxParam != null) {
      const i = Math.min(Math.max(parseInt(idxParam || "0", 10) || 0, 0), Math.max(0, words.length - 1));
      setIndex(i);
      setDone(words.length > 0 && i >= words.length);
      return;
    }
    const prog = getLocalProgress(bookId);
    if (prog?.lastWordRank) {
      const nextIdx = words.findIndex((w) => w.wordRank === prog.lastWordRank) + 1;
      if (nextIdx >= words.length) setDone(true);
      else setIndex(Math.max(0, nextIdx));
    } else {
      setIndex(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId, words.length]);

  if (!words || words.length === 0) {
    return (
      <div className="pb-24">
        <MobileHeader title={`${bookId}`} back />
        <div className="p-4 max-w-md mx-auto">暂无该书的词表</div>
        <BottomTabs />
      </div>
    );
  }

  function handleNext() {
    const current = words[index];
    setLocalProgress(bookId, { lastWordRank: current.wordRank, updatedAt: new Date().toISOString() });
    const next = index + 1;
    if (next >= words.length) setDone(true);
    else setIndex(next);
  }

  function handleRestart() {
    setLocalProgress(bookId, { lastWordRank: 0, updatedAt: new Date().toISOString() });
    setIndex(0);
    setDone(false);
  }

  const total = words.length;
  const current = Math.min(index + 1, total);
  const progressPct = Math.round((current / total) * 100);

  const w = words[index];
  const head = w?.content?.word?.wordHead || w?.headWord;
  const uk = w?.content?.word?.content?.ukphone || "";
  const s = w?.content?.word?.content?.sentence?.sentences?.[0]?.sContent || "";

  function playPronounce(type: 1 | 2) {
    if (!head) return;
    const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(head)}&type=${type}`;
    const audio = new Audio(url);
    // Fire and forget
    void audio.play();
  }

  return (
    <div className="pb-28">
      <MobileHeader title={`${bookId} ${current}/${total}`} back right={<span className="text-xs text-muted-foreground">{progressPct}%</span>} />
      <div className="max-w-md mx-auto px-4 py-4">
        {done ? (
          <div className="text-center mt-10">
            <div className="text-xl font-semibold mb-2">本书已学习完成</div>
            <div className="text-muted-foreground mb-4">是否重新开始？</div>
            <div className="flex gap-3 justify-center">
              <Button variant="secondary" onClick={() => (window.location.href = "/")}>返回首页</Button>
              <Button onClick={handleRestart}>重新开始</Button>
            </div>
          </div>
        ) : (
          <>
            <div className="h-2 w-full rounded-full bg-muted overflow-hidden mb-4">
              <div className="h-2 bg-primary" style={{ width: `${progressPct}%` }} />
            </div>
            <div className="-mx-4">
              <Card className="rounded-none">
                <CardContent className="py-10">
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2 tracking-wide">{head}</div>
                    <div className="flex items-center gap-3 justify-center text-muted-foreground mb-6">
                      {uk && <span>/{uk}/</span>}
                      <Button
                        aria-label="英式发音"
                        title="英式发音"
                        variant="ghost"
                        size="sm"
                        onClick={() => playPronounce(1)}
                      >
                        <Volume2 size={16} /> 英
                      </Button>
                      <Button
                        aria-label="美式发音"
                        title="美式发音"
                        variant="ghost"
                        size="sm"
                        onClick={() => playPronounce(2)}
                      >
                        <Volume2 size={16} /> 美
                      </Button>
                    </div>
                    {s && (
                      <div className="text-base leading-relaxed">
                        <div className="italic text-foreground">{s}</div>
                        {w?.content?.word?.content?.sentence?.sentences?.[0]?.sCn && (
                          <div className="text-muted-foreground mt-1">
                            {w.content.word.content.sentence.sentences[0].sCn}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="fixed bottom-16 inset-x-0 z-30">
              <div className="max-w-md mx-auto px-4">
                <div className="bg-background border shadow-lg rounded-xl p-3 flex gap-3">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => router.push(`/word/${w.wordRank}?bookId=${bookId}&idx=${index}`)}
                  >
                    详情
                  </Button>
                  <Button className="flex-1" onClick={handleNext}>下一条 ▶</Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <BottomTabs />
    </div>
  );
}
