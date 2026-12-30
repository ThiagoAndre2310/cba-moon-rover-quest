-- ========== Enums ==========
CREATE TYPE public.app_role AS ENUM ('admin', 'coordinator', 'editor');
CREATE TYPE public.app_permission AS ENUM (
  'manage_users', 'manage_schools', 'manage_events', 'manage_articles',
  'view_registrations', 'manage_registrations',
  'view_participant_data', 'manage_participant_data',
  'manage_requests', 'view_logs', 'write_logs'
);
CREATE TYPE public.event_type AS ENUM ('cientifico_por_un_dia', 'feria_stem', 'talk_cine', 'talk_colegio', 'taller', 'otro');
CREATE TYPE public.event_status AS ENUM ('draft', 'published', 'cancelled', 'completed');
CREATE TYPE public.registration_status AS ENUM ('confirmed', 'cancelled', 'attended', 'no_show');
CREATE TYPE public.authorization_status AS ENUM ('pending', 'recorded', 'revoked');
CREATE TYPE public.authorization_type AS ENUM ('digital', 'email', 'signed_document', 'institutional', 'other');
CREATE TYPE public.proof_review_status AS ENUM ('not_submitted', 'pending_review', 'approved', 'rejected');
CREATE TYPE public.request_status AS ENUM ('new', 'in_review', 'approved', 'scheduled', 'completed', 'declined', 'cancelled');
CREATE TYPE public.article_status AS ENUM ('draft', 'published', 'archived');

-- ========== Shared trigger: updated_at ==========
CREATE FUNCTION public.set_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END $$;

-- ========== Users, roles, permissions ==========
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  email text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

CREATE TABLE public.role_permissions (
  role public.app_role NOT NULL,
  permission public.app_permission NOT NULL,
  PRIMARY KEY (role, permission)
);

INSERT INTO public.role_permissions (role, permission) VALUES
  ('admin','manage_users'), ('admin','manage_schools'), ('admin','manage_events'), ('admin','manage_articles'),
  ('admin','view_registrations'), ('admin','manage_registrations'),
  ('admin','view_participant_data'), ('admin','manage_participant_data'),
  ('admin','manage_requests'), ('admin','view_logs'), ('admin','write_logs'),
  ('coordinator','manage_schools'), ('coordinator','manage_events'),
  ('coordinator','view_registrations'), ('coordinator','manage_registrations'),
  ('coordinator','view_participant_data'), ('coordinator','manage_participant_data'),
  ('coordinator','manage_requests'), ('coordinator','write_logs'),
  ('editor','manage_articles'), ('editor','manage_events'), ('editor','write_logs');

CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE FUNCTION public.has_permission(_user_id uuid, _permission public.app_permission)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles ur
    JOIN public.role_permissions rp ON rp.role = ur.role
    WHERE ur.user_id = _user_id AND rp.permission = _permission
  )
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
REVOKE EXECUTE ON FUNCTION public.has_permission(uuid, public.app_permission) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_permission(uuid, public.app_permission) TO authenticated, service_role;

GRANT SELECT ON public.profiles TO authenticated;
GRANT UPDATE (full_name) ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own profile or user managers can read" ON public.profiles FOR SELECT TO authenticated
  USING (id = (select auth.uid()) OR (select public.has_permission((select auth.uid()), 'manage_users')));
CREATE POLICY "Own profile or user managers can update" ON public.profiles FOR UPDATE TO authenticated
  USING (id = (select auth.uid()) OR (select public.has_permission((select auth.uid()), 'manage_users')))
  WITH CHECK (id = (select auth.uid()) OR (select public.has_permission((select auth.uid()), 'manage_users')));
CREATE TRIGGER profiles_set_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

GRANT SELECT, INSERT, DELETE ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own roles or user managers can read" ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.has_permission((select auth.uid()), 'manage_users')));
CREATE POLICY "User managers can assign roles" ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_users')));
CREATE POLICY "User managers can remove roles" ON public.user_roles FOR DELETE TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_users')));

GRANT SELECT ON public.role_permissions TO authenticated;
GRANT ALL ON public.role_permissions TO service_role;
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Signed-in users can read role permissions" ON public.role_permissions FOR SELECT TO authenticated USING (true);

