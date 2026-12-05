ALTER TABLE trial_students ADD COLUMN reviewed_cards JSONB NOT NULL DEFAULT '{}'::jsonb;
