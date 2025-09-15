import { db, schema } from "../../../db/client";
import { eq, asc } from "drizzle-orm";
import StudyClient from "./client";

export default async function StudyPage({ params }: { params: { bookId: string } }) {
  const { bookId } = params;
  try {
    const words = await db
      .select()
      .from(schema.Words)
      .where(eq(schema.Words.bookId, bookId))
      .orderBy(asc(schema.Words.wordRank));
    return <StudyClient words={words as any} bookId={bookId} />;
  } catch {
    return <StudyClient words={[]} bookId={bookId} />;
  }
}
