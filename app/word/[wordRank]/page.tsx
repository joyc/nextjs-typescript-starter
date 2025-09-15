"use client";
import * as React from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import BottomTabs from "../../../components/bottom-tabs";
import { wordsByBookId } from "../../mock/data";

export default function WordDetailPage() {
  const { wordRank } = useParams<{ wordRank: string }>();
  const search = useSearchParams();
  const router = useRouter();
  const bookId = search.get("bookId") || Object.keys(wordsByBookId)[0];
  const words = wordsByBookId[bookId] || [];
  const w = words.find((x) => String(x.wordRank) === String(wordRank));

  if (!w) {
    return <div className="p-4">未找到该单词</div>;
  }

  const c = w.content?.word?.content || {};
  const head = w.content?.word?.wordHead || w.headWord;
  const uk = c.ukphone || "";
  const us = c.usphone || "";
  const trans = c.trans || [];
  const synos = c.syno?.synos || [];
  const antos = c.antos?.anto || [];
  const phrases = c.phrase?.phrases || [];
  const sentences = c.sentence?.sentences || [];

  return (
    <div className="pb-16">
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">{head}</h1>
          <button className="text-sm text-stone-500 underline" onClick={() => router.push(`/study/${bookId}`)}>返回学习</button>
        </div>
        <div className="text-stone-600 mt-1">{uk && `/${uk}/`} {us && `/${us}/`}</div>

        <section className="mt-4">
          <h2 className="font-semibold mb-1">释义</h2>
          {trans.length === 0 ? (
            <div className="text-sm text-stone-500">暂无</div>
          ) : (
            <ul className="list-disc pl-5 space-y-1">
              {trans.map((t: any, i: number) => (
                <li key={i} className="text-stone-800">
                  {t.pos ? `${t.pos}. ` : ''}{t.tranCn || t.tranOther}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-4">
          <h2 className="font-semibold mb-1">近义</h2>
          {synos.length === 0 ? (
            <div className="text-sm text-stone-500">暂无</div>
          ) : (
            <ul className="list-disc pl-5 space-y-1">
              {synos.map((s: any, i: number) => (
                <li key={i} className="text-stone-800">
                  {s.tran} {s.hwds && s.hwds.length > 0 && `（${s.hwds.map((h: any) => h.w).join(', ')}）`}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-4">
          <h2 className="font-semibold mb-1">反义</h2>
          {antos.length === 0 ? (
            <div className="text-sm text-stone-500">暂无</div>
          ) : (
            <div className="text-stone-800">{antos.map((a: any) => a.hwd).join(', ')}</div>
          )}
        </section>

        <section className="mt-4">
          <h2 className="font-semibold mb-1">短语</h2>
          {phrases.length === 0 ? (
            <div className="text-sm text-stone-500">暂无</div>
          ) : (
            <ul className="list-disc pl-5 space-y-1">
              {phrases.map((p: any, i: number) => (
                <li key={i} className="text-stone-800">{p.pContent} {p.pCn && `— ${p.pCn}`}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-4">
          <h2 className="font-semibold mb-1">例句</h2>
          {sentences.length === 0 ? (
            <div className="text-sm text-stone-500">暂无</div>
          ) : (
            <ul className="list-disc pl-5 space-y-1">
              {sentences.map((s: any, i: number) => (
                <li key={i} className="text-stone-800">
                  {s.sContent} {s.sCn && <span className="text-stone-600">— {s.sCn}</span>}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <BottomTabs />
    </div>
  );
}

