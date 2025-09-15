"use client";
import * as React from 'react';
import Link from 'next/link';
import MobileHeader from '@/components/mobile-header';
import BottomTabs from '@/components/bottom-tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { getLocalProgress, getRecentBookId, isLoggedIn } from './mock/data';

type BookRow = {
  bookId: string;
  title: string;
  wordsCount: number;
  coverUrl?: string | null;
  cover_url?: string | null;
  tags?: any;
  createdAt?: string;
  updatedAt?: string;
};

function getCoverUrl(b: BookRow) {
  return (b.cover_url as string) || (b.coverUrl as string) || undefined;
}

export default function HomeClient({ books }: { books: BookRow[] }) {
  const [logged, setLogged] = React.useState(false);
  const [recent, setRecent] = React.useState<{
    bookId: string;
    title: string;
    progress: number;
    cover?: string;
  } | null>(null);

  React.useEffect(() => {
    setLogged(isLoggedIn());
    const recentBookId = getRecentBookId();
    if (recentBookId) {
      const prog = getLocalProgress(recentBookId);
      const book = books.find((b) => b.bookId === recentBookId);
      if (book && prog) {
        const pct = Math.round(((prog.lastWordRank ?? 0) / book.wordsCount) * 100);
        setRecent({ bookId: book.bookId, title: book.title, progress: pct, cover: getCoverUrl(book) });
      }
    }
  }, [books]);

  return (
    <div className="pb-24">
      <MobileHeader title="首页" />
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="mb-4">
          <Input placeholder="搜索单词书或单词" />
        </div>

        {logged && recent && (
          <Card className="mb-4 overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-emerald-400 to-cyan-400" />
            <CardHeader>
              <CardTitle>最近学习</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 items-center">
                {recent.cover && <img src={recent.cover} alt={recent.title} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-medium line-clamp-1">{recent.title}</div>
                    <div className="text-sm text-muted-foreground">{recent.progress}%</div>
                  </div>
                  <Progress value={recent.progress} />
                  <div className="mt-3 text-right">
                    <Link href={`/study/${recent.bookId}`}>
                      <Button size="sm">继续学习 ▶</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <h2 className="text-lg font-semibold mb-3">全部单词书</h2>
        <div className="space-y-3">
          {books.map((b) => {
            const cover = getCoverUrl(b);
            const tags = Array.isArray(b.tags)
              ? b.tags
              : typeof b.tags === 'string'
              ? (() => {
                  try {
                    return JSON.parse(b.tags as string);
                  } catch {
                    return [];
                  }
                })()
              : [];
            return (
              <Card key={b.bookId}>
                <CardContent className="flex items-center gap-3 py-4">
                  {cover && <img src={cover} alt={b.title} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <div className="font-medium line-clamp-1">{b.title}</div>
                    <div className="text-sm text-muted-foreground">{b.wordsCount} 词</div>
                    {tags && (tags as string[]).length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {(tags as string[]).slice(0, 3).map((t, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    {logged ? (
                      <Link href={`/study/${b.bookId}`}>
                        <Button variant="secondary">进入</Button>
                      </Link>
                    ) : (
                      <Link href={`/me?login=1&redirect=/study/${b.bookId}`}>
                        <Button variant="secondary">进入</Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <BottomTabs />
    </div>
  );
}

