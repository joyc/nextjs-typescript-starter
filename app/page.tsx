"use client";
import { books, getLocalProgress, getRecentBookId, isLoggedIn } from "./mock/data";
import Link from "next/link";
import BottomTabs from "../components/bottom-tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./../components/ui/card";
import { Button } from "./../components/ui/button";
import { Progress } from "./../components/ui/progress";
import * as React from "react";

export default function Page() {
  const [logged, setLogged] = React.useState(false);
  const [recent, setRecent] = React.useState<{ bookId: string; progress: number } | null>(null);

  React.useEffect(() => {
    setLogged(isLoggedIn());
    const recentBookId = getRecentBookId();
    if (recentBookId) {
      const prog = getLocalProgress(recentBookId);
      const book = books.find((b) => b.bookId === recentBookId);
      if (book && prog) {
        const pct = Math.round(((prog.lastWordRank ?? 0) / book.wordsCount) * 100);
        setRecent({ bookId: book.bookId, progress: pct });
      }
    }
  }, []);

  return (
    <div className="pb-16">
      <div className="max-w-md mx-auto px-4 py-4">
        {logged && recent && (
          <Card className="mb-4">
            <CardHeader>
              <CardTitle>最近学习</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium">{recent.bookId}</div>
                <div className="text-sm text-stone-500">进度 {recent.progress}%</div>
              </div>
              <Progress value={recent.progress} />
              <div className="mt-3 text-right">
                <Link href={`/study/${recent.bookId}`}>
                  <Button>继续学习 ▶</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        <h2 className="text-lg font-semibold mb-3">全部单词书</h2>
        <div className="space-y-3">
          {books.map((b) => (
            <Card key={b.bookId}>
              <CardContent className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{b.title}</div>
                  <div className="text-sm text-stone-500">{b.wordsCount} 词</div>
                </div>
                {logged ? (
                  <Link href={`/study/${b.bookId}`}>
                    <Button variant="secondary">进入</Button>
                  </Link>
                ) : (
                  <Link href={`/me?login=1&redirect=/study/${b.bookId}`}>
                    <Button variant="secondary">进入</Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <BottomTabs />
    </div>
  );
}
