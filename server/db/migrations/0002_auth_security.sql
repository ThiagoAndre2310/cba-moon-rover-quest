CREATE TABLE auth_login_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email_digest CHAR(64) NOT NULL,
  succeeded BOOLEAN NOT NULL,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX auth_login_attempts_window_idx ON auth_login_attempts (email_digest, attempted_at DESC)
  WHERE succeeded = false;

INSERT INTO roles (key, name, description)
VALUES
  ('administrator', 'Administrador', 'Acceso administrativo completo.'),
  ('coordinator', 'Coordinador', 'Gestión operativa de eventos, inscripciones y solicitudes.')
ON CONFLICT (key) DO NOTHING;

INSERT INTO permissions (key, description)
VALUES
  ('panel.access', 'Acceder al panel administrativo.'),
  ('users.manage', 'Administrar cuentas y asignaciones de rol.'),
  ('events.manage', 'Gestionar eventos y actividades.'),
  ('registrations.manage', 'Consultar y gestionar inscripciones.'),
  ('requests.manage', 'Revisar solicitudes institucionales y proyectos.'),
  ('articles.manage', 'Gestionar contenido educativo.'),
  ('audit.read', 'Consultar el historial administrativo.')
ON CONFLICT (key) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id)
SELECT roles.id, permissions.id
FROM roles CROSS JOIN permissions
WHERE roles.key = 'administrator'
ON CONFLICT DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id)
SELECT roles.id, permissions.id
FROM roles CROSS JOIN permissions
WHERE roles.key = 'coordinator'
  AND permissions.key IN ('panel.access', 'events.manage', 'registrations.manage', 'requests.manage', 'articles.manage')
ON CONFLICT DO NOTHING;
