import { createHmac, randomUUID } from "node:crypto";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { hashPassword } from "../../server/auth/password.mjs";
import { createLocalPool } from "../db/pool.mjs";

const origin = process.argv[2];
if (!origin)
  throw new Error("Uso: npm run api:verify -- http://127.0.0.1:5197/cba-moon-rover-quest");
const base = new URL(origin);
const url = (suffix) =>
  new URL(suffix.replace(/^\/+/, ""), base.href.endsWith("/") ? base : `${base.href}/`);
const testToken = randomUUID();
const adminEmail = `api-admin-${testToken}@local.invalid`;
const coordinatorEmail = `api-coordinator-${testToken}@local.invalid`;
const password = `${randomUUID()}aA9!`;
const pool = createLocalPool();
const cleanup = {
  userIds: [],
  eventIds: [],
  registrationIds: [],
  authorizationIds: [],
  schoolRequestIds: [],
  projectIds: [],
  privateFileIds: [],
};

function assert(condition, description) {
  if (!condition) throw new Error(`FAIL: ${description}`);
  console.log(`PASS: ${description}`);
}

async function call(path, { method = "GET", cookie, body, originHeader = base.origin } = {}) {
  const headers = {};
  if (cookie) headers.cookie = cookie;
  if (originHeader) headers.origin = originHeader;
  if (body !== undefined) headers["content-type"] = "application/json";
  return fetch(url(path), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function readData(response) {
  const payload = await response.json();
  if (!response.ok)
    throw new Error(`API returned ${response.status}: ${payload.error?.code ?? "unknown"}`);
  return payload.data;
}

async function makeTestEvents() {
  const events = [
    {
      slug: `local-api-registration-${testToken}`,
      type: "scientist_day",
      title: "PRUEBA API local — Científico por un Día",
    },
    {
      slug: `local-api-exhibitor-${testToken}`,
      type: "stem_fair",
      title: "PRUEBA API local — Feria STEM",
    },
    {
      slug: `local-api-cinema-${testToken}`,
      type: "cinema_talk",
      title: "PRUEBA API local — Charla en el cine",
    },
  ];
  for (const event of events) {
    const result = await pool.query(
      `INSERT INTO events
         (slug, title, activity_type, publication_status, registration_status, dates_status,
          starts_at, registration_opens_at, registration_closes_at, location)
       VALUES ($1, $2, $3, 'published', 'open', 'confirmed', now() + interval '1 day',
               now() - interval '1 hour', now() + interval '2 days', 'Local de prueba')
       RETURNING id`,
      [event.slug, event.title, event.type],
    );
    cleanup.eventIds.push(result.rows[0].id);
    event.id = result.rows[0].id;
  }
  const pastEvent = {
    slug: `local-api-past-registration-${testToken}`,
    type: "cinema_talk",
    title: "PRUEBA API local — Sesión finalizada",
  };
  const pastResult = await pool.query(
    `INSERT INTO events
       (slug, title, activity_type, publication_status, registration_status, dates_status,
        starts_at, location)
     VALUES ($1, $2, $3, 'published', 'open', 'confirmed', now() - interval '1 day', 'Local de prueba')
     RETURNING id`,
    [pastEvent.slug, pastEvent.title, pastEvent.type],
  );
  pastEvent.id = pastResult.rows[0].id;
  cleanup.eventIds.push(pastEvent.id);
  events.push(pastEvent);
  return events;
}

async function makeUser(email, displayName, role) {
  const inserted = await pool.query(
    "INSERT INTO users (email, password_hash, display_name) VALUES ($1, $2, $3) RETURNING id",
    [email, await hashPassword(password), displayName],
  );
  const userId = inserted.rows[0].id;
  cleanup.userIds.push(userId);
  await pool.query(
    `INSERT INTO user_roles (user_id, role_id)
     SELECT $1, id FROM roles WHERE key = $2`,
    [userId, role],
  );
}

try {
  const events = await makeTestEvents();
  await makeUser(adminEmail, "API test admin", "administrator");
  await makeUser(coordinatorEmail, "API test coordinator", "coordinator");

  const publicEventsResponse = await call("/api/events");
  const publicEvents = await readData(publicEventsResponse);
  const listedEvent = publicEvents.find((event) => event.slug === events[0].slug);
  assert(Boolean(listedEvent), "se consultan eventos publicados con fecha confirmada");
  const actualScientistDay = publicEvents.find(
    (event) => event.slug === "cientifico-por-un-dia-2027",
  );
  const actualStemFair = publicEvents.find((event) => event.slug === "feria-stem-2027");
  assert(
    actualScientistDay?.registrationStatus === "open" &&
      actualScientistDay.startsAt.startsWith("2027-02-13"),
    "la convocatoria real de Científico por un Día coincide con el 13 de febrero de 2027",
  );
  assert(
    actualStemFair?.registrationStatus === "open" &&
      actualStemFair.startsAt.startsWith("2027-02-18") &&
      actualStemFair.endsAt?.startsWith("2027-02-19"),
    "la convocatoria real de Feria STEM coincide con el 18 y 19 de febrero de 2027",
  );
  assert(
    publicEvents.some(
      (event) =>
        event.slug === "local-prueba-charla-cine" &&
        event.activityType === "cinema_talk" &&
        event.registrationStatus === "open",
    ) &&
      !publicEvents.some(
        (event) =>
          event.slug.startsWith("local-prueba-") && event.slug !== "local-prueba-charla-cine",
      ),
    "solo la convocatoria de cine ficticia se publica para la demostración local",
  );
  assert(
    !JSON.stringify(listedEvent).includes("contactEmail"),
    "la consulta pública no devuelve contactos personales",
  );

  const activityResponse = await call("/api/activities?type=stem_fair");
  const activities = await readData(activityResponse);
  assert(
    activities.some((activity) => activity.slug === events[1].slug),
    "se consultan actividades por tipo",
  );

  const eventDetail = await readData(await call(`/api/events/${events[0].slug}`));
  assert(
    eventDetail.slug === events[0].slug && !("contact" in eventDetail),
    "el detalle público no expone datos de inscripción",
  );

  const registrationKey = randomUUID();
  const registrationBody = {
    eventSlug: events[0].slug,
    activityType: "scientist_day",
    idempotencyKey: registrationKey,
    privacyConsent: true,
    registrationKind: "group",
    contact: {
      name: "Contacto de prueba",
      email: "contacto@local.invalid",
      relationship: "familia",
    },
    participants: [
      {
        fullName: "Participante local A",
        gradeOrCourse: "Secundaria",
        interestAreas: ["Robótica"],
        authorization: {
          status: "submitted",
          method: "institutional",
          guardianName: "Tutor de prueba",
          guardianEmail: "contacto@local.invalid",
        },
      },
      {
        fullName: "Participante local B",
        gradeOrCourse: "Primaria",
        authorization: { status: "pending" },
      },
    ],
  };
  const registrationResponse = await call("/api/registrations", {
    method: "POST",
    body: registrationBody,
  });
  const registration = await readData(registrationResponse);
  assert(
    registrationResponse.status === 201 && registration.status === "confirmed",
    "la inscripción se confirma al enviarse",
  );
  assert(
    !JSON.stringify(registration).includes("contacto@local.invalid"),
    "la confirmación pública no devuelve PII",
  );
  const repeatedRegistrationResponse = await call("/api/registrations", {
    method: "POST",
    body: registrationBody,
  });
  const repeatedRegistration = await readData(repeatedRegistrationResponse);
  assert(
    repeatedRegistrationResponse.status === 200 && repeatedRegistration.repeated,
    "la clave idempotente evita duplicar inscripciones",
  );
  const registrationId = (
    await pool.query("SELECT id FROM registrations WHERE public_reference = $1", [
      registration.publicReference,
    ])
  ).rows[0].id;
  cleanup.registrationIds.push(registrationId);

  const registrationFields = await pool.query(
    `SELECT registration_kind, privacy_consent_at FROM registrations r
     JOIN registration_contacts c ON c.registration_id = r.id WHERE r.id = $1`,
    [registrationId],
  );
  assert(
    registrationFields.rows[0]?.registration_kind === "group" &&
      registrationFields.rows[0]?.privacy_consent_at,
    "Científico por un Día guarda grupo y consentimiento en PostgreSQL",
  );
  const authorizationRows = await pool.query(
    `SELECT id, status FROM participant_authorizations
     WHERE participant_id IN (SELECT id FROM participants WHERE registration_id = $1)
     ORDER BY created_at`,
    [registrationId],
  );
  assert(
    authorizationRows.rows.length === 2 &&
      authorizationRows.rows[0].status === "submitted" &&
      authorizationRows.rows[1].status === "pending",
    "la autorización se guarda separada y no se marca verificada al inscribirse",
  );
  const authorizationId = authorizationRows.rows[0].id;
  cleanup.authorizationIds.push(authorizationId);

  const unsafeRegistration = await call("/api/registrations", {
    method: "POST",
    body: { ...registrationBody, idempotencyKey: randomUUID(), status: "cancelled" },
  });
  assert(unsafeRegistration.status === 400, "el cliente no puede enviar estados administrativos");
  const missingAuthorization = await call("/api/registrations", {
    method: "POST",
    body: {
      ...registrationBody,
      idempotencyKey: randomUUID(),
      registrationKind: "individual",
      participants: [{ fullName: "Participante sin autorización local" }],
    },
  });
  assert(
    missingAuthorization.status === 400,
    "Científico por un Día exige estado de autorización por participante",
  );

  const cinemaBody = {
    eventSlug: events[2].slug,
    activityType: "cinema_talk",
    registrationKind: "individual",
    idempotencyKey: randomUUID(),
    privacyConsent: true,
    contact: { name: "Responsable cine local", email: "cine@local.invalid" },
    participants: [{ fullName: "Asistente cine local", institutionName: "Colegio de prueba" }],
  };
  const cinemaResponse = await call("/api/registrations", { method: "POST", body: cinemaBody });
  const cinemaRegistration = await readData(cinemaResponse);
  assert(
    cinemaResponse.status === 201,
    "Charlas en el cine guarda una inscripción individual a la sesión seleccionada",
  );
  const invalidCinemaContact = await call("/api/registrations", {
    method: "POST",
    body: {
      ...cinemaBody,
      idempotencyKey: randomUUID(),
      contact: { name: "Asistente local", email: "correo-invalido" },
    },
  });
  assert(
    invalidCinemaContact.status === 400,
    "Charlas en el cine valida el correo antes de guardar",
  );
  const cinemaId = (
    await pool.query("SELECT id FROM registrations WHERE public_reference = $1", [
      cinemaRegistration.publicReference,
    ])
  ).rows[0].id;
  cleanup.registrationIds.push(cinemaId);

  const pastEventRegistration = await call("/api/registrations", {
    method: "POST",
    body: { ...cinemaBody, eventSlug: events[3].slug, idempotencyKey: randomUUID() },
  });
  assert(
    pastEventRegistration.status === 409,
    "el servidor rechaza inscripciones a sesiones pasadas aunque sigan marcadas abiertas",
  );

  const fairVisitorBody = {
    eventSlug: events[1].slug,
    activityType: "stem_fair",
    registrationKind: "group",
    idempotencyKey: randomUUID(),
    privacyConsent: true,
    contact: { name: "Contacto visitante STEM", email: "visitante@local.invalid" },
    participants: [{ fullName: "Visitante A" }, { fullName: "Visitante B" }],
  };
  const fairVisitorResponse = await call("/api/registrations", {
    method: "POST",
    body: fairVisitorBody,
  });
  const fairVisitor = await readData(fairVisitorResponse);
  assert(
    fairVisitorResponse.status === 201,
    "Feria STEM guarda visitantes grupales por la operación central de inscripciones",
  );
  const fairVisitorId = (
    await pool.query("SELECT id FROM registrations WHERE public_reference = $1", [
      fairVisitor.publicReference,
    ])
  ).rows[0].id;
  cleanup.registrationIds.push(fairVisitorId);

  const schoolRequestBody = {
    idempotencyKey: randomUUID(),
    privacyConsent: true,
    schoolName: "PRUEBA LOCAL — Colegio ficticio",
    contactName: "Responsable de prueba",
    contactRole: "Docente",
    contactEmail: "responsable@local.invalid",
    topic: "Robótica educativa",
    approximateParticipants: 28,
    courseLevel: "Secundaria",
    preferredPeriod: "Primera quincena de marzo",
    preferredDates: ["2027-03-10"],
  };
  const schoolRequestResponse = await call("/api/school-talk-requests", {
    method: "POST",
    body: schoolRequestBody,
  });
  const schoolRequest = await readData(schoolRequestResponse);
  assert(
    schoolRequestResponse.status === 201 && schoolRequest.status === "received",
    "la solicitud escolar queda recibida y separada de inscripciones",
  );
  assert(
    !JSON.stringify(schoolRequest).includes("responsable@local.invalid"),
    "la confirmación escolar no devuelve PII",
  );
  const repeatedSchoolRequest = await readData(
    await call("/api/school-talk-requests", { method: "POST", body: schoolRequestBody }),
  );
  assert(repeatedSchoolRequest.repeated, "la solicitud escolar también es idempotente");
  const schoolRequestId = (
    await pool.query("SELECT id FROM school_talk_requests WHERE public_reference = $1", [
      schoolRequest.publicReference,
    ])
  ).rows[0].id;
  cleanup.schoolRequestIds.push(schoolRequestId);
  const schoolFields = await pool.query(
    "SELECT contact_role, course_level, preferred_period, privacy_consent_at FROM school_talk_requests WHERE id = $1",
    [schoolRequestId],
  );
  assert(
    schoolFields.rows[0]?.contact_role === "Docente" && schoolFields.rows[0]?.privacy_consent_at,
    "la solicitud escolar guarda campos institucionales y consentimiento",
  );
  const forgedSchoolStatus = await call("/api/school-talk-requests", {
    method: "POST",
    body: {
      ...schoolRequestBody,
      idempotencyKey: randomUUID(),
      status: "accepted",
      reviewedBy: randomUUID(),
    },
  });
  assert(
    forgedSchoolStatus.status === 400,
    "una solicitud pública no puede asignar estados ni revisores administrativos",
  );
  const missingSchoolPreference = await call("/api/school-talk-requests", {
    method: "POST",
    body: {
      ...schoolRequestBody,
      idempotencyKey: randomUUID(),
      preferredPeriod: "",
      preferredDates: [],
    },
  });
  assert(
    missingSchoolPreference.status === 400,
    "la solicitud escolar exige una fecha o un período preferido",
  );

  const projectBody = {
    idempotencyKey: randomUUID(),
    privacyConsent: true,
    eventSlug: events[1].slug,
    participationType: "team",
    projectTitle: "PRUEBA LOCAL — Rover educativo",
    projectDescription: "Proyecto ficticio para verificar la API.",
    organizationName: "Colegio de prueba",
    stemArea: "Robótica",
    technicalNeeds: "Mesa y toma eléctrica",
    contactName: "Contacto STEM de prueba",
    contactEmail: "stem@local.invalid",
    teamMembers: [
      { fullName: "Integrante de prueba A", gradeOrCourse: "Secundaria" },
      { fullName: "Integrante de prueba B", gradeOrCourse: "Secundaria" },
    ],
  };
  const projectResponse = await call("/api/exhibitor-projects", {
    method: "POST",
    body: projectBody,
  });
  const project = await readData(projectResponse);
  assert(
    projectResponse.status === 201 && project.status === "received",
    "el proyecto STEM se guarda para revisión",
  );
  assert(
    !JSON.stringify(project).includes("stem@local.invalid"),
    "la confirmación STEM no devuelve PII",
  );
  const projectId = (
    await pool.query("SELECT id FROM exhibitor_projects WHERE public_reference = $1", [
      project.publicReference,
    ])
  ).rows[0].id;
  cleanup.projectIds.push(projectId);
  const projectFields = await pool.query(
    "SELECT participation_type, stem_area, technical_needs, privacy_consent_at FROM exhibitor_projects WHERE id = $1",
    [projectId],
  );
  assert(
    projectFields.rows[0]?.participation_type === "team" &&
      projectFields.rows[0]?.privacy_consent_at,
    "la propuesta STEM guarda modalidad, área y consentimiento",
  );
  const incompleteProject = await call("/api/exhibitor-projects", {
    method: "POST",
    body: {
      ...projectBody,
      idempotencyKey: randomUUID(),
      teamMembers: [{ fullName: "Único integrante local" }],
    },
  });
  assert(
    incompleteProject.status === 400,
    "Feria STEM valida la composición mínima del equipo expositor",
  );

  const anonymousAdminList = await call("/api/admin/registrations");
  assert(anonymousAdminList.status === 401, "las consultas administrativas rechazan visitantes");
  const anonymousStatusUpdate = await call(
    "/api/admin/registrations/00000000-0000-4000-8000-000000000000",
    {
      method: "PATCH",
      body: { status: "cancelled" },
    },
  );
  assert(
    anonymousStatusUpdate.status === 401,
    "las actualizaciones administrativas rechazan visitantes",
  );

  const loginResponse = await call("/api/auth/login", {
    method: "POST",
    body: { email: adminEmail, password },
  });
  const loginData = await readData(loginResponse);
  const cookie = loginResponse.headers.get("set-cookie").split(";", 1)[0];
  assert(
    Boolean(loginData.identity.permissions.includes("registrations.manage")),
    "el administrador recibe permisos desde el servidor",
  );

  const adminListResponse = await call("/api/admin/registrations?page=1&pageSize=10", { cookie });
  const adminList = await readData(adminListResponse);
  const privateRegistration = adminList.items.find(
    (item) => item.public_reference === registration.publicReference,
  );
  assert(
    privateRegistration?.contact_email === "contacto@local.invalid",
    "el panel autorizado consulta contacto y participantes privados",
  );
  assert(
    privateRegistration?.participants.some(
      (participant) => participant.authorizationStatus === "submitted",
    ),
    "el panel muestra la autorización recibida sin exponerla a visitantes",
  );
  const testPdf = Buffer.from("%PDF-1.4\nCBA private file test\n%%EOF\n");
  const fileForm = new FormData();
  fileForm.set("entityType", "authorization");
  fileForm.set("entityId", authorizationId);
  fileForm.set("file", new Blob([testPdf], { type: "application/pdf" }), "authorization-test.pdf");
  const fileUploadResponse = await fetch(url("/api/admin/files"), {
    method: "POST",
    headers: { cookie, origin: base.origin },
    body: fileForm,
  });
  const privateFile = await readData(fileUploadResponse);
  cleanup.privateFileIds.push(privateFile.id);
  assert(
    fileUploadResponse.status === 201 && privateFile.media_type === "application/pdf",
    "el personal autorizado carga un PDF privado asociado a una autorización",
  );
  const invalidFileForm = new FormData();
  invalidFileForm.set("entityType", "authorization");
  invalidFileForm.set("entityId", authorizationId);
  invalidFileForm.set("file", new Blob(["not a PDF"], { type: "application/pdf" }), "spoofed.pdf");
  const invalidFileResponse = await fetch(url("/api/admin/files"), {
    method: "POST",
    headers: { cookie, origin: base.origin },
    body: invalidFileForm,
  });
  assert(
    invalidFileResponse.status === 415,
    "el servidor rechaza archivos con tipo MIME falsificado",
  );
  const privateFileList = await readData(
    await call(`/api/admin/files?entityType=authorization&entityId=${authorizationId}`, { cookie }),
  );
  assert(
    privateFileList.some((file) => file.id === privateFile.id),
    "el personal autorizado consulta los adjuntos de la autorización",
  );
  const privateFileDownload = await call(`/api/admin/files/${privateFile.id}`, { cookie });
  assert(
    privateFileDownload.ok &&
      privateFileDownload.headers.get("content-type") === "application/octet-stream" &&
      privateFileDownload.headers.get("x-content-type-options") === "nosniff" &&
      Buffer.from(await privateFileDownload.arrayBuffer()).equals(testPdf),
    "el personal autorizado descarga el contenido privado íntegro",
  );
  const anonymousFileList = await call(
    `/api/admin/files?entityType=authorization&entityId=${authorizationId}`,
  );
  const anonymousFileDownload = await call(`/api/admin/files/${privateFile.id}`);
  assert(
    anonymousFileList.status === 401 && anonymousFileDownload.status === 401,
    "un visitante no puede listar ni descargar documentos privados",
  );
  const scientistSearch = await readData(
    await call(
      "/api/admin/registrations?activityType=scientist_day&search=Participante%20local%20A",
      { cookie },
    ),
  );
  assert(
    scientistSearch.items.some((item) => item.id === registrationId),
    "Científico por un Día filtra por actividad y busca participantes",
  );
  const contactSearch = await readData(
    await call("/api/admin/registrations?search=contacto%40local.invalid", { cookie }),
  );
  assert(
    contactSearch.items.some((item) => item.id === registrationId),
    "la búsqueda centralizada encuentra registros por correo de contacto",
  );
  const cinemaList = await readData(
    await call(
      `/api/admin/registrations?activityType=cinema_talk&eventSlug=${encodeURIComponent(events[2].slug)}`,
      { cookie },
    ),
  );
  assert(
    cinemaList.items.some(
      (item) => item.id === cinemaId && item.registration_kind === "individual",
    ),
    "Charlas en el cine filtra por sesión y distingue el tipo de registro",
  );
  const fairVisitorList = await readData(
    await call("/api/admin/registrations?activityType=stem_fair", { cookie }),
  );
  assert(
    fairVisitorList.items.some(
      (item) => item.id === fairVisitorId && item.registration_kind === "group",
    ),
    "la lista centralizada filtra visitantes de Feria STEM y conserva la modalidad grupal",
  );
  const schoolList = await readData(
    await call("/api/admin/school-talk-requests?page=1&pageSize=100", { cookie }),
  );
  assert(
    schoolList.items.some(
      (item) =>
        item.school_name_snapshot === schoolRequestBody.schoolName &&
        item.preferred_dates.length > 0,
    ),
    "Charlas en colegios consulta institución, solicitud y fechas",
  );
  const projectList = await readData(
    await call("/api/admin/exhibitor-projects?page=1&pageSize=100", { cookie }),
  );
  assert(
    projectList.items.some(
      (item) => item.project_title === projectBody.projectTitle && item.team_members.length === 2,
    ),
    "Feria STEM consulta propuesta, equipo y necesidades técnicas",
  );

  const authorizationReview = await call(`/api/admin/authorizations/${authorizationId}`, {
    method: "PATCH",
    cookie,
    body: { status: "verified" },
  });
  assert(
    (await readData(authorizationReview)).status === "verified",
    "el panel verifica la autorización mediante una acción administrativa",
  );

  const cancelResponse = await call(`/api/admin/registrations/${registrationId}`, {
    method: "PATCH",
    cookie,
    body: { status: "cancelled" },
  });
  assert(
    (await readData(cancelResponse)).status === "cancelled",
    "el panel cancela una inscripción sin borrarla",
  );
  const reactivateResponse = await call(`/api/admin/registrations/${registrationId}`, {
    method: "PATCH",
    cookie,
    body: { status: "confirmed" },
  });
  assert(
    (await readData(reactivateResponse)).status === "confirmed",
    "el panel permite reactivar una inscripción",
  );
  const registrationAudit = await pool.query(
    `SELECT id FROM admin_logs
     WHERE entity_type = 'registrations' AND entity_id = $1
       AND action = 'registration_status_changed' AND metadata->>'to' = 'confirmed'`,
    [registrationId],
  );
  assert(registrationAudit.rowCount > 0, "la reactivación de inscripción queda auditada");

  const schoolReview = await call(`/api/admin/school-talk-requests/${schoolRequestId}`, {
    method: "PATCH",
    cookie,
    body: { status: "reviewing" },
  });
  assert(
    (await readData(schoolReview)).status === "reviewing",
    "el panel actualiza el estado de solicitud escolar",
  );
  const schoolInfoRequested = await call(`/api/admin/school-talk-requests/${schoolRequestId}`, {
    method: "PATCH",
    cookie,
    body: { status: "info_requested", reviewNote: "Indicar horario disponible." },
  });
  assert(
    (await readData(schoolInfoRequested)).status === "info_requested",
    "el panel solicita información adicional a un colegio con nota interna",
  );
  const schoolAccepted = await call(`/api/admin/school-talk-requests/${schoolRequestId}`, {
    method: "PATCH",
    cookie,
    body: { status: "accepted" },
  });
  assert(
    (await readData(schoolAccepted)).status === "accepted",
    "el panel aprueba una solicitud escolar después de la revisión",
  );
  const schoolAudit = await pool.query(
    `SELECT id FROM admin_logs
     WHERE entity_type = 'school_talk_requests' AND entity_id = $1
       AND action = 'status_changed' AND metadata->>'to' = 'accepted'`,
    [schoolRequestId],
  );
  assert(schoolAudit.rowCount > 0, "la decisión escolar queda auditada");

  const projectReview = await call(`/api/admin/exhibitor-projects/${projectId}`, {
    method: "PATCH",
    cookie,
    body: { status: "reviewing" },
  });
  assert(
    (await readData(projectReview)).status === "reviewing",
    "el panel actualiza el estado de proyecto expositor",
  );
  const projectInfoRequested = await call(`/api/admin/exhibitor-projects/${projectId}`, {
    method: "PATCH",
    cookie,
    body: { status: "info_requested", reviewNote: "Añadir una descripción del montaje." },
  });
  assert(
    (await readData(projectInfoRequested)).status === "info_requested",
    "Feria STEM permite solicitar información adicional con nota interna",
  );
  const projectAccepted = await call(`/api/admin/exhibitor-projects/${projectId}`, {
    method: "PATCH",
    cookie,
    body: { status: "accepted" },
  });
  assert(
    (await readData(projectAccepted)).status === "accepted",
    "Feria STEM permite aprobar una propuesta",
  );

  const stats = await readData(await call("/api/admin/stats", { cookie }));
  assert(
    [
      stats.registrations_total,
      stats.scientist_day_registrations,
      stats.school_talk_requests,
      stats.cinema_talk_registrations,
      stats.stem_fair_requests,
      stats.pending_requests,
      stats.approved_requests,
      stats.active_events,
    ].every((value) => typeof value === "number") && Array.isArray(stats.events),
    "el resumen consulta los ocho conteos reales en PostgreSQL",
  );
  assert(
    !JSON.stringify(stats).includes("contacto@local.invalid"),
    "las estadísticas no exponen datos personales",
  );

  const coordinatorLogin = await call("/api/auth/login", {
    method: "POST",
    body: { email: coordinatorEmail, password },
  });
  const coordinatorData = await readData(coordinatorLogin);
  const coordinatorCookie = coordinatorLogin.headers.get("set-cookie").split(";", 1)[0];
  assert(
    coordinatorData.identity.roles.includes("coordinator"),
    "el coordinador recibe su rol desde PostgreSQL",
  );
  const coordinatorSections = await Promise.all([
    call("/api/admin/stats", { cookie: coordinatorCookie }),
    call("/api/admin/registrations", { cookie: coordinatorCookie }),
    call("/api/admin/school-talk-requests", { cookie: coordinatorCookie }),
    call("/api/admin/exhibitor-projects", { cookie: coordinatorCookie }),
  ]);
  assert(
    coordinatorSections.every((response) => response.ok),
    "el coordinador puede consultar resumen y las cuatro secciones según sus permisos",
  );

  const invalidTransition = await call(`/api/admin/school-talk-requests/${schoolRequestId}`, {
    method: "PATCH",
    cookie,
    body: { status: "received" },
  });
  assert(
    invalidTransition.status === 400,
    "el cliente solo puede enviar estados permitidos por el contrato",
  );

  const foreignRequest = await call("/api/school-talk-requests", {
    method: "POST",
    body: schoolRequestBody,
    originHeader: "https://invalid.example",
  });
  assert(foreignRequest.status === 403, "las mutaciones públicas exigen origen del sitio");
} finally {
  if (cleanup.userIds.length || cleanup.eventIds.length) {
    const emailDigests = [adminEmail, coordinatorEmail].map((email) =>
      createHmac("sha256", process.env["AUTH_RATE_LIMIT_SECRET"] ?? "")
        .update(email.toLowerCase())
        .digest("hex"),
    );
    await pool.query(
      "DELETE FROM admin_logs WHERE entity_id = ANY($1::uuid[]) OR actor_user_id = ANY($2::uuid[])",
      [
        [
          ...cleanup.registrationIds,
          ...cleanup.authorizationIds,
          ...cleanup.schoolRequestIds,
          ...cleanup.projectIds,
          ...cleanup.privateFileIds,
        ],
        cleanup.userIds,
      ],
    );
    if (cleanup.privateFileIds.length) {
      const stored = await pool.query(
        "SELECT storage_key FROM private_files WHERE id = ANY($1::uuid[])",
        [cleanup.privateFileIds],
      );
      const directory = process.env["PRIVATE_FILE_STORAGE_DIR"]
        ? path.resolve(process.env["PRIVATE_FILE_STORAGE_DIR"])
        : path.join(tmpdir(), "cba-nasa-herc-private-files");
      for (const row of stored.rows)
        await rm(path.join(directory, row.storage_key), { force: true });
      await pool.query("DELETE FROM private_files WHERE id = ANY($1::uuid[])", [
        cleanup.privateFileIds,
      ]);
    }
    await pool.query("DELETE FROM admin_sessions WHERE user_id = ANY($1::uuid[])", [
      cleanup.userIds,
    ]);
    if (cleanup.projectIds.length) {
      await pool.query("DELETE FROM exhibitor_team_members WHERE project_id = ANY($1::uuid[])", [
        cleanup.projectIds,
      ]);
      await pool.query("DELETE FROM exhibitor_projects WHERE id = ANY($1::uuid[])", [
        cleanup.projectIds,
      ]);
    }
    if (cleanup.schoolRequestIds.length) {
      await pool.query(
        "DELETE FROM school_talk_date_preferences WHERE request_id = ANY($1::uuid[])",
        [cleanup.schoolRequestIds],
      );
      await pool.query("DELETE FROM school_talk_requests WHERE id = ANY($1::uuid[])", [
        cleanup.schoolRequestIds,
      ]);
    }
    if (cleanup.registrationIds.length) {
      await pool.query(
        "DELETE FROM participant_authorizations WHERE participant_id IN (SELECT id FROM participants WHERE registration_id = ANY($1::uuid[]))",
        [cleanup.registrationIds],
      );
      await pool.query("DELETE FROM participants WHERE registration_id = ANY($1::uuid[])", [
        cleanup.registrationIds,
      ]);
      await pool.query(
        "DELETE FROM registration_contacts WHERE registration_id = ANY($1::uuid[])",
        [cleanup.registrationIds],
      );
      await pool.query("DELETE FROM registrations WHERE id = ANY($1::uuid[])", [
        cleanup.registrationIds,
      ]);
    }
    if (cleanup.eventIds.length)
      await pool.query("DELETE FROM events WHERE id = ANY($1::uuid[])", [cleanup.eventIds]);
    if (cleanup.userIds.length) {
      await pool.query("DELETE FROM user_roles WHERE user_id = ANY($1::uuid[])", [cleanup.userIds]);
      await pool.query("DELETE FROM users WHERE id = ANY($1::uuid[])", [cleanup.userIds]);
    }
    await pool.query("DELETE FROM auth_login_attempts WHERE email_digest = ANY($1::text[])", [
      emailDigests,
    ]);
    const localClientDigest = createHmac("sha256", process.env["AUTH_RATE_LIMIT_SECRET"] ?? "")
      .update("127.0.0.1")
      .digest("hex");
    await pool.query("DELETE FROM public_submission_rate_limits WHERE client_digest = $1", [
      localClientDigest,
    ]);
  }
  await pool.end();
}
