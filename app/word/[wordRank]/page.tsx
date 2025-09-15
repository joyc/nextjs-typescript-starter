import { db, schema } from "../../../db/client";
import { eq } from "drizzle-orm";
import WordDetailClient from "./client";

export default async function WordDetailPage({ params }: { params: { wordRank: string } }) {
  const rank = Number(params.wordRank);
  if (!Number.isFinite(rank)) return <WordDetailClient word={null} /> as any;
  try {
    const rows = await db.select().from(schema.Words).where(eq(schema.Words.wordRank, rank));
    const word = rows[0] ?? null;
    return <WordDetailClient word={word as any} />;
  } catch {
    return <WordDetailClient word={null as any} />;
  }
}
