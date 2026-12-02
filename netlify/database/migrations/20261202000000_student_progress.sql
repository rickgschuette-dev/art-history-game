-- Teacher and student identifiers are supplied by the authentication service.
-- No student records are created until a teacher adds a student.
CREATE TABLE student_profiles (
  id UUID PRIMARY KEY,
  teacher_id TEXT NOT NULL,
  display_name TEXT NOT NULL CHECK (length(trim(display_name)) BETWEEN 1 AND 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (id, teacher_id)
);

CREATE INDEX student_profiles_teacher_id_idx ON student_profiles (teacher_id);

CREATE TABLE student_card_progress (
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  card_id TEXT NOT NULL,
  card_data JSONB NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id, card_id)
);
