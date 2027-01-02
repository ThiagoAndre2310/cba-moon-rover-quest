import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";

import { withBaseUrl } from "../lib/base-url";
import { getCurrentAdmin } from "../lib/auth-functions";

type Section = "overview" | "registrations" | "scientist" | "school" | "cinema" | "fair";
type Page<T> = { items: T[]; page: number; pageSize: number; total: number };
type Participant = {
  id: string;
  fullName: string;
  gradeOrCourse: string | null;
  institutionName: string | null;
  schoolName: string | null;
  authorizationId: string | null;
  authorizationStatus: string | null;
  authorizationMethod: string | null;
  authorizationMethodDetail: string | null;
  guardianName: string | null;
  guardianRelationship: string | null;
  guardianEmail: string | null;
  guardianPhone: string | null;
};
type Registration = {
  id: string;
  public_reference: string;
  status: string;
  registration_kind: string;
  created_at: string;
  event_slug: string;
  event_title: string;
  activity_type: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string | null;
  contact_relationship: string | null;
  additional_info: string | null;
  participants: Participant[];
};
type SchoolRequest = {
  id: string;
  public_reference: string;
  school_name_snapshot: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string | null;
  contact_role: string | null;
  topic: string;
  approximate_participants: number | null;
  course_level: string | null;
  preferred_period: string | null;
  preferred_dates: string[];
  message: string | null;
  status: string;
  created_at: string;
  admin_review_note: string | null;
};
type ExhibitorProject = {
  id: string;
  public_reference: string;
  event_title: string;
  project_title: string | null;
  project_description: string | null;
  participation_type: string;
  organization_name: string | null;
  contact_name: string;
  contact_email: string;
  contact_phone: string | null;
  contact_role: string | null;
  stem_area: string;
  technical_needs: string | null;
  status: string;
  created_at: string;
  admin_review_note: string | null;
  team_members: { id: string; fullName: string; gradeOrCourse: string | null }[];
};
type EventOption = { slug: string; title: string; activityType: string };
type Stats = {
  registrations_total: number;
  scientist_day_registrations: number;
  school_talk_requests: number;
  cinema_talk_registrations: number;
  stem_fair_requests: number;
  pending_requests: number;
  approved_requests: number;
  active_events: number;
  events: EventOption[];
};
type ApiEnvelope<T> = { data?: T; error?: { message?: string } };

const emptyStats: Stats = {
  registrations_total: 0,
  scientist_day_registrations: 0,
  school_talk_requests: 0,
  cinema_talk_registrations: 0,
  stem_fair_requests: 0,
  pending_requests: 0,
  approved_requests: 0,
  active_events: 0,
  events: [],
};

