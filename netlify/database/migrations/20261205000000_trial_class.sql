-- Separate test-class records from the earlier individual-teacher prototype.
CREATE TABLE trial_students (
  id UUID PRIMARY KEY,
  display_name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE CHECK (code ~ '^[0-9]{4}$'),
  active BOOLEAN NOT NULL DEFAULT true,
  work JSONB NOT NULL DEFAULT '{"cards":{}}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE trial_student_sessions (
  token_hash TEXT PRIMARY KEY,
  student_id UUID NOT NULL REFERENCES trial_students(id),
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE TABLE trial_login_attempts (
  address_hash TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL,
  window_start TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE trial_settings (id INTEGER PRIMARY KEY CHECK (id = 1), unlocked JSONB NOT NULL DEFAULT '[]'::jsonb);
INSERT INTO trial_settings (id) VALUES (1);
