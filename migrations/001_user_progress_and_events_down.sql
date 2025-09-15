BEGIN;

-- 3) Study Events
DROP INDEX IF EXISTS idx_se_event_time;
DROP INDEX IF EXISTS idx_se_user_time;
DROP TABLE IF EXISTS public.study_events;

-- 2) User-Word Progress
DROP INDEX IF EXISTS idx_uwp_user_last_seen;
DROP INDEX IF EXISTS idx_uwp_user_book;
DROP TABLE IF EXISTS public.user_word_progress;

-- 1) User-Book Progress
DROP TRIGGER IF EXISTS trg_touch_user_book_progress ON public.user_book_progress;
DROP FUNCTION IF EXISTS public.touch_user_book_progress();
DROP INDEX IF EXISTS idx_ubp_book;
DROP INDEX IF EXISTS idx_ubp_user_updated_at;
DROP TABLE IF EXISTS public.user_book_progress;

COMMIT;

