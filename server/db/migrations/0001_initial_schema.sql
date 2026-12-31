CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  display_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX users_email_lower_unique ON users (lower(email));

CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE user_roles (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
  assigned_by UUID REFERENCES users(id) ON DELETE SET NULL,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, role_id)
);

CREATE TABLE role_permissions (
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
  permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE RESTRICT,
  PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE admin_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  token_hash TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  last_seen_at TIMESTAMPTZ,
  CHECK (expires_at > created_at)
);
CREATE INDEX admin_sessions_active_user_idx ON admin_sessions (user_id, expires_at)
  WHERE revoked_at IS NULL;

CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  city TEXT,
  region TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX schools_name_idx ON schools (lower(name));

CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('scientist_day', 'cinema_talk', 'stem_fair', 'other')),
  publication_status TEXT NOT NULL DEFAULT 'draft'
    CHECK (publication_status IN ('draft', 'published', 'archived')),
  registration_status TEXT NOT NULL DEFAULT 'not_open'
    CHECK (registration_status IN ('not_open', 'open', 'closed')),
  dates_status TEXT NOT NULL DEFAULT 'unconfirmed'
    CHECK (dates_status IN ('unconfirmed', 'confirmed')),
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  registration_opens_at TIMESTAMPTZ,
  registration_closes_at TIMESTAMPTZ,
  capacity INTEGER CHECK (capacity IS NULL OR capacity > 0),
  location TEXT,
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (ends_at IS NULL OR starts_at IS NOT NULL AND ends_at >= starts_at),
  CHECK (registration_closes_at IS NULL OR registration_opens_at IS NULL
    OR registration_closes_at >= registration_opens_at),
  CHECK (registration_status <> 'open' OR publication_status = 'published'),
  CHECK (publication_status <> 'published' OR dates_status = 'confirmed' AND starts_at IS NOT NULL),
  CHECK (registration_status <> 'open' OR starts_at IS NOT NULL)
);
CREATE INDEX events_public_list_idx ON events (starts_at, activity_type)
  WHERE publication_status = 'published';
CREATE INDEX events_registration_idx ON events (registration_status, registration_opens_at)
  WHERE publication_status = 'published';

CREATE TABLE registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE RESTRICT,
  public_reference TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
  idempotency_key UUID NOT NULL,
  confirmed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (event_id, idempotency_key),
  CHECK ((status = 'cancelled') = (cancelled_at IS NOT NULL))
);
CREATE INDEX registrations_event_status_created_idx
  ON registrations (event_id, status, created_at DESC);

CREATE TABLE registration_contacts (
  registration_id UUID PRIMARY KEY REFERENCES registrations(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  relationship TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX registration_contacts_email_idx ON registration_contacts (lower(email));

CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id UUID NOT NULL REFERENCES registrations(id) ON DELETE RESTRICT,
  school_id UUID REFERENCES schools(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  grade_or_course TEXT,
  interest_areas TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX participants_registration_idx ON participants (registration_id);
CREATE INDEX participants_school_idx ON participants (school_id) WHERE school_id IS NOT NULL;

CREATE TABLE participant_authorizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID NOT NULL UNIQUE REFERENCES participants(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('not_required', 'pending', 'submitted', 'verified', 'rejected')),
  method TEXT,
  guardian_name TEXT,
  guardian_relationship TEXT,
  guardian_email TEXT,
  guardian_phone TEXT,
  received_at TIMESTAMPTZ,
  reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  internal_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (status <> 'verified' OR reviewed_at IS NOT NULL)
);
CREATE INDEX participant_authorizations_status_idx ON participant_authorizations (status, created_at);

CREATE TABLE school_talk_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID REFERENCES schools(id) ON DELETE SET NULL,
  school_name_snapshot TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  topic TEXT NOT NULL,
  approximate_participants INTEGER CHECK (approximate_participants IS NULL OR approximate_participants > 0),
  status TEXT NOT NULL DEFAULT 'received'
    CHECK (status IN ('received', 'reviewing', 'accepted', 'rejected', 'completed')),
  message TEXT,
  reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX school_talk_requests_review_idx ON school_talk_requests (status, created_at DESC);
CREATE INDEX school_talk_requests_contact_email_idx ON school_talk_requests (lower(contact_email));

CREATE TABLE school_talk_date_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID NOT NULL REFERENCES school_talk_requests(id) ON DELETE RESTRICT,
  preferred_date DATE NOT NULL,
  time_note TEXT,
  UNIQUE (request_id, preferred_date)
);

CREATE TABLE exhibitor_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE RESTRICT,
  school_id UUID REFERENCES schools(id) ON DELETE SET NULL,
  project_title TEXT NOT NULL,
  project_description TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  status TEXT NOT NULL DEFAULT 'received'
    CHECK (status IN ('received', 'reviewing', 'accepted', 'rejected', 'withdrawn')),
  reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX exhibitor_projects_event_status_idx ON exhibitor_projects (event_id, status, created_at DESC);

CREATE TABLE exhibitor_team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES exhibitor_projects(id) ON DELETE RESTRICT,
  full_name TEXT NOT NULL,
  grade_or_course TEXT,
  school_id UUID REFERENCES schools(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX exhibitor_team_members_project_idx ON exhibitor_team_members (project_id);

CREATE TABLE private_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id UUID REFERENCES registrations(id) ON DELETE RESTRICT,
  authorization_id UUID REFERENCES participant_authorizations(id) ON DELETE RESTRICT,
  school_talk_request_id UUID REFERENCES school_talk_requests(id) ON DELETE RESTRICT,
  exhibitor_project_id UUID REFERENCES exhibitor_projects(id) ON DELETE RESTRICT,
  storage_key TEXT NOT NULL UNIQUE,
  original_name TEXT,
  media_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL CHECK (size_bytes > 0),
  checksum TEXT,
  uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'quarantined', 'removed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (num_nonnulls(registration_id, authorization_id, school_talk_request_id, exhibitor_project_id) = 1)
);
CREATE INDEX private_files_registration_idx ON private_files (registration_id) WHERE registration_id IS NOT NULL;
CREATE INDEX private_files_authorization_idx ON private_files (authorization_id) WHERE authorization_id IS NOT NULL;
CREATE INDEX private_files_school_request_idx ON private_files (school_talk_request_id) WHERE school_talk_request_id IS NOT NULL;
CREATE INDEX private_files_project_idx ON private_files (exhibitor_project_id) WHERE exhibitor_project_id IS NOT NULL;

CREATE TABLE admin_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX admin_logs_actor_created_idx ON admin_logs (actor_user_id, created_at DESC);
CREATE INDEX admin_logs_entity_idx ON admin_logs (entity_type, entity_id, created_at DESC);