-- Profile row for every new account
CREATE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (NEW.id, NEW.raw_user_meta_data ->> 'full_name', NEW.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM public, anon, authenticated;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ========== Schools ==========
CREATE TABLE public.schools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (btrim(name) <> ''),
  city text,
  address text,
  contact_name text,
  contact_role text,
  contact_email text,
  contact_phone text,
  notes text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX schools_name_city_key ON public.schools (lower(btrim(name)), lower(btrim(coalesce(city, ''))));
GRANT SELECT, INSERT, UPDATE ON public.schools TO authenticated;
GRANT ALL ON public.schools TO service_role;
ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authorized staff can read schools" ON public.schools FOR SELECT TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_schools')));
CREATE POLICY "Authorized staff can add schools" ON public.schools FOR INSERT TO authenticated
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_schools')));
CREATE POLICY "Authorized staff can edit schools" ON public.schools FOR UPDATE TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_schools')))
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_schools')));
CREATE TRIGGER schools_set_updated_at BEFORE UPDATE ON public.schools FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ========== Events ==========
CREATE TABLE public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text NOT NULL CHECK (btrim(title) <> ''),
  event_type public.event_type NOT NULL DEFAULT 'otro',
  summary text,
  description text,
  location text,
  starts_at timestamptz,
  ends_at timestamptz,
  date_note text,
  status public.event_status NOT NULL DEFAULT 'draft',
  registration_enabled boolean NOT NULL DEFAULT false,
  registration_opens_at timestamptz,
  registration_closes_at timestamptz,
  capacity_limit integer CHECK (capacity_limit IS NULL OR capacity_limit > 0),
  requires_guardian_authorization boolean NOT NULL DEFAULT false,
  accepts_exhibitors boolean NOT NULL DEFAULT false,
  school_id uuid REFERENCES public.schools(id) ON DELETE SET NULL,
  settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (ends_at IS NULL OR starts_at IS NULL OR ends_at >= starts_at),
  CHECK (registration_closes_at IS NULL OR registration_opens_at IS NULL OR registration_closes_at >= registration_opens_at)
);
COMMENT ON COLUMN public.events.capacity_limit IS 'NULL = unlimited (default). Informational only: registrations are never rejected for reaching it.';
COMMENT ON COLUMN public.events.settings IS 'Public event configuration. Never store personal data here: published events are readable by anyone.';
CREATE INDEX events_status_starts_at_idx ON public.events (status, starts_at);
CREATE INDEX events_event_type_idx ON public.events (event_type);
CREATE INDEX events_school_id_idx ON public.events (school_id);
CREATE INDEX events_created_by_idx ON public.events (created_by);
GRANT SELECT ON public.events TO anon;
GRANT SELECT, INSERT, UPDATE ON public.events TO authenticated;
GRANT ALL ON public.events TO service_role;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can read non-draft events" ON public.events FOR SELECT TO anon
  USING (status <> 'draft');
CREATE POLICY "Signed-in users read non-draft events, managers all" ON public.events FOR SELECT TO authenticated
  USING (status <> 'draft' OR (select public.has_permission((select auth.uid()), 'manage_events')));
