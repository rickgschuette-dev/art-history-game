-- Isolated fictional student for the one-teacher, one-student field test.
CREATE TABLE field_test_work (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  work JSONB NOT NULL DEFAULT '{"cards":{}}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
INSERT INTO field_test_work (id) VALUES (1);
CREATE TABLE field_test_sessions (
  token_hash TEXT PRIMARY KEY,
  expires_at TIMESTAMPTZ NOT NULL
);
