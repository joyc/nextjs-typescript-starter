BEGIN;

-- Ensure the User table exists (as used by app/db.ts)
CREATE TABLE IF NOT EXISTS public."User" (
  id SERIAL PRIMARY KEY,
  email VARCHAR(64),
  password VARCHAR(64)
);

-- 1) User-Book Progress
CREATE TABLE IF NOT EXISTS public.user_book_progress (
  id BIGSERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES public."User"(id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES public.books("bookId") ON DELETE CASCADE,
  last_word_rank INTEGER NULL REFERENCES public.words("wordRank") ON DELETE SET NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  studied_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now(),
  CONSTRAINT uk_user_book UNIQUE (user_id, book_id)
);

-- Touch updated_at on update
CREATE OR REPLACE FUNCTION public.touch_user_book_progress() RETURNS trigger AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_touch_user_book_progress ON public.user_book_progress;
CREATE TRIGGER trg_touch_user_book_progress
BEFORE UPDATE ON public.user_book_progress
FOR EACH ROW EXECUTE FUNCTION public.touch_user_book_progress();

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ubp_user_updated_at ON public.user_book_progress(user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_ubp_book ON public.user_book_progress(book_id);

-- 2) User-Word Progress (fine-grained)
CREATE TABLE IF NOT EXISTS public.user_word_progress (
  id BIGSERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES public."User"(id) ON DELETE CASCADE,
  word_rank INTEGER NOT NULL REFERENCES public.words("wordRank") ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES public.books("bookId") ON DELETE CASCADE,
  status SMALLINT NOT NULL DEFAULT 1, -- 1 seen, 2 learned, 3 mastered
  seen_count INTEGER NOT NULL DEFAULT 1,
  correct_count INTEGER NOT NULL DEFAULT 0,
  first_seen_at TIMESTAMP NOT NULL DEFAULT now(),
  last_seen_at TIMESTAMP NOT NULL DEFAULT now(),
  CONSTRAINT uk_user_word UNIQUE (user_id, word_rank)
);

CREATE INDEX IF NOT EXISTS idx_uwp_user_book ON public.user_word_progress(user_id, book_id);
CREATE INDEX IF NOT EXISTS idx_uwp_user_last_seen ON public.user_word_progress(user_id, last_seen_at DESC);

-- 3) Study Events (optional, analytics)
CREATE TABLE IF NOT EXISTS public.study_events (
  id BIGSERIAL PRIMARY KEY,
  user_id INTEGER NULL REFERENCES public."User"(id) ON DELETE SET NULL,
  book_id TEXT NULL REFERENCES public.books("bookId") ON DELETE SET NULL,
  word_rank INTEGER NULL REFERENCES public.words("wordRank") ON DELETE SET NULL,
  event TEXT NOT NULL,
  payload JSONB NULL,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_se_user_time ON public.study_events(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_se_event_time ON public.study_events(event, created_at DESC);

COMMIT;

