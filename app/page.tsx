import { db, schema } from '../db/client';
import HomeClient from './home-client';

export default async function Page() {
  try {
    const books = await db.select().from(schema.Books);
    return <HomeClient books={books as any} />;
  } catch (err) {
    // 兜底：渲染空列表，交由客户端显示
    return <HomeClient books={[]} />;
  }
}
