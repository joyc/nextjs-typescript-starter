"use client";
import * as React from "react";
import BottomTabs from "../../../components/bottom-tabs";
import MobileHeader from "../../../components/mobile-header";
import { Button } from "../../../components/ui/button";
import { Volume2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

type WordRow = {
  wordRank: number;
  headWord: string;
  content: any;
};

export default function WordDetailClient({ word }: { word: WordRow | null }) {
  const router = useRouter();
  const search = useSearchParams();
  const backBookId = search.get('bookId') || undefined;
  const backIdx = search.get('idx') || undefined;
  if (!word) {
    return (
      <div className="pb-24">
        <MobileHeader title="单词详情" back />
        <div className="p-4 max-w-md mx-auto">未找到该单词</div>
        <BottomTabs />
      </div>
    );
  }

  const c = word.content?.word?.content || {};
  const head = word.content?.word?.wordHead || word.headWord;
  const speech = c.speech || '';
  const phone = c.phone || '';
  const uk = c.ukphone || '';
  const us = c.usphone || '';
  const trans = Array.isArray(c.trans) ? c.trans : [];
  const synos = c.syno?.synos || [];
  const antos = c.antos?.anto || [];
  const phrases = c.phrase?.phrases || [];
  const sentences = c.sentence?.sentences || [];
  const remMethod = c.remMethod?.val || c.remMethod?.desc ? c.remMethod : null;

  return (
    <div className="pb-24">
      <MobileHeader
        title="单词详情"
        back
        right={backBookId ? (
          <Button size="sm" variant="secondary" onClick={() => router.push(`/study/${backBookId}${backIdx ? `?idx=${backIdx}` : ''}`)}>
            返回学习
          </Button>
        ) : null}
      />
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="mb-2">
          <div className="text-3xl font-bold tracking-wide">{head}</div>
          <div className="mt-1 text-muted-foreground text-sm flex items-center flex-wrap gap-2">
            {speech && <span className="mr-2">{speech}</span>}
            {phone && <span className="mr-2">/{phone}/</span>}
            {uk && <span className="mr-2">英: /{uk}/</span>}
            {us && <span className="mr-2">美: /{us}/</span>}
            <Button
              aria-label="英式发音"
              title="英式发音"
              variant="ghost"
              size="sm"
              onClick={() => {
                if (!head) return;
                const a = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(head)}&type=1`);
                void a.play();
              }}
            >
              <Volume2 size={16} /> 英
            </Button>
            <Button
              aria-label="美式发音"
              title="美式发音"
              variant="ghost"
              size="sm"
              onClick={() => {
                if (!head) return;
                const a = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(head)}&type=2`);
                void a.play();
              }}
            >
              <Volume2 size={16} /> 美
            </Button>
          </div>
        </div>

        <section className="mt-4">
          <h2 className="font-semibold mb-2">释义</h2>
          {trans.length === 0 ? (
            <div className="text-sm text-muted-foreground">暂无</div>
          ) : (
            <ul className="space-y-2">
              {trans.map((t: any, i: number) => (
                <li key={i} className="text-sm">
                  <div className="flex gap-2 items-baseline">
                    {t.pos && <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{t.pos}</span>}
                    <span className="text-foreground">{t.tranCn || t.tranOther}</span>
                  </div>
                  {t.tranOther && (
                    <div className="text-xs text-muted-foreground ml-10 mt-1">{t.tranOther}</div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {Array.isArray(synos) && synos.length > 0 && (
          <section className="mt-6">
            <h2 className="font-semibold mb-2">同近义</h2>
            <div className="space-y-3">
              {synos.map((s: any, i: number) => (
                <div key={i}>
                  <div className="text-sm text-muted-foreground mb-1">{s.pos ? `${s.pos}. ` : ''}{s.tran}</div>
                  {s.hwds && s.hwds.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {s.hwds.map((h: any, idx: number) => (
                        <span key={idx} className="px-2 py-1 rounded-full bg-secondary text-secondary-foreground text-xs">{h.w}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {Array.isArray(antos) && antos.length > 0 && (
          <section className="mt-6">
            <h2 className="font-semibold mb-2">反义</h2>
            <div className="flex flex-wrap gap-2">
              {antos.map((a: any, i: number) => (
                <span key={i} className="px-2 py-1 rounded-full bg-secondary text-secondary-foreground text-xs">{a.hwd}</span>
              ))}
            </div>
          </section>
        )}

        {Array.isArray(phrases) && phrases.length > 0 && (
          <section className="mt-6">
            <h2 className="font-semibold mb-2">短语</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {phrases.map((p: any, i: number) => (
                <li key={i} className="text-foreground">{p.pContent} {p.pCn && <span className="text-muted-foreground">— {p.pCn}</span>}</li>
              ))}
            </ul>
          </section>
        )}

        {Array.isArray(sentences) && sentences.length > 0 && (
          <section className="mt-6">
            <h2 className="font-semibold mb-2">例句</h2>
            <ul className="space-y-2 text-sm">
              {sentences.map((s: any, i: number) => (
                <li key={i}>
                  <div className="italic">{s.sContent}</div>
                  {s.sCn && <div className="text-muted-foreground">{s.sCn}</div>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {remMethod && (
          <section className="mt-6">
            <h2 className="font-semibold mb-2">记忆</h2>
            <div className="text-sm bg-secondary text-secondary-foreground rounded-lg p-3">
              {remMethod.val && <div>{remMethod.val}</div>}
              {remMethod.desc && <div className="text-xs mt-1 text-muted-foreground">{remMethod.desc}</div>}
            </div>
          </section>
        )}
      </div>
      <BottomTabs />
    </div>
  );
}
