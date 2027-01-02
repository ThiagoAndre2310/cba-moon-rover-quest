INSERT INTO schools (id, name, city, region)
VALUES (
  '00000000-0000-4000-8000-000000000101',
  'PRUEBA LOCAL — Colegio de demostración (no publicar)',
  'Datos locales',
  'Datos locales'
)
ON CONFLICT (id) DO NOTHING;

-- Actividades confirmadas del catálogo público. Las fechas son de 2027;
-- la inscripción se abre sin capacidad máxima y se confirma al guardar.
INSERT INTO events (
  slug, title, description, activity_type, publication_status, registration_status,
  dates_status, starts_at, ends_at, location, capacity
)
VALUES
  (
    'cientifico-por-un-dia-2027',
    'Científico por un Día',
    'Experiencia STEM para estudiantes de secundaria con talleres, experimentos y desafíos.',
    'scientist_day', 'published', 'open', 'confirmed',
    '2027-02-13 14:30:00-04', NULL,
    'CBA · Santa Cruz de la Sierra, Bolivia', NULL
  ),
  (
    'feria-stem-2027',
    'Feria STEM',
    'Encuentro de divulgación y experimentación en ciencia, tecnología, ingeniería y matemáticas.',
    'stem_fair', 'published', 'open', 'confirmed',
    '2027-02-18 09:00:00-04', '2027-02-19 18:00:00-04',
    'CBA, calle Sucre · Santa Cruz de la Sierra, Bolivia', NULL
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  activity_type = EXCLUDED.activity_type,
  publication_status = EXCLUDED.publication_status,
  registration_status = EXCLUDED.registration_status,
  dates_status = EXCLUDED.dates_status,
  starts_at = EXCLUDED.starts_at,
  ends_at = EXCLUDED.ends_at,
  location = EXCLUDED.location,
  capacity = EXCLUDED.capacity,
  updated_at = now();

INSERT INTO events (
  id, slug, title, description, activity_type, publication_status,
  registration_status, dates_status, starts_at, ends_at, location
)
VALUES
  ('00000000-0000-4000-8000-000000000201', 'local-prueba-cientifico-por-un-dia',
   'PRUEBA LOCAL — Científico por un Día (no publicar)', 'Dato ficticio para desarrollo local.',
   'scientist_day', 'draft', 'not_open', 'unconfirmed', NULL, NULL, 'Ubicación ficticia'),
  ('00000000-0000-4000-8000-000000000202', 'local-prueba-charla-cine',
   'PRUEBA LOCAL — Charla en el cine (solo demo local)', 'Actividad enteramente ficticia para probar el formulario en desarrollo local.',
   'cinema_talk', 'published', 'open', 'confirmed', '2027-02-20 15:00:00-04', '2027-02-20 17:00:00-04', 'Ubicación ficticia'),
  ('00000000-0000-4000-8000-000000000203', 'local-prueba-feria-stem',
   'PRUEBA LOCAL — Feria STEM (no publicar)', 'Dato ficticio para desarrollo local.',
   'stem_fair', 'draft', 'not_open', 'unconfirmed', NULL, NULL, 'Ubicación ficticia')
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  activity_type = EXCLUDED.activity_type,
  publication_status = EXCLUDED.publication_status,
  registration_status = EXCLUDED.registration_status,
  dates_status = EXCLUDED.dates_status,
  starts_at = EXCLUDED.starts_at,
  ends_at = EXCLUDED.ends_at,
  location = EXCLUDED.location,
  updated_at = now();
