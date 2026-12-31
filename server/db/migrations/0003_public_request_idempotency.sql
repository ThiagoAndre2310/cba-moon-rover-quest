ALTER TABLE school_talk_requests
  ADD COLUMN public_reference TEXT,
  ADD COLUMN idempotency_key UUID;
CREATE UNIQUE INDEX school_talk_requests_public_reference_unique
  ON school_talk_requests (public_reference) WHERE public_reference IS NOT NULL;
CREATE UNIQUE INDEX school_talk_requests_idempotency_unique
  ON school_talk_requests (idempotency_key) WHERE idempotency_key IS NOT NULL;

ALTER TABLE exhibitor_projects
  ADD COLUMN public_reference TEXT,
  ADD COLUMN idempotency_key UUID;
CREATE UNIQUE INDEX exhibitor_projects_public_reference_unique
  ON exhibitor_projects (public_reference) WHERE public_reference IS NOT NULL;
CREATE UNIQUE INDEX exhibitor_projects_idempotency_unique
  ON exhibitor_projects (idempotency_key) WHERE idempotency_key IS NOT NULL;