CREATE POLICY "Event managers can add events" ON public.events FOR INSERT TO authenticated
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_events')));
CREATE POLICY "Event managers can edit events" ON public.events FOR UPDATE TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_events')))
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_events')));
CREATE TRIGGER events_set_updated_at BEFORE UPDATE ON public.events FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ========== Registrations (attendees) ==========
CREATE TABLE public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE RESTRICT,
  school_id uuid REFERENCES public.schools(id) ON DELETE SET NULL,
  submission_id uuid NOT NULL UNIQUE,
  submission_group_id uuid,
  status public.registration_status NOT NULL DEFAULT 'confirmed',
  confirmed_at timestamptz NOT NULL DEFAULT now(),
  cancelled_at timestamptz,
  participant_full_name text NOT NULL CHECK (btrim(participant_full_name) <> ''),
  participant_type text NOT NULL DEFAULT 'student' CHECK (participant_type IN ('student', 'teacher', 'family', 'general')),
  grade_level text,
  school_name text,
  contact_name text,
  contact_email text,
  contact_phone text,
  data_consent boolean NOT NULL DEFAULT false,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (contact_email IS NOT NULL OR contact_phone IS NOT NULL)
);
COMMENT ON COLUMN public.registrations.submission_id IS 'Idempotency key generated by the form once per participant: a retry after a connection error reuses it and is ignored. Different participants of one family get different keys.';
COMMENT ON COLUMN public.registrations.submission_group_id IS 'Shared by the participants sent together in one form (a family or a group).';
COMMENT ON COLUMN public.registrations.status IS 'A saved registration is confirmed at once; guardian authorization is tracked separately in scientist_day_participants.';
CREATE INDEX registrations_event_created_idx ON public.registrations (event_id, created_at DESC);
CREATE INDEX registrations_school_id_idx ON public.registrations (school_id);
CREATE INDEX registrations_group_idx ON public.registrations (submission_group_id);
CREATE INDEX registrations_status_idx ON public.registrations (status);
CREATE INDEX registrations_contact_email_idx ON public.registrations (lower(contact_email));
GRANT SELECT, INSERT, UPDATE ON public.registrations TO authenticated;
GRANT ALL ON public.registrations TO service_role;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authorized staff can read registrations" ON public.registrations FOR SELECT TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'view_registrations')));
CREATE POLICY "Authorized staff can add registrations" ON public.registrations FOR INSERT TO authenticated
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_registrations')));
CREATE POLICY "Authorized staff can edit registrations" ON public.registrations FOR UPDATE TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_registrations')))
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_registrations')));
CREATE TRIGGER registrations_set_updated_at BEFORE UPDATE ON public.registrations FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ========== Científico por un Día: participant details and guardian authorization ==========
CREATE TABLE public.scientist_day_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id uuid NOT NULL UNIQUE REFERENCES public.registrations(id) ON DELETE CASCADE,
  selected_areas text[] NOT NULL DEFAULT '{}',
  guardian_full_name text NOT NULL CHECK (btrim(guardian_full_name) <> ''),
  guardian_relationship text,
  guardian_email text,
  guardian_phone text,
  emergency_contact_name text,
  emergency_contact_phone text,
  special_needs_notes text,
  authorization_status public.authorization_status NOT NULL DEFAULT 'pending',
  authorization_type public.authorization_type,
  authorization_description text,
  authorized_by_name text,
  authorized_by_relationship text,
  authorized_at timestamptz,
  proof_file_path text,
  proof_review_status public.proof_review_status NOT NULL DEFAULT 'not_submitted',
  proof_reviewed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  proof_reviewed_at timestamptz,
  proof_review_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (guardian_email IS NOT NULL OR guardian_phone IS NOT NULL),
  CONSTRAINT authorization_details_when_recorded CHECK (
    authorization_status = 'pending'
    OR (authorization_type IS NOT NULL AND authorized_by_name IS NOT NULL AND authorized_at IS NOT NULL)
  ),
  CONSTRAINT other_authorization_is_described CHECK (
    authorization_type IS DISTINCT FROM 'other' OR btrim(coalesce(authorization_description, '')) <> ''
  ),
  CONSTRAINT proof_review_has_reviewer CHECK (
    proof_review_status NOT IN ('approved', 'rejected') OR proof_reviewed_at IS NOT NULL
  )
);
COMMENT ON TABLE public.scientist_day_participants IS 'Guardian data and authorization for Científico por un Día. Independent of registrations.status: a registration stays confirmed while authorization is pending. No date of birth is stored.';
CREATE INDEX scientist_day_auth_status_idx ON public.scientist_day_participants (authorization_status);
CREATE INDEX scientist_day_proof_status_idx ON public.scientist_day_participants (proof_review_status);
CREATE INDEX scientist_day_reviewed_by_idx ON public.scientist_day_participants (proof_reviewed_by);
GRANT SELECT, INSERT, UPDATE ON public.scientist_day_participants TO authenticated;
GRANT ALL ON public.scientist_day_participants TO service_role;
ALTER TABLE public.scientist_day_participants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authorized staff can read participant details" ON public.scientist_day_participants FOR SELECT TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'view_participant_data')));
CREATE POLICY "Authorized staff can add participant details" ON public.scientist_day_participants FOR INSERT TO authenticated
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_participant_data')));
CREATE POLICY "Authorized staff can edit participant details" ON public.scientist_day_participants FOR UPDATE TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_participant_data')))
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_participant_data')));
CREATE TRIGGER scientist_day_set_updated_at BEFORE UPDATE ON public.scientist_day_participants FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE FUNCTION public.check_scientist_day_event()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.registrations r
    JOIN public.events e ON e.id = r.event_id
    WHERE r.id = NEW.registration_id AND e.event_type = 'cientifico_por_un_dia'
  ) THEN
    RAISE EXCEPTION 'scientist_day_participants requires a registration for a cientifico_por_un_dia event';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.check_scientist_day_event() FROM public, anon, authenticated;
