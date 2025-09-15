import { pgTable, serial, integer, text, boolean, timestamp, jsonb, bigserial, unique, index } from 'drizzle-orm/pg-core';

// Existing user table used by app/db.ts ensureTableExists
export const User = pgTable('User', {
  id: serial('id').primaryKey(),
  email: text('email'),
  password: text('password'),
});

export const Books = pgTable('books', {
  bookId: text('bookId').primaryKey(),
  title: text('title').notNull(),
  wordsCount: integer('wordsCount').notNull().default(0),
  coverUrl: text('coverUrl'),
  tags: jsonb('tags'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
});

export const Words = pgTable('words', {
  wordRank: integer('wordRank').primaryKey(),
  headWord: text('headWord').notNull(),
  content: jsonb('content'),
  bookId: text('bookId'),
});

export const UserBookProgress = pgTable(
  'user_book_progress',
  {
    id: bigserial('id', { mode: 'number' }).primaryKey(),
    userId: integer('user_id').notNull(),
    bookId: text('book_id').notNull(),
    lastWordRank: integer('last_word_rank'),
    completed: boolean('completed').notNull().default(false),
    studiedCount: integer('studied_count').notNull().default(0),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (t) => {
    return {
      ukUserBook: unique('uk_user_book').on(t.userId, t.bookId),
      idxUserUpdatedAt: index('idx_ubp_user_updated_at').on(t.userId, t.updatedAt),
      idxBook: index('idx_ubp_book').on(t.bookId),
    };
  }
);

export const UserWordProgress = pgTable(
  'user_word_progress',
  {
    id: bigserial('id', { mode: 'number' }).primaryKey(),
    userId: integer('user_id').notNull(),
    wordRank: integer('word_rank').notNull(),
    bookId: text('book_id').notNull(),
    status: integer('status').notNull().default(1),
    seenCount: integer('seen_count').notNull().default(1),
    correctCount: integer('correct_count').notNull().default(0),
    firstSeenAt: timestamp('first_seen_at').notNull().defaultNow(),
    lastSeenAt: timestamp('last_seen_at').notNull().defaultNow(),
  },
  (t) => {
    return {
      ukUserWord: unique('uk_user_word').on(t.userId, t.wordRank),
      idxUserBook: index('idx_uwp_user_book').on(t.userId, t.bookId),
      idxUserLastSeen: index('idx_uwp_user_last_seen').on(t.userId, t.lastSeenAt),
    };
  }
);

export const StudyEvents = pgTable(
  'study_events',
  {
    id: bigserial('id', { mode: 'number' }).primaryKey(),
    userId: integer('user_id'),
    bookId: text('book_id'),
    wordRank: integer('word_rank'),
    event: text('event').notNull(),
    payload: jsonb('payload'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (t) => {
    return {
      idxUserTime: index('idx_se_user_time').on(t.userId, t.createdAt),
      idxEventTime: index('idx_se_event_time').on(t.event, t.createdAt),
    };
  }
);

// Note: Foreign keys & triggers are handled by SQL migrations. Keep schema minimal & aligned.

