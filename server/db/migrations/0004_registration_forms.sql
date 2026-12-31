ALTER TABLE registrations
  ADD COLUMN registration_kind TEXT NOT NULL DEFAULT 'individual'
    CHECK (registration_kind IN ('individual', 'group'));

ALTER TABLE participants
  ADD COLUMN institution_name TEXT;

ALTER TABLE registration_contacts
  ADD COLUMN additional_info TEXT,
  ADD COLUMN privacy_consent_at TIMESTAMPTZ;

ALTER TABLE participant_authorizations
  DROP CONSTRAINT participant_authorizations_status_check,
  ADD COLUMN method_detail TEXT,
  ADD CONSTRAINT participant_authorizations_status_check
    CHECK (status IN ('not_required', 'pending', 'submitted', 'verified', 'correction_required'));

ALTER TABLE school_talk_requests
  DROP CONSTRAINT school_talk_requests_status_check,
  ADD CONSTRAINT school_talk_requests_status_check
    CHECK (status IN ('received', 'reviewing', 'accepted', 'rejected', 'completed', 'cancelled')),
  ADD COLUMN contact_role TEXT,
  ADD COLUMN course_level TEXT,
  ADD COLUMN preferred_period TEXT,
  ADD COLUMN privacy_consent_at TIMESTAMPTZ;

ALTER TABLE exhibitor_projects
  ALTER COLUMN project_title DROP NOT NULL,
  ALTER COLUMN project_description DROP NOT NULL,
  ADD COLUMN participation_type TEXT NOT NULL DEFAULT 'team'
    CHECK (participation_type IN ('individual', 'team', 'institution')),
  ADD COLUMN organization_name TEXT,
  ADD COLUMN contact_role TEXT,
  ADD COLUMN stem_area TEXT,
  ADD COLUMN technical_needs TEXT,
  ADD COLUMN privacy_consent_at TIMESTAMPTZ;

CREATE TABLE public_submission_rate_limits (
  route_key TEXT NOT NULL,
  client_digest TEXT NOT NULL,
  bucket_started_at TIMESTAMPTZ NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (route_key, client_digest, bucket_started_at)
);
CREATE INDEX public_submission_rate_limits_cleanup_idx
  ON public_submission_rate_limits (bucket_started_at);