CREATE TRIGGER scientist_day_check_event BEFORE INSERT OR UPDATE OF registration_id ON public.scientist_day_participants
  FOR EACH ROW EXECUTE FUNCTION public.check_scientist_day_event();

-- ========== School talk requests (institutional) ==========
CREATE TABLE public.school_talk_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL UNIQUE,
  school_id uuid REFERENCES public.schools(id) ON DELETE SET NULL,
  event_id uuid REFERENCES public.events(id) ON DELETE SET NULL,
  institution_name text NOT NULL CHECK (btrim(institution_name) <> ''),
  city text,
  contact_name text NOT NULL CHECK (btrim(contact_name) <> ''),
  contact_role text,
  contact_email text,
  contact_phone text,
  audience_grades text,
  estimated_attendees integer CHECK (estimated_attendees IS NULL OR estimated_attendees > 0),
  preferred_dates text,
  topics text,
  message text,
  status public.request_status NOT NULL DEFAULT 'new',
  assigned_to uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (contact_email IS NOT NULL OR contact_phone IS NOT NULL)
);
COMMENT ON COLUMN public.school_talk_requests.event_id IS 'The talk event created once the request is scheduled.';
CREATE INDEX school_talk_requests_status_created_idx ON public.school_talk_requests (status, created_at DESC);
CREATE INDEX school_talk_requests_school_id_idx ON public.school_talk_requests (school_id);
CREATE INDEX school_talk_requests_event_id_idx ON public.school_talk_requests (event_id);
CREATE INDEX school_talk_requests_assigned_to_idx ON public.school_talk_requests (assigned_to);
GRANT SELECT, INSERT, UPDATE ON public.school_talk_requests TO authenticated;
GRANT ALL ON public.school_talk_requests TO service_role;
ALTER TABLE public.school_talk_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authorized staff can read talk requests" ON public.school_talk_requests FOR SELECT TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_requests')));
CREATE POLICY "Authorized staff can add talk requests" ON public.school_talk_requests FOR INSERT TO authenticated
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_requests')));
CREATE POLICY "Authorized staff can edit talk requests" ON public.school_talk_requests FOR UPDATE TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_requests')))
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_requests')));
CREATE TRIGGER school_talk_requests_set_updated_at BEFORE UPDATE ON public.school_talk_requests FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ========== Exhibitor requests (Feria STEM) ==========
CREATE TABLE public.exhibitor_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL UNIQUE,
  event_id uuid REFERENCES public.events(id) ON DELETE SET NULL,
  school_id uuid REFERENCES public.schools(id) ON DELETE SET NULL,
  organization_name text NOT NULL CHECK (btrim(organization_name) <> ''),
  exhibitor_type text,
  contact_name text NOT NULL CHECK (btrim(contact_name) <> ''),
  contact_role text,
  contact_email text,
  contact_phone text,
  project_title text,
  project_description text,
  stem_area text,
  team_size integer CHECK (team_size IS NULL OR team_size > 0),
  requirements text,
  status public.request_status NOT NULL DEFAULT 'new',
  reviewed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (contact_email IS NOT NULL OR contact_phone IS NOT NULL)
);
CREATE INDEX exhibitor_requests_status_created_idx ON public.exhibitor_requests (status, created_at DESC);
CREATE INDEX exhibitor_requests_event_id_idx ON public.exhibitor_requests (event_id);
CREATE INDEX exhibitor_requests_school_id_idx ON public.exhibitor_requests (school_id);
CREATE INDEX exhibitor_requests_reviewed_by_idx ON public.exhibitor_requests (reviewed_by);
GRANT SELECT, INSERT, UPDATE ON public.exhibitor_requests TO authenticated;
GRANT ALL ON public.exhibitor_requests TO service_role;
ALTER TABLE public.exhibitor_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authorized staff can read exhibitor requests" ON public.exhibitor_requests FOR SELECT TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_requests')));
CREATE POLICY "Authorized staff can add exhibitor requests" ON public.exhibitor_requests FOR INSERT TO authenticated
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_requests')));
CREATE POLICY "Authorized staff can edit exhibitor requests" ON public.exhibitor_requests FOR UPDATE TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_requests')))
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_requests')));
CREATE TRIGGER exhibitor_requests_set_updated_at BEFORE UPDATE ON public.exhibitor_requests FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ========== Articles ==========
CREATE TABLE public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text NOT NULL CHECK (btrim(title) <> ''),
  summary text,
  category text NOT NULL,
  difficulty text CHECK (difficulty IS NULL OR difficulty IN ('Inicial', 'Intermedio', 'Avanzado')),
  reading_minutes integer CHECK (reading_minutes IS NULL OR reading_minutes > 0),
  sort_order integer NOT NULL DEFAULT 0,
  is_featured boolean NOT NULL DEFAULT false,
  status public.article_status NOT NULL DEFAULT 'draft',
  published_at timestamptz,
  author_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
