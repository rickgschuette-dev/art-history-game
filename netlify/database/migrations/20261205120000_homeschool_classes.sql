-- The old trial remains separate until its owner deliberately transfers it.
CREATE TABLE homeschool_classes (
  id UUID PRIMARY KEY,
  teacher_id TEXT NOT NULL,
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  unlocked JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX homeschool_classes_teacher_idx ON homeschool_classes (teacher_id);

CREATE TABLE homeschool_students (
  id UUID PRIMARY KEY,
  class_id UUID NOT NULL REFERENCES homeschool_classes(id),
  display_name TEXT NOT NULL CHECK (length(trim(display_name)) BETWEEN 1 AND 100),
  code TEXT NOT NULL UNIQUE CHECK (code ~ '^[0-9]{4}$'),
  active BOOLEAN NOT NULL DEFAULT true,
  work JSONB NOT NULL DEFAULT '{"cards":{}}'::jsonb,
  reviewed_cards JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX homeschool_students_class_idx ON homeschool_students (class_id);

CREATE TABLE homeschool_student_sessions (
  token_hash TEXT PRIMARY KEY,
  student_id UUID NOT NULL REFERENCES homeschool_students(id),
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE homeschool_login_attempts (
  address_hash TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL,
  window_start TIMESTAMPTZ NOT NULL DEFAULT now()
);
