"use client";
import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import BottomTabs from "../../../components/bottom-tabs";
import { wordsByBookId, setLocalProgress, getLocalProgress } from "../../mock/data";
import { Card, CardContent } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";

export default function StudyPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const router = useRouter();
  const words = wordsByBookId[bookId] || [];

  const [index, setIndex] = React.useState(0);
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    const prog = getLocalProgress(bookId);
    if (prog?.lastWordRank) {
      const nextIdx = words.findIndex((w) => w.wordRank === prog.lastWordRank) + 1;
      if (nextIdx >= words.length) {
        setDone(true);
      } else {
        setIndex(Math.max(0, nextIdx));
      }
    } else {
      setIndex(0);
    }
  }, [bookId]);

  if (words.length === 0) {
    return (
      <div className="p-4">暂无该书的词表</div>
    );
  }

  function handleNext() {
    const current = words[index];
    setLocalProgress(bookId, { lastWordRank: current.wordRank, updatedAt: new Date().toISOString() });
    const next = index + 1;
    if (next >= words.length) {
      setDone(true);
    } else {
      setIndex(next);
    }
  }

  function handleRestart() {
    setLocalProgress(bookId, { lastWordRank: 0, updatedAt: new Date().toISOString() });
    setIndex(0);
    setDone(false);
  }

  const w = words[index];
  const head = w?.content?.word?.wordHead || w?.headWord;
  const uk = w?.content?.word?.content?.ukphone || "";
  const s = w?.content?.word?.content?.sentence?.sentences?.[0]?.sContent || "";

  return (
    <div className="pb-16">
      <div className="max-w-md mx-auto px-4 py-4">
        <h1 className="text-lg font-semibold mb-3">{bookId} 学习</h1>

        {done ? (
          <div className="text-center mt-10">
            <div className="text-xl font-semibold mb-2">本书已学习完成</div>
            <div className="text-stone-600 mb-4">是否重新开始？</div>
            <div className="flex gap-3 justify-center">
              <Button variant="secondary" onClick={() => router.push("/")}>返回首页</Button>
              <Button onClick={handleRestart}>重新开始</Button>
            </div>
          </div>
        ) : (
          <Card>
            <CardContent className="py-6">
              <div className="text-2xl font-bold mb-2">{head}</div>
              {uk && <div className="text-stone-600 mb-4">/{uk}/</div>}
              {s && (
                <div className="text-stone-800">Example: <span className="italic">{s}</span></div>
              )}
              <div className="flex justify-between mt-6">
                <Button variant="secondary" onClick={() => router.push(`/word/${w.wordRank}?bookId=${bookId}`)}>详情</Button>
                <Button onClick={handleNext}>下一条 ▶</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      <BottomTabs />
    </div>
  );
}