export const Route = createFileRoute("/admin")({
  loader: async () => {
    const identity = await getCurrentAdmin();
    if (!identity || !identity.permissions.includes("panel.access")) {
      throw redirect({ to: "/admin/login" });
    }
    return identity;
  },
  head: () => ({
    meta: [
      { title: "Panel administrativo | CBA NASA HERC" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminHomePage,
});

function AdminHomePage() {
  const identity = Route.useLoaderData();
  const router = useRouter();
  const canRegistrations = identity.permissions.includes("registrations.manage");
  const canRequests = identity.permissions.includes("requests.manage");
  const [section, setSection] = useState<Section>("overview");
  const [stats, setStats] = useState<Stats>(emptyStats);
  const [registrationPage, setRegistrationPage] = useState<Page<Registration>>({
    items: [],
    page: 1,
    pageSize: 25,
    total: 0,
  });
  const [schoolPage, setSchoolPage] = useState<Page<SchoolRequest>>({
    items: [],
    page: 1,
    pageSize: 25,
    total: 0,
  });
  const [projectPage, setProjectPage] = useState<Page<ExhibitorProject>>({
    items: [],
    page: 1,
    pageSize: 25,
    total: 0,
  });
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [activityFilter, setActivityFilter] = useState("");
  const [eventFilter, setEventFilter] = useState("");
  const [registrationStatus, setRegistrationStatus] = useState("");
  const [requestStatus, setRequestStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setError("");
    try {
      const tasks: Promise<unknown>[] = [adminGet<Stats>("/api/admin/stats").then(setStats)];
      const isRegistrationSection =
        section === "registrations" || section === "scientist" || section === "cinema";
      if (canRegistrations && isRegistrationSection) {
        const params = new URLSearchParams({
          page: String(registrationPage.page),
          pageSize: String(registrationPage.pageSize),
        });
        const fixedActivity =
          section === "scientist" ? "scientist_day" : section === "cinema" ? "cinema_talk" : "";
        const selectedActivity = fixedActivity || activityFilter;
        if (selectedActivity) params.set("activityType", selectedActivity);
        if (section === "cinema" && eventFilter) params.set("eventSlug", eventFilter);
        if (registrationStatus) params.set("status", registrationStatus);
        if (search) params.set("search", search);
        tasks.push(
          adminGet<Page<Registration>>("/api/admin/registrations?" + params.toString()).then(
            setRegistrationPage,
          ),
        );
      }
      if (canRequests && section === "school") {
        const params = new URLSearchParams({
          page: String(schoolPage.page),
          pageSize: String(schoolPage.pageSize),
        });
        if (requestStatus) params.set("status", requestStatus);
        tasks.push(
          adminGet<Page<SchoolRequest>>(
            "/api/admin/school-talk-requests?" + params.toString(),
          ).then(setSchoolPage),
        );
      }
      if (canRequests && section === "fair") {
        const params = new URLSearchParams({
          page: String(projectPage.page),
          pageSize: String(projectPage.pageSize),
        });
        if (requestStatus) params.set("status", requestStatus);
        tasks.push(
          adminGet<Page<ExhibitorProject>>(
            "/api/admin/exhibitor-projects?" + params.toString(),
          ).then(setProjectPage),
        );
      }
      await Promise.all(tasks);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudieron consultar los datos administrativos.",
      );
    }
  }, [
    activityFilter,
    canRegistrations,
    canRequests,
    eventFilter,
    projectPage.page,
    projectPage.pageSize,
    registrationPage.page,
    registrationPage.pageSize,
    registrationStatus,
    requestStatus,
    schoolPage.page,
    schoolPage.pageSize,
    search,
    section,
  ]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function updateStatus(
    path: string,
    body: { status: string; reviewNote?: string },
    successText: string,
  ) {
    setBusy(true);
    setMessage("");
    setError("");
    try {
      await adminPatch(path, body);
      setMessage(successText);
      await loadData();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No se pudo guardar el cambio.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setSigningOut(true);
    setMessage("");
    try {
      const response = await fetch(withBaseUrl("/api/auth/logout"), {
        method: "POST",
        credentials: "same-origin",
      });
      if (!response.ok) throw new Error("No se pudo cerrar la sesión. Intenta nuevamente.");
      await router.navigate({ to: "/admin/login" });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No se pudo conectar con el servidor.");
    } finally {
      setSigningOut(false);
    }
  }

  function showSection(next: Section) {
    setSection(next);
    setMessage("");
    if (next === "school" || next === "fair") setRequestStatus("");
    if (next === "registrations" || next === "scientist" || next === "cinema") {
      setRegistrationPage((current) => ({ ...current, page: 1 }));
    }
    if (next === "school") setSchoolPage((current) => ({ ...current, page: 1 }));
    if (next === "fair") setProjectPage((current) => ({ ...current, page: 1 }));
  }

  const roleNames = identity.roles
    .map((role) =>
      role === "administrator" ? "Administrador" : role === "coordinator" ? "Coordinador" : role,
    )
    .join(", ");
  const cinemaEvents = stats.events.filter((event) => event.activityType === "cinema_talk");

  return (
    <section className="min-h-screen bg-gradient-sky px-5 py-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="soft-card rounded-tl-[2rem] rounded-br-[2rem] border border-navy/12 bg-white p-6 sm:p-9">
          <p className="eyebrow text-azure">Administración protegida</p>
          <div className="mt-4 flex flex-wrap items-start justify-between gap-5">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-navy">
                Panel CBA NASA HERC
              </h1>
              <p className="mt-3 text-sm text-navy/70">
                {identity.displayName} · {identity.email} · {roleNames}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void loadData()}
                disabled={busy}
                className={secondaryButton}
              >
                Actualizar
              </button>
              <button
                type="button"
                onClick={() => void handleLogout()}
                disabled={signingOut}
                className={primaryButton}
              >
                {signingOut ? "Cerrando sesión…" : "Cerrar sesión"}
              </button>
            </div>
          </div>
          {import.meta.env.DEV ? (
            <p
              className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950"
              role="note"
            >
              Entorno local de demostración: todos los registros de esta base deben ser ficticios.
            </p>
          ) : null}
          <nav aria-label="Secciones del panel" className="mt-7 flex flex-wrap gap-2">
            <SectionButton active={section === "overview"} onClick={() => showSection("overview")}>
              Resumen
            </SectionButton>
            {canRegistrations ? (
              <>
                <SectionButton
                  active={section === "registrations"}
                  onClick={() => showSection("registrations")}
                >
                  Inscripciones
                </SectionButton>
                <SectionButton
                  active={section === "scientist"}
                  onClick={() => showSection("scientist")}
                >
                  Científico por un Día
                </SectionButton>
                <SectionButton active={section === "cinema"} onClick={() => showSection("cinema")}>
                  Charlas en el cine
                </SectionButton>
              </>
            ) : null}
            {canRequests ? (
              <>
                <SectionButton active={section === "school"} onClick={() => showSection("school")}>
                  Charlas en colegios
                </SectionButton>
                <SectionButton active={section === "fair"} onClick={() => showSection("fair")}>
                  Feria STEM
                </SectionButton>
              </>
            ) : null}
          </nav>
          {message ? (
            <p
              className="fade-in mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-950"
              role="status"
            >
              {message}
            </p>
          ) : null}
          {error ? (
            <p
              className="fade-in mt-5 rounded-xl bg-red-50 p-3 text-sm text-destructive"
              role="alert"
            >
              {error}
            </p>
          ) : null}
        </header>

        {section === "overview" ? (
          <section className="mt-8" aria-labelledby="overview-title">
            <div className="mb-4">
              <p className="eyebrow text-azure">Datos en tiempo real</p>
              <h2 id="overview-title" className="mt-2 text-2xl font-semibold text-navy">
                Resumen de actividades
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Total de inscripciones"
                value={stats.registrations_total}
                detail="Registros individuales y grupales"
              />
              <StatCard
                label="Científico por un Día"
                value={stats.scientist_day_registrations}
                detail="Inscripciones"
              />
              <StatCard
                label="Charlas en colegios"
                value={stats.school_talk_requests}
                detail="Solicitudes institucionales"
              />
              <StatCard
                label="Charlas en el cine"
                value={stats.cinema_talk_registrations}
                detail="Inscripciones individuales y grupales"
              />
              <StatCard
                label="Feria STEM"
                value={stats.stem_fair_requests}
                detail="Propuestas recibidas"
              />
              <StatCard
                label="Solicitudes pendientes"
                value={stats.pending_requests}
                detail="Por revisar o con información solicitada"
              />
              <StatCard
                label="Solicitudes aprobadas"
                value={stats.approved_requests}
                detail="Colegios y propuestas STEM"
              />
              <StatCard
                label="Eventos activos"
                value={stats.active_events}
                detail="Publicados y próximos o en curso"
              />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Las cifras se consultan desde PostgreSQL. «Pendientes» incluye las solicitudes
              recibidas, en revisión o con información solicitada.
            </p>
          </section>
        ) : null}

        {(section === "registrations" || section === "scientist" || section === "cinema") &&
        canRegistrations ? (
          <section className="mt-8" aria-labelledby="registration-title">
            <div className="mb-5">
              <p className="eyebrow text-azure">
                {section === "scientist"
                  ? "Autorizaciones de participantes"
                  : section === "cinema"
                    ? "Sesiones y grupos"
                    : "Búsqueda centralizada"}
              </p>
              <h2 id="registration-title" className="mt-2 text-2xl font-semibold text-navy">
                {section === "scientist"
                  ? "Científico por un Día"
                  : section === "cinema"
                    ? "Inscripciones a charlas en el cine"
                    : "Todas las inscripciones"}
              </h2>
            </div>
            <div className="soft-card rounded-2xl border border-navy/12 bg-white p-5 sm:p-6">
              <form
                className="grid gap-3 md:grid-cols-2 xl:grid-cols-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSearch(searchInput.trim());
                  setRegistrationPage((current) => ({ ...current, page: 1 }));
                }}
              >
                <label className="grid gap-1.5 text-xs font-medium text-navy">
                  Buscar nombre, institución o correo
                  <input
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                    className={inputClass}
                    placeholder="Nombre, colegio o correo"
                  />
                </label>
                {section === "registrations" ? (
                  <label className="grid gap-1.5 text-xs font-medium text-navy">
                    Actividad
                    <select
                      value={activityFilter}
                      onChange={(event) => {
                        setActivityFilter(event.target.value);
                        setRegistrationPage((current) => ({ ...current, page: 1 }));
                      }}
                      className={inputClass}
                    >
                      <option value="">Todas las actividades</option>
                      <option value="scientist_day">Científico por un Día</option>
                      <option value="cinema_talk">Charlas en el cine</option>
                      <option value="stem_fair">Feria STEM</option>
                      <option value="other">Otras</option>
                    </select>
                  </label>
                ) : null}
                {section === "cinema" ? (
                  <label className="grid gap-1.5 text-xs font-medium text-navy">
                    Sesión o evento
                    <select
                      value={eventFilter}
                      onChange={(event) => {
                        setEventFilter(event.target.value);
                        setRegistrationPage((current) => ({ ...current, page: 1 }));
                      }}
                      className={inputClass}
                    >
                      <option value="">Todas las sesiones</option>
                      {cinemaEvents.map((event) => (
                        <option key={event.slug} value={event.slug}>
                          {event.title}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
                <label className="grid gap-1.5 text-xs font-medium text-navy">
                  Estado
                  <select
                    value={registrationStatus}
                    onChange={(event) => {
                      setRegistrationStatus(event.target.value);
                      setRegistrationPage((current) => ({ ...current, page: 1 }));
                    }}
                    className={inputClass}
                  >
                    <option value="">Todos los estados</option>
                    <option value="confirmed">Confirmada</option>
                    <option value="cancelled">Cancelada</option>
                  </select>
                </label>
                <div className="flex items-end gap-2">
                  <button type="submit" className={primaryButton}>
                    Buscar
                  </button>
                  <button
                    type="button"
                    className={secondaryButton}
                    onClick={() => {
                      setSearchInput("");
                      setSearch("");
                      setActivityFilter("");
                      setEventFilter("");
                      setRegistrationStatus("");
                      setRegistrationPage((current) => ({ ...current, page: 1 }));
                    }}
                  >
                    Limpiar
                  </button>
                </div>
              </form>
              <p className="mt-4 text-xs text-muted-foreground">
                {registrationPage.total} registros encontrados · la fecha corresponde al momento de
                inscripción.
              </p>
            </div>
            <div className="mt-4 grid gap-4">
              {registrationPage.items.length ? (
                registrationPage.items.map((registration) => (
                  <RegistrationCard
                    key={registration.id}
                    registration={registration}
                    showAuthorization={
                      section === "scientist" || registration.activity_type === "scientist_day"
                    }
                    busy={busy}
                    onStatus={(status) =>
                      void updateStatus(
                        "/api/admin/registrations/" + registration.id,
                        { status },
                        status === "cancelled"
                          ? "Inscripción cancelada."
                          : "Inscripción reactivada.",
                      )
                    }
                    onAuthorization={(authorizationId, status) =>
                      void updateStatus(
                        "/api/admin/authorizations/" + authorizationId,
                        { status },
                        "Revisión de autorización guardada.",
                      )
                    }
                  />
                ))
              ) : (
                <EmptyState text="No hay registros para estos filtros." />
              )}
            </div>
            <Pagination
              page={registrationPage.page}
              pageSize={registrationPage.pageSize}
              total={registrationPage.total}
              onChange={(page) => setRegistrationPage((current) => ({ ...current, page }))}
            />
          </section>
        ) : null}

        {section === "school" && canRequests ? (
          <section className="mt-8" aria-labelledby="school-title">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-azure">Solicitudes institucionales</p>
                <h2 id="school-title" className="mt-2 text-2xl font-semibold text-navy">
                  Charlas en colegios
                </h2>
              </div>
              <label className="grid gap-1.5 text-xs font-medium text-navy">
                Estado de solicitud
                <select
                  value={requestStatus}
                  onChange={(event) => {
                    setRequestStatus(event.target.value);
                    setSchoolPage((current) => ({ ...current, page: 1 }));
                  }}
                  className={inputClass}
                >
                  <option value="">Todos los estados</option>
                  <option value="received">Recibida</option>
                  <option value="reviewing">En revisión</option>
                  <option value="info_requested">Información solicitada</option>
                  <option value="accepted">Aprobada</option>
                  <option value="rejected">Rechazada</option>
                  <option value="completed">Completada</option>
                  <option value="cancelled">Cancelada</option>
                </select>
              </label>
            </div>
            <div className="grid gap-4">
              {schoolPage.items.length ? (
                schoolPage.items.map((request) => (
                  <article
                    key={request.id}
                    className="rounded-2xl border border-navy/12 bg-white p-5 sm:p-6"
                  >
                    <RequestHeading
                      reference={request.public_reference}
                      title={request.school_name_snapshot}
                      status={request.status}
                      createdAt={request.created_at}
                    />
                    <ContactSummary
                      name={request.contact_name}
                      email={request.contact_email}
                      phone={request.contact_phone}
                    />
                    <div className="mt-4 grid gap-2 text-sm text-navy/80 sm:grid-cols-2">
                      <p>
                        <strong>Tema:</strong> {request.topic}
                      </p>
                      <p>
                        <strong>Estudiantes aprox.:</strong>{" "}
                        {request.approximate_participants ?? "No indicado"}
                      </p>
                      <p>
                        <strong>Curso o nivel:</strong> {request.course_level ?? "No indicado"}
                      </p>
                      <p>
                        <strong>Rol de contacto:</strong> {request.contact_role ?? "No indicado"}
                      </p>
                      <p className="sm:col-span-2">
                        <strong>Fechas preferidas:</strong>{" "}
                        {[
                          request.preferred_period,
                          ...(request.preferred_dates ?? []).map(formatDateOnly),
                        ]
                          .filter(Boolean)
                          .join(" · ") || "No indicadas"}
                      </p>
                    </div>
                    {request.message ? (
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-navy/75">
                        {request.message}
                      </p>
                    ) : null}
                    <PrivateFilesPanel entityType="school_request" entityId={request.id} />
                    <ReviewActions
                      status={request.status}
                      note={request.admin_review_note}
                      kind="school"
                      busy={busy}
                      onSave={(status, reviewNote) =>
                        void updateStatus(
                          "/api/admin/school-talk-requests/" + request.id,
                          { status, reviewNote },
                          "Solicitud escolar actualizada.",
                        )
                      }
                    />
                  </article>
                ))
              ) : (
                <EmptyState text="No hay solicitudes escolares para mostrar." />
              )}
            </div>
            <Pagination
              page={schoolPage.page}
              pageSize={schoolPage.pageSize}
              total={schoolPage.total}
              onChange={(page) => setSchoolPage((current) => ({ ...current, page }))}
            />
          </section>
        ) : null}

        {section === "fair" && canRequests ? (
          <section className="mt-8" aria-labelledby="fair-title">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-azure">Propuestas y expositores</p>
                <h2 id="fair-title" className="mt-2 text-2xl font-semibold text-navy">
                  Feria STEM
                </h2>
              </div>
              <label className="grid gap-1.5 text-xs font-medium text-navy">
                Estado de propuesta
                <select
                  value={requestStatus}
                  onChange={(event) => {
                    setRequestStatus(event.target.value);
                    setProjectPage((current) => ({ ...current, page: 1 }));
                  }}
                  className={inputClass}
                >
                  <option value="">Todos los estados</option>
                  <option value="received">Recibida</option>
                  <option value="reviewing">En revisión</option>
                  <option value="info_requested">Información solicitada</option>
                  <option value="accepted">Aprobada</option>
                  <option value="rejected">Rechazada</option>
                  <option value="withdrawn">Retirada</option>
                </select>
              </label>
            </div>
            <div className="grid gap-4">
              {projectPage.items.length ? (
                projectPage.items.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-2xl border border-navy/12 bg-white p-5 sm:p-6"
                  >
                    <RequestHeading
                      reference={project.public_reference}
                      title={
                        project.project_title ??
                        project.organization_name ??
                        "Participación individual"
                      }
                      status={project.status}
                      createdAt={project.created_at}
                    />
                    <p className="mt-2 text-sm text-muted-foreground">
                      {project.event_title} · {participationLabel(project.participation_type)} ·{" "}
                      {project.stem_area}
                    </p>
                    <ContactSummary
                      name={project.contact_name}
                      email={project.contact_email}
                      phone={project.contact_phone}
                    />
                    {project.organization_name ? (
                      <p className="mt-3 text-sm text-navy/80">
                        <strong>Institución:</strong> {project.organization_name}
                      </p>
                    ) : null}
                    {project.contact_role ? (
                      <p className="mt-2 text-sm text-navy/80">
                        <strong>Rol de contacto:</strong> {project.contact_role}
                      </p>
                    ) : null}
                    {project.project_description ? (
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-navy/75">
                        {project.project_description}
                      </p>
                    ) : null}
                    {project.team_members?.length ? (
                      <div className="mt-3 text-sm text-navy/75">
                        <strong>Integrantes:</strong>
                        <ul className="mt-1 list-inside list-disc">
                          {project.team_members.map((member) => (
                            <li key={member.id}>
                              {member.fullName}
                              {member.gradeOrCourse ? " · " + member.gradeOrCourse : ""}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    <p className="mt-3 whitespace-pre-wrap text-sm text-navy/75">
                      <strong>Necesidades técnicas:</strong>{" "}
                      {project.technical_needs || "No indicadas"}
                    </p>
                    <PrivateFilesPanel entityType="exhibitor_project" entityId={project.id} />
                    <ReviewActions
                      status={project.status}
                      note={project.admin_review_note}
                      kind="project"
                      busy={busy}
                      onSave={(status, reviewNote) =>
                        void updateStatus(
                          "/api/admin/exhibitor-projects/" + project.id,
                          { status, reviewNote },
                          "Propuesta STEM actualizada.",
                        )
                      }
                    />
                  </article>
                ))
              ) : (
                <EmptyState text="No hay propuestas STEM para mostrar." />
              )}
            </div>
            <Pagination
              page={projectPage.page}
              pageSize={projectPage.pageSize}
              total={projectPage.total}
              onChange={(page) => setProjectPage((current) => ({ ...current, page }))}
            />
          </section>
        ) : null}
      </div>
    </section>
  );
}

async function adminGet<T>(path: string): Promise<T> {
  const response = await fetch(withBaseUrl(path), {
    credentials: "same-origin",
    cache: "no-store",
  });
  const payload = (await response.json()) as ApiEnvelope<T>;
  if (!response.ok || payload.data === undefined) {
    throw new Error(payload.error?.message ?? "No se pudo consultar el panel.");
  }
  return payload.data;
}

async function adminPatch(path: string, body: { status: string; reviewNote?: string }) {
  const response = await fetch(withBaseUrl(path), {
    method: "PATCH",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const payload = (await response.json()) as ApiEnvelope<unknown>;
  if (!response.ok) throw new Error(payload.error?.message ?? "No se pudo guardar el cambio.");
}

type PrivateFile = {
  id: string;
  original_name: string | null;
  media_type: string;
  size_bytes: number;
  created_at: string;
};
type PrivateFileEntity = "registration" | "authorization" | "school_request" | "exhibitor_project";

function PrivateFilesPanel({
  entityType,
  entityId,
}: {
  entityType: PrivateFileEntity;
  entityId: string;
}) {
  const [files, setFiles] = useState<PrivateFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadFiles = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ entityType, entityId });
      setFiles(await adminGet<PrivateFile[]>("/api/admin/files?" + params.toString()));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No se pudieron consultar los documentos.");
    } finally {
      setLoading(false);
    }
  }, [entityId, entityType]);

  useEffect(() => {
    void loadFiles();
  }, [loadFiles]);

  async function uploadFile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedFile) return;
    const formElement = event.currentTarget;
    setUploading(true);
    setError("");
    setMessage("");
    const form = new FormData();
    form.set("entityType", entityType);
    form.set("entityId", entityId);
    form.set("file", selectedFile);
    try {
      const response = await fetch(withBaseUrl("/api/admin/files"), {
        method: "POST",
        credentials: "same-origin",
        body: form,
      });
      const payload = (await response.json()) as ApiEnvelope<PrivateFile>;
      if (!response.ok)
        throw new Error(payload.error?.message ?? "No se pudo guardar el documento.");
      setSelectedFile(null);
      formElement.reset();
      setMessage("Documento privado guardado.");
      await loadFiles();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No se pudo guardar el documento.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <section
      className="mt-4 rounded-xl border border-navy/10 bg-mist p-4"
      aria-label="Documentos privados"
    >
      <h4 className="text-sm font-semibold text-navy">Documentos privados</h4>
      <form
        className="mt-3 flex flex-wrap items-end gap-2"
        onSubmit={(event) => void uploadFile(event)}
      >
        <label className="grid min-w-0 flex-1 gap-1.5 text-xs font-medium text-navy">
          PDF, PNG o JPEG · máximo 10 MiB
          <input
            type="file"
            accept="application/pdf,image/png,image/jpeg"
            onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
            className="min-h-10 w-full rounded-xl border border-navy/15 bg-white px-3 py-2 text-xs"
          />
        </label>
        <button type="submit" disabled={!selectedFile || uploading} className={secondaryButton}>
          {uploading ? "Guardando…" : "Adjuntar"}
        </button>
      </form>
      {loading ? (
        <p className="mt-3 text-xs text-muted-foreground">Consultando documentos…</p>
      ) : null}
      {files.length ? (
        <ul className="mt-3 grid gap-2">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-xs"
            >
              <span className="min-w-0 break-all text-navy">
                {file.original_name ?? "Documento"} · {(file.size_bytes / 1024).toFixed(0)} KiB
              </span>
              <a
                className="font-medium text-azure underline underline-offset-2"
                href={withBaseUrl("/api/admin/files/" + file.id)}
              >
                Descargar
              </a>
            </li>
          ))}
        </ul>
      ) : !loading ? (
        <p className="mt-3 text-xs text-muted-foreground">No hay documentos adjuntos.</p>
      ) : null}
      {message ? (
        <p className="mt-2 text-xs text-emerald-800" role="status">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="mt-2 text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </section>
  );
}

function SectionButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={
        "min-h-10 rounded-full border px-4 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-azure " +
        (active
          ? "border-navy bg-navy text-white"
          : "border-navy/15 bg-white text-navy hover:border-azure hover:bg-sky/50")
      }
    >
      {children}
    </button>
  );
}

function StatCard({ label, value, detail }: { label: string; value: number; detail: string }) {
  return (
    <article className="soft-card rounded-2xl border border-navy/12 bg-white p-5">
      <p className="eyebrow text-azure">{label}</p>
      <p className="mt-4 text-4xl font-semibold tracking-tight text-navy">
        {value.toLocaleString("es-BO")}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{detail}</p>
    </article>
  );
}

function RegistrationCard({
  registration,
  showAuthorization,
  busy,
  onStatus,
  onAuthorization,
}: {
  registration: Registration;
  showAuthorization: boolean;
  busy: boolean;
  onStatus: (status: "confirmed" | "cancelled") => void;
  onAuthorization: (authorizationId: string, status: string) => void;
}) {
  return (
    <article className="rounded-2xl border border-navy/12 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-azure">
            {registration.public_reference} ·{" "}
            {registration.registration_kind === "group" ? "Registro grupal" : "Registro individual"}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-navy">{registration.event_title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Inscripción: {formatDateTime(registration.created_at)} ·{" "}
            {statusLabel(registration.status)}
          </p>
        </div>
        {registration.status === "confirmed" ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => onStatus("cancelled")}
            className={dangerButton}
          >
            Cancelar inscripción
          </button>
        ) : registration.status === "cancelled" ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => onStatus("confirmed")}
            className={secondaryButton}
          >
            Reactivar inscripción
          </button>
        ) : null}
      </div>
      <ContactSummary
        name={registration.contact_name}
        email={registration.contact_email}
        phone={registration.contact_phone}
      />
      <details className="mt-4 rounded-xl bg-mist p-4">
        <summary className="cursor-pointer text-sm font-semibold text-navy">
          Ver detalles · {registration.participants?.length ?? 0} participantes
        </summary>
        <ul className="mt-3 grid gap-3">
          {(registration.participants ?? []).map((participant) => (
            <li
              key={participant.id}
              className="rounded-xl border border-navy/10 bg-white p-4 text-sm text-navy/80"
            >
              <p className="font-semibold text-navy">
                {participant.fullName}
                {participant.gradeOrCourse ? " · " + participant.gradeOrCourse : ""}
              </p>
              {participant.institutionName || participant.schoolName ? (
                <p className="mt-1">
                  Institución: {participant.institutionName ?? participant.schoolName}
                </p>
              ) : null}
              {showAuthorization ? (
                <div className="mt-3 border-t border-navy/10 pt-3">
                  <p>
                    <strong>Autorización:</strong>{" "}
                    {authorizationLabel(participant.authorizationStatus)}
                  </p>
                  <p className="mt-1">
                    <strong>Método:</strong>{" "}
                    {authorizationMethodLabel(participant.authorizationMethod)}
                    {participant.authorizationMethodDetail
                      ? " · " + participant.authorizationMethodDetail
                      : ""}
                  </p>
                  {participant.guardianName ? (
                    <p className="mt-1">
                      <strong>Tutor:</strong> {participant.guardianName}
                      {participant.guardianRelationship
                        ? " · " + participant.guardianRelationship
                        : ""}
                    </p>
                  ) : null}
                  {participant.guardianEmail ? (
                    <p className="mt-1">Correo del tutor: {participant.guardianEmail}</p>
                  ) : null}
                  {participant.guardianPhone ? (
                    <p className="mt-1">Teléfono del tutor: {participant.guardianPhone}</p>
                  ) : null}
                  {participant.authorizationId ? (
                    <>
                      <AuthorizationAction
                        status={participant.authorizationStatus}
                        busy={busy}
                        onSelect={(status) => onAuthorization(participant.authorizationId!, status)}
                      />
                      <PrivateFilesPanel
                        entityType="authorization"
                        entityId={participant.authorizationId}
                      />
                    </>
                  ) : (
                    <p className="mt-2 text-xs text-muted-foreground">
                      No hay una autorización asociada.
                    </p>
                  )}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
        {registration.contact_relationship || registration.additional_info ? (
          <div className="mt-3 border-t border-navy/10 pt-3 text-sm text-navy/75">
            {registration.contact_relationship ? (
              <p>Relación con participantes: {registration.contact_relationship}</p>
            ) : null}
            {registration.additional_info ? (
              <p className="mt-2 whitespace-pre-wrap">{registration.additional_info}</p>
            ) : null}
          </div>
        ) : null}
      </details>
      <PrivateFilesPanel entityType="registration" entityId={registration.id} />
    </article>
  );
}

function AuthorizationAction({
  status,
  busy,
  onSelect,
}: {
  status: string | null;
  busy: boolean;
  onSelect: (status: string) => void;
}) {
  const options = useMemo(
    () =>
      status === "pending"
        ? ["submitted"]
        : status === "submitted"
          ? ["verified", "correction_required"]
          : status === "correction_required"
            ? ["submitted"]
            : [],
    [status],
  );
  const [selected, setSelected] = useState(options[0] ?? "");
  useEffect(() => setSelected(options[0] ?? ""), [options, status]);
  if (!options.length)
    return <p className="mt-2 text-xs text-muted-foreground">Revisión finalizada.</p>;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <label className="sr-only">Resultado de revisión de autorización</label>
      <select
        aria-label="Resultado de revisión de autorización"
        value={selected}
        onChange={(event) => setSelected(event.target.value)}
        className={inputClass}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {statusLabel(option)}
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={busy}
        onClick={() => onSelect(selected)}
        className={secondaryButton}
      >
        Guardar revisión
      </button>
    </div>
  );
}

function RequestHeading({
  reference,
  title,
  status,
  createdAt,
}: {
  reference: string;
  title: string;
  status: string;
  createdAt: string;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="eyebrow text-azure">{reference}</p>
        <h3 className="mt-2 text-lg font-semibold text-navy">{title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">Solicitud: {formatDateTime(createdAt)}</p>
      </div>
      <span className="rounded-full bg-mist px-3 py-1.5 text-xs font-medium text-navy">
        {statusLabel(status)}
      </span>
    </div>
  );
}

function ReviewActions({
  status,
  note,
  kind,
  busy,
  onSave,
}: {
  status: string;
  note: string | null;
  kind: "school" | "project";
  busy: boolean;
  onSave: (status: string, note: string) => void;
}) {
  const options = useMemo(
    () =>
      kind === "school"
        ? status === "received"
          ? ["reviewing", "info_requested", "rejected"]
          : status === "reviewing"
            ? ["info_requested", "accepted", "rejected", "cancelled"]
            : status === "info_requested"
              ? ["reviewing", "accepted", "rejected", "cancelled"]
              : status === "accepted"
                ? ["completed", "cancelled"]
                : []
        : status === "received"
          ? ["reviewing", "info_requested", "rejected"]
          : status === "reviewing"
            ? ["info_requested", "accepted", "rejected", "withdrawn"]
            : status === "info_requested"
              ? ["reviewing", "accepted", "rejected", "withdrawn"]
              : status === "accepted"
                ? ["withdrawn"]
                : [],
    [kind, status],
  );
  const [selected, setSelected] = useState(options[0] ?? "");
  const [reviewNote, setReviewNote] = useState(note ?? "");
  useEffect(() => {
    setSelected(options[0] ?? "");
    setReviewNote(note ?? "");
  }, [note, options, status]);
  if (!options.length)
    return (
      <p className="mt-4 border-t border-navy/10 pt-3 text-xs text-muted-foreground">
        Estado final; la solicitud permanece disponible para consulta.
      </p>
    );
  return (
    <div className="mt-5 grid gap-3 border-t border-navy/10 pt-4 sm:grid-cols-[minmax(10rem,0.7fr)_minmax(0,1fr)_auto] sm:items-end">
      <label className="grid gap-1.5 text-xs font-medium text-navy">
        Resultado
        <select
          aria-label="Nuevo estado de solicitud"
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          className={inputClass}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {statusLabel(option)}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-xs font-medium text-navy">
        Nota interna
        <textarea
          value={reviewNote}
          onChange={(event) => setReviewNote(event.target.value)}
          rows={2}
          maxLength={2000}
          className={inputClass + " min-h-10 resize-y"}
          placeholder="Contexto para el equipo de revisión"
        />
      </label>
      <button
        type="button"
        disabled={busy || (selected === "info_requested" && !reviewNote.trim())}
        onClick={() => onSave(selected, reviewNote)}
        className={primaryButton}
      >
        Guardar decisión
      </button>
      {selected === "info_requested" ? (
        <p className="text-xs text-muted-foreground sm:col-span-3">
          La nota indica qué falta y queda registrada para el equipo de revisión.
        </p>
      ) : null}
    </div>
  );
}

function ContactSummary({
  name,
  email,
  phone,
}: {
  name: string;
  email: string;
  phone: string | null;
}) {
  return (
    <div className="mt-4 grid gap-1 border-t border-navy/10 pt-3 text-sm text-navy/75 sm:grid-cols-2">
      <p>{name}</p>
      <p>
        <a
          className="break-all underline decoration-azure/50 underline-offset-2"
          href={"mailto:" + email}
        >
          {email}
        </a>
      </p>
      {phone ? <p>{phone}</p> : null}
    </div>
  );
}

function Pagination({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;
  return (
    <nav
      aria-label="Paginación de resultados"
      className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy/10 bg-white p-4"
    >
      <p className="text-sm text-muted-foreground">
        Página {page} de {pages}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          className={secondaryButton}
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          Anterior
        </button>
        <button
          type="button"
          className={secondaryButton}
          disabled={page >= pages}
          onClick={() => onChange(page + 1)}
        >
          Siguiente
        </button>
      </div>
    </nav>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <p className="rounded-2xl border border-dashed border-navy/20 bg-white p-6 text-sm text-muted-foreground">
      {text}
    </p>
  );
}

const inputClass =
  "min-h-10 w-full rounded-xl border border-navy/15 bg-white px-3 py-2 text-sm text-navy focus-visible:outline-2 focus-visible:outline-azure";
const primaryButton =
  "inline-flex min-h-10 items-center justify-center rounded-full bg-navy px-4 text-sm font-medium text-white transition hover:bg-azure focus-visible:outline-2 focus-visible:outline-azure disabled:opacity-60";
const secondaryButton =
  "inline-flex min-h-10 items-center justify-center rounded-full border border-navy/20 bg-white px-4 text-sm font-medium text-navy transition hover:border-azure hover:bg-sky/50 focus-visible:outline-2 focus-visible:outline-azure disabled:opacity-60";
const dangerButton =
  "inline-flex min-h-10 items-center justify-center rounded-full border border-red-300 px-4 text-sm font-medium text-red-800 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-azure disabled:opacity-60";

function statusLabel(status: string) {
  const labels: Record<string, string> = {
    confirmed: "Confirmada",
    cancelled: "Cancelada",
    received: "Recibida",
    reviewing: "En revisión",
    info_requested: "Información solicitada",
    accepted: "Aprobada",
    rejected: "Rechazada",
    completed: "Completada",
    withdrawn: "Retirada",
    pending: "Pendiente",
    submitted: "Entregada",
    verified: "Verificada",
    correction_required: "Requiere corrección",
    not_required: "No requerida",
  };
  return labels[status] ?? status;
}

function authorizationLabel(status: string | null) {
  return statusLabel(status ?? "pending");
}

function authorizationMethodLabel(method: string | null) {
  const labels: Record<string, string> = {
    digital: "Digital",
    email: "Correo electrónico",
    signed_document: "Documento firmado",
    institutional: "Institucional",
    other: "Otro",
  };
  return method ? (labels[method] ?? method) : "No indicado";
}

function participationLabel(type: string) {
  return type === "individual"
    ? "Participación individual"
    : type === "institution"
      ? "Institución expositora"
      : "Equipo";
}

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("es-BO", { dateStyle: "medium", timeStyle: "short" });
}

function formatDateOnly(value: string) {
  return new Date(value + "T12:00:00").toLocaleDateString("es-BO", { dateStyle: "medium" });
}