COMMENT ON TABLE public.articles IS 'Publication data of the Hub articles. The article text itself lives in the site code, matched by slug.';
CREATE INDEX articles_status_sort_idx ON public.articles (status, sort_order);
CREATE INDEX articles_author_id_idx ON public.articles (author_id);
GRANT SELECT ON public.articles TO anon;
GRANT SELECT, INSERT, UPDATE ON public.articles TO authenticated;
GRANT ALL ON public.articles TO service_role;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can read published articles" ON public.articles FOR SELECT TO anon
  USING (status = 'published');
CREATE POLICY "Signed-in users read published articles, editors all" ON public.articles FOR SELECT TO authenticated
  USING (status = 'published' OR (select public.has_permission((select auth.uid()), 'manage_articles')));
CREATE POLICY "Article editors can add articles" ON public.articles FOR INSERT TO authenticated
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_articles')));
CREATE POLICY "Article editors can edit articles" ON public.articles FOR UPDATE TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'manage_articles')))
  WITH CHECK ((select public.has_permission((select auth.uid()), 'manage_articles')));
CREATE TRIGGER articles_set_updated_at BEFORE UPDATE ON public.articles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- The ten articles already live on the site; publication date was never recorded, so it stays empty.
INSERT INTO public.articles (slug, title, category, difficulty, reading_minutes, sort_order, status) VALUES
  ('aerospace-engineering', 'Introducción a la ingeniería aeroespacial', 'Vuelo y naves espaciales', 'Inicial', 8, 1, 'published'),
  ('planetary-rovers', 'Cómo funcionan los vehículos exploradores planetarios', 'Ciencia planetaria', 'Inicial', 9, 2, 'published'),
  ('mechanical-engineering', 'Principios de ingeniería mecánica', 'Sistemas mecánicos', 'Intermedio', 8, 3, 'published'),
  ('robotics-autonomy', 'Robótica y sistemas autónomos', 'Robótica y software', 'Intermedio', 10, 4, 'published'),
  ('materials-structures', 'Ciencia de materiales e ingeniería estructural', 'Materiales y estructuras', 'Intermedio', 9, 5, 'published'),
  ('motion-traction', 'Física del movimiento y la tracción', 'Física y movimiento', 'Inicial', 7, 6, 'published'),
  ('design-prototyping', 'Diseño de ingeniería y prototipado', 'Diseño y pruebas', 'Inicial', 8, 7, 'published'),
  ('embedded-electronics', 'Electrónica y sistemas embebidos', 'Electrónica y control', 'Intermedio', 9, 8, 'published'),
  ('ai-robotics', 'Inteligencia artificial aplicada a la robótica', 'Robótica y software', 'Avanzado', 10, 9, 'published'),
  ('space-exploration', 'Exploración espacial y tecnologías del futuro', 'Ciencia planetaria', 'Inicial', 9, 10, 'published');

-- ========== Admin logs (append-only) ==========
CREATE TABLE public.admin_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  actor_email text,
  action text NOT NULL CHECK (btrim(action) <> ''),
  entity_table text,
  entity_id uuid,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX admin_logs_created_idx ON public.admin_logs (created_at DESC);
CREATE INDEX admin_logs_actor_created_idx ON public.admin_logs (actor_id, created_at DESC);
CREATE INDEX admin_logs_entity_idx ON public.admin_logs (entity_table, entity_id);
GRANT SELECT, INSERT ON public.admin_logs TO authenticated;
GRANT SELECT, INSERT ON public.admin_logs TO service_role;
ALTER TABLE public.admin_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Log viewers can read admin logs" ON public.admin_logs FOR SELECT TO authenticated
  USING ((select public.has_permission((select auth.uid()), 'view_logs')));
CREATE POLICY "Staff can record their own actions" ON public.admin_logs FOR INSERT TO authenticated
  WITH CHECK (actor_id = (select auth.uid()) AND (select public.has_permission((select auth.uid()), 'write_logs')));