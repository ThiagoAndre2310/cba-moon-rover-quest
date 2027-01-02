import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, LoaderCircle } from "lucide-react";

import { withBaseUrl } from "@/lib/base-url";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";

const TYPES = {
  "cientifico-por-un-dia": {
    title: "Científico por un Día",
    description: "Inscripción de participantes y autorización del tutor o responsable.",
    activityType: "scientist_day",
  },
  "charlas-colegio": {
    title: "Charlas en el colegio",
    description:
      "Solicitud institucional para coordinar una charla. El envío no confirma una visita.",
    activityType: null,
  },
  "charlas-cine": {
    title: "Charlas en el cine",
    description: "Inscripción individual o grupal a una sesión publicada con convocatoria abierta.",
    activityType: "cinema_talk",
  },
  "feria-stem": {
    title: "Feria STEM",
    description: "Regístrate como visitante o envía una propuesta para participar como expositor.",
    activityType: "stem_fair",
  },
} as const;

type RegistrationType = keyof typeof TYPES;
type PublicEvent = {
  slug: string;
  title: string;
  startsAt: string;
  endsAt: string | null;
  registrationStatus: string;
  registrationOpensAt: string | null;
  registrationClosesAt: string | null;
  location: string | null;
};
type ApiResponse<T> = { data?: T; error?: { message?: string } };

export const Route = createFileRoute("/inscripciones/$tipo")({
  beforeLoad: ({ params }) => {
    if (!(params.tipo in TYPES)) throw notFound();
  },
  head: ({ params }) => ({
    meta: [
      { title: `Inscripción · ${TYPES[params.tipo as RegistrationType]?.title ?? "CBA HERC"}` },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: RegistrationPage,
});

function RegistrationPage() {
  const { tipo } = Route.useParams();
  const type = tipo as RegistrationType;
  const config = TYPES[type];
  const isSchoolRequest = type === "charlas-colegio";
  const [events, setEvents] = useState<PublicEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(!isSchoolRequest);
  const [eventError, setEventError] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [participation, setParticipation] = useState(
    type === "feria-stem" ? "visitor" : "individual",
  );
  const [fairRegistrationKind, setFairRegistrationKind] = useState("individual");
  const [fairExhibitorType, setFairExhibitorType] = useState("team");
  const [authorization, setAuthorization] = useState("pending");
  const [authorizationMethod, setAuthorizationMethod] = useState("digital");
  const [preferredPeriod, setPreferredPeriod] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const idempotencyKey = useRef<string | null>(null);

  useEffect(() => {
    if (!config.activityType) return;
    const controller = new AbortController();
    void fetch(withBaseUrl(`/api/events?activityType=${config.activityType}`), {
      signal: controller.signal,
      credentials: "same-origin",
    })
      .then(async (response) => {
        const payload = (await response.json()) as ApiResponse<PublicEvent[]>;
        if (!response.ok)
          throw new Error(payload.error?.message ?? "No se pudieron consultar las convocatorias.");
        const now = Date.now();
        const open = (payload.data ?? []).filter(
          (event) =>
            event.registrationStatus === "open" &&
            Date.parse(event.startsAt) > now &&
            (!event.registrationOpensAt || Date.parse(event.registrationOpensAt) <= now) &&
            (!event.registrationClosesAt || Date.parse(event.registrationClosesAt) >= now),
        );
        setEvents(open);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted)
          setEventError(
            error instanceof Error ? error.message : "No se pudieron consultar las convocatorias.",
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingEvents(false);
      });
    return () => controller.abort();
  }, [config.activityType]);

  useEffect(() => {
    setParticipation(type === "feria-stem" ? "visitor" : "individual");
    setFairRegistrationKind("individual");
    setFairExhibitorType("team");
    setAuthorization("pending");
    setAuthorizationMethod("digital");
    setPreferredPeriod("");
    setPreferredDate("");
    setNotice(null);
    idempotencyKey.current = null;
  }, [type]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    idempotencyKey.current ??= crypto.randomUUID();
    setSending(true);

    try {
      const endpoint = isSchoolRequest
        ? "/api/school-talk-requests"
        : type === "feria-stem" && participation === "exhibitor"
          ? "/api/exhibitor-projects"
          : "/api/registrations";
      const payload = buildPayload(
        type,
        participation,
        authorization,
        authorizationMethod,
        values,
        events,
        idempotencyKey.current,
      );
      const response = await fetch(withBaseUrl(endpoint), {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ApiResponse<{
        publicReference?: string;
        status?: string;
      }>;
      if (!response.ok) throw new Error(result.error?.message ?? "No se pudo guardar el envío.");
      const reference = result.data?.publicReference;
      const pending = isSchoolRequest || (type === "feria-stem" && participation === "exhibitor");
      setNotice({
        kind: "success",
        text: `${pending ? "Solicitud recibida; queda pendiente de revisión" : "Inscripción guardada"}${reference ? ` · referencia ${reference}` : ""}.`,
      });
      form.reset();
      setParticipation(type === "feria-stem" ? "visitor" : "individual");
      setFairRegistrationKind("individual");
      setFairExhibitorType("team");
      setAuthorization("pending");
      setPreferredPeriod("");
      setPreferredDate("");
      idempotencyKey.current = null;
    } catch (error) {
      setNotice({
        kind: "error",
        text:
          error instanceof Error
            ? error.message
            : "No se pudo completar el envío. Tus datos siguen en el formulario.",
      });
    } finally {
      setSending(false);
    }
  }

  const requiresOpenEvent = !isSchoolRequest;
  const selectedEventAvailable = !requiresOpenEvent || events.length > 0;
  const canRenderForm = !requiresOpenEvent || (!loadingEvents && !eventError);

  return (
    <section className="min-h-screen bg-background px-5 pb-24 pt-32 text-foreground sm:px-8 sm:pt-40 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <Link
            to="/actividades"
            className="inline-flex items-center gap-2 text-sm font-medium text-navy/75 transition-colors hover:text-azure focus-visible:outline-2 focus-visible:outline-azure"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> Volver a actividades
          </Link>
          <SectionLabel index="REGISTRO" className="mt-9 text-azure">
            Formulario de participación
          </SectionLabel>
          <h1 className="mt-5 text-[clamp(2.3rem,6vw,4.5rem)] font-light leading-[0.98] tracking-[-0.045em] text-navy">
            {config.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {config.description}
          </p>
        </Reveal>

        {requiresOpenEvent && loadingEvents ? (
          <p
            className="fade-in mt-9 inline-flex items-center gap-2 rounded-2xl border border-navy/12 bg-white p-5 text-sm text-muted-foreground"
            role="status"
          >
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            Consultando convocatorias confirmadas…
          </p>
        ) : null}
        {requiresOpenEvent && !loadingEvents && eventError ? (
          <p
            className="mt-9 rounded-2xl border border-destructive/30 bg-white p-5 text-sm text-destructive"
            role="alert"
          >
            {eventError}
          </p>
        ) : null}
        {requiresOpenEvent && !loadingEvents && !eventError && events.length === 0 ? (
          <div className="mt-9 rounded-tl-2xl rounded-br-2xl border border-amber-300/60 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
            No hay una convocatoria confirmada y abierta para esta actividad. Vuelve a consultar más
            adelante; el formulario no guardará registros para eventos todavía no publicados.
          </div>
        ) : null}

        {canRenderForm ? (
          <Reveal delay={100}>
            <form
              onSubmit={handleSubmit}
              onChange={() => {
                if (notice?.kind === "error") idempotencyKey.current = null;
              }}
              className="mt-10 grid gap-6 rounded-tl-[2rem] rounded-br-[2rem] border border-navy/12 bg-white p-5 shadow-[0_18px_60px_-52px_var(--navy)] sm:p-8"
              noValidate
            >
              {type === "charlas-colegio" ? (
                <SchoolTalkFields
                  preferredPeriod={preferredPeriod}
                  setPreferredPeriod={setPreferredPeriod}
                  preferredDate={preferredDate}
                  setPreferredDate={setPreferredDate}
                />
              ) : type === "feria-stem" ? (
                <FairFields
                  participation={participation}
                  setParticipation={setParticipation}
                  registrationKind={fairRegistrationKind}
                  setRegistrationKind={setFairRegistrationKind}
                  exhibitorType={fairExhibitorType}
                  setExhibitorType={setFairExhibitorType}
                  events={events}
                />
              ) : (
                <RegistrationFields
                  type={type}
                  participation={participation}
                  setParticipation={setParticipation}
                  authorization={authorization}
                  setAuthorization={setAuthorization}
                  authorizationMethod={authorizationMethod}
                  setAuthorizationMethod={setAuthorizationMethod}
                  events={events}
                />
              )}

              <label className="flex items-start gap-3 border-t border-navy/10 pt-5 text-sm leading-relaxed text-navy/75">
                <input
                  name="privacyConsent"
                  type="checkbox"
                  required
                  className="mt-1 size-4 accent-navy"
                />
                <span>
                  Autorizo el uso de estos datos únicamente para gestionar esta inscripción o
                  solicitud. No se publicarán.
                </span>
              </label>

              {notice ? (
                <p
                  className={
                    notice.kind === "success"
                      ? "fade-in rounded-xl border border-emerald-700/20 bg-emerald-50 p-4 text-sm text-emerald-950"
                      : "fade-in rounded-xl border border-destructive/25 bg-red-50 p-4 text-sm text-destructive"
                  }
                  role={notice.kind === "error" ? "alert" : "status"}
                >
                  {notice.kind === "success" ? (
                    <CheckCircle2 aria-hidden="true" className="mr-2 inline size-4" />
                  ) : null}
                  {notice.text}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={sending || (requiresOpenEvent && !selectedEventAvailable)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-azure focus-visible:outline-2 focus-visible:outline-azure focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60"
              >
                {sending ? (
                  <>
                    <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Enviando…
                  </>
                ) : isSchoolRequest ? (
                  "Enviar solicitud"
                ) : type === "feria-stem" && participation === "exhibitor" ? (
                  "Enviar propuesta para revisión"
                ) : (
                  "Enviar inscripción"
                )}
              </button>
            </form>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

function RegistrationFields({
  type,
  participation,
  setParticipation,
  authorization,
  setAuthorization,
  authorizationMethod,
  setAuthorizationMethod,
  events,
}: {
  type: "cientifico-por-un-dia" | "charlas-cine";
  participation: string;
  setParticipation: (value: string) => void;
  authorization: string;
  setAuthorization: (value: string) => void;
  authorizationMethod: string;
  setAuthorizationMethod: (value: string) => void;
  events: PublicEvent[];
}) {
  const groupAllowed = type === "charlas-cine";
  return (
    <>
      <EventField events={events} />
      {groupAllowed ? (
        <label className="grid gap-2 text-sm font-medium text-navy">
          Tipo de inscripción
          <select
            name="registrationKind"
            value={participation}
            onChange={(event) => setParticipation(event.target.value)}
            className={inputClass}
          >
            <option value="individual">Individual</option>
            <option value="group">Grupal</option>
          </select>
        </label>
      ) : null}
      <ParticipantFields group={type === "cientifico-por-un-dia" || participation === "group"} />
      <ContactFields />
      {type === "cientifico-por-un-dia" ? (
        <fieldset className="grid gap-4 border-t border-navy/10 pt-5">
          <legend className="text-lg font-semibold text-navy">Autorización del responsable</legend>
          <label className="grid gap-2 text-sm font-medium text-navy">
            Estado actual
            <select
              name="authorizationStatus"
              value={authorization}
              onChange={(event) => setAuthorization(event.target.value)}
              className={inputClass}
            >
              <option value="pending">Aún pendiente de recepción</option>
              <option value="submitted">Autorización recibida</option>
            </select>
          </label>
          {authorization === "submitted" ? (
            <>
              <label className="grid gap-2 text-sm font-medium text-navy">
                Método de autorización
                <select
                  name="authorizationMethod"
                  value={authorizationMethod}
                  onChange={(event) => setAuthorizationMethod(event.target.value)}
                  className={inputClass}
                >
                  <option value="digital">Digital</option>
                  <option value="email">Correo electrónico</option>
                  <option value="signed_document">Documento firmado</option>
                  <option value="institutional">Autorización institucional</option>
                  <option value="other">Otro método</option>
                </select>
              </label>
              {authorizationMethod === "other" ? (
                <Field label="Describe el método" name="authorizationMethodDetail" required />
              ) : null}
              <p className="text-xs leading-relaxed text-muted-foreground">
                La fecha de recepción se asigna al guardar. El equipo revisará la autorización antes
                de marcarla como verificada.
              </p>
            </>
          ) : (
            <p className="text-xs leading-relaxed text-muted-foreground">
              La inscripción puede enviarse mientras se gestiona la autorización. Su estado seguirá
              pendiente.
            </p>
          )}
        </fieldset>
      ) : null}
    </>
  );
}

function SchoolTalkFields({
  preferredPeriod,
  setPreferredPeriod,
  preferredDate,
  setPreferredDate,
}: {
  preferredPeriod: string;
  setPreferredPeriod: (value: string) => void;
  preferredDate: string;
  setPreferredDate: (value: string) => void;
}) {
  return (
    <>
      <h2 className="text-lg font-semibold text-navy">Solicitud de la institución</h2>
      <Field label="Nombre del colegio" name="schoolName" required />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre de quien solicita" name="contactName" required />
        <Field label="Cargo o función" name="contactRole" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Correo de contacto" name="contactEmail" type="email" required />
        <Field label="Teléfono de contacto" name="contactPhone" type="tel" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Cantidad aproximada de estudiantes"
          name="approximateParticipants"
          type="number"
          min="1"
        />
        <Field label="Curso o nivel educativo" name="courseLevel" />
      </div>
      <Field label="Tema de interés" name="topic" required />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Fecha preferida"
          name="preferredDate"
          type="date"
          value={preferredDate}
          onChange={(event) => setPreferredDate(event.target.value)}
          required={!preferredPeriod}
        />
        <label className="grid gap-2 text-sm font-medium text-navy">
          O indica un período preferido
          <input
            name="preferredPeriod"
            value={preferredPeriod}
            onChange={(event) => setPreferredPeriod(event.target.value)}
            required={!preferredDate}
            placeholder="Por ejemplo: primera quincena de mayo"
            className={inputClass}
          />
        </label>
      </div>
      <TextArea
        label="Descripción de la solicitud e información adicional"
        name="message"
        rows={5}
      />
      <ContactPrivacyHint />
    </>
  );
}

function FairFields({
  participation,
  setParticipation,
  registrationKind,
  setRegistrationKind,
  exhibitorType,
  setExhibitorType,
  events,
}: {
  participation: string;
  setParticipation: (value: string) => void;
  registrationKind: string;
  setRegistrationKind: (value: string) => void;
  exhibitorType: string;
  setExhibitorType: (value: string) => void;
  events: PublicEvent[];
}) {
  return (
    <>
      <EventField events={events} />
      <label className="grid gap-2 text-sm font-medium text-navy">
        Modalidad
        <select
          name="fairParticipation"
          value={participation}
          onChange={(event) => setParticipation(event.target.value)}
          className={inputClass}
        >
          <option value="visitor">Visitante</option>
          <option value="exhibitor">Expositor/a o institución</option>
        </select>
      </label>
      {participation === "visitor" ? (
        <>
          <label className="grid gap-2 text-sm font-medium text-navy">
            Tipo de inscripción
            <select
              name="registrationKind"
              value={registrationKind}
              onChange={(event) => setRegistrationKind(event.target.value)}
              className={inputClass}
            >
              <option value="individual">Individual</option>
              <option value="group">Grupal</option>
            </select>
          </label>
          <ParticipantFields group={registrationKind === "group"} />
          <ContactFields />
        </>
      ) : (
        <>
          <label className="grid gap-2 text-sm font-medium text-navy">
            Forma de participación
            <select
              name="participationType"
              value={exhibitorType}
              onChange={(event) => setExhibitorType(event.target.value)}
              className={inputClass}
            >
              <option value="individual">Participante individual</option>
              <option value="team">Equipo o proyecto</option>
              <option value="institution">Institución u organización expositora</option>
            </select>
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nombre del representante" name="contactName" required />
            <Field label="Cargo o función" name="contactRole" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Correo de contacto" name="contactEmail" type="email" required />
            <Field label="Teléfono de contacto" name="contactPhone" type="tel" />
          </div>
          <Field label="Institución u organización (si corresponde)" name="organizationName" />
          <Field label="Nombre del proyecto (si corresponde)" name="projectTitle" />
          <Field label="Área STEM" name="stemArea" required />
          <TextArea
            label="Descripción breve del proyecto o interés en participar"
            name="projectDescription"
            rows={4}
          />
          <TextArea
            label="Integrantes del equipo (uno por línea, si corresponde)"
            name="teamMembers"
            rows={4}
            required={exhibitorType === "team"}
          />
          <TextArea
            label="Necesidades técnicas o materiales (opcional)"
            name="technicalNeeds"
            rows={3}
          />
        </>
      )}
    </>
  );
}

function EventField({ events }: { events: PublicEvent[] }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-navy">
      Evento o sesión
      <select
        name="eventSlug"
        required
        disabled={events.length === 0}
        className={inputClass}
        defaultValue=""
      >
        <option value="" disabled>
          {events.length ? "Selecciona una convocatoria abierta" : "No hay convocatorias abiertas"}
        </option>
        {events.map((event) => (
          <option key={event.slug} value={event.slug}>
            {event.title} ·{" "}
            {new Intl.DateTimeFormat("es", { dateStyle: "medium", timeStyle: "short" }).format(
              new Date(event.startsAt),
            )}
            {event.location ? ` · ${event.location}` : ""}
          </option>
        ))}
      </select>
    </label>
  );
}

function ParticipantFields({ group }: { group: boolean }) {
  return (
    <>
      <TextArea
        label={group ? "Nombres de participantes (uno por línea)" : "Nombre del participante"}
        name="participantNames"
        rows={group ? 5 : 2}
        required
        placeholder={group ? "Una persona por línea" : "Nombre y apellido"}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={group ? "Institución educativa (para el grupo)" : "Institución educativa"}
          name="institutionName"
        />
        <Field
          label={group ? "Curso o nivel (para el grupo)" : "Curso o nivel educativo"}
          name="gradeOrCourse"
        />
      </div>
    </>
  );
}

function ContactFields() {
  return (
    <fieldset className="grid gap-4 border-t border-navy/10 pt-5">
      <legend className="text-lg font-semibold text-navy">Contacto responsable</legend>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" name="contactName" required />
        <Field label="Relación con participantes" name="relationship" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Correo electrónico" name="contactEmail" type="email" required />
        <Field label="Teléfono (opcional)" name="contactPhone" type="tel" />
      </div>
      <TextArea label="Información adicional (opcional)" name="additionalInfo" rows={3} />
    </fieldset>
  );
}

function ContactPrivacyHint() {
  return (
    <p className="rounded-xl bg-mist p-4 text-sm leading-relaxed text-navy/75">
      Esta solicitud queda pendiente de revisión. Enviar el formulario no confirma fecha, visita ni
      charla.
    </p>
  );
}

const inputClass =
  "min-h-11 w-full rounded-xl border border-navy/18 bg-background px-3.5 py-2.5 text-sm text-navy outline-none transition focus:border-azure focus:ring-2 focus:ring-azure/20";

function Field({
  label,
  name,
  type = "text",
  required = false,
  min,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  min?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-navy">
      {label}
      {required ? <span className="sr-only"> (obligatorio)</span> : null}
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        value={value}
        onChange={onChange}
        className={inputClass}
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  rows = 4,
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-navy">
      {label}
      <textarea
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className={`${inputClass} min-h-24 resize-y`}
      />
    </label>
  );
}

function buildPayload(
  type: RegistrationType,
  participation: string,
  authorization: string,
  authorizationMethod: string,
  values: FormData,
  events: PublicEvent[],
  key: string,
) {
  const value = (name: string) => String(values.get(name) ?? "").trim();
  const activityType =
    type === "cientifico-por-un-dia"
      ? "scientist_day"
      : type === "charlas-cine"
        ? "cinema_talk"
        : "stem_fair";
  if (type === "charlas-colegio") {
    const preferredDate = value("preferredDate");
    return {
      idempotencyKey: key,
      privacyConsent: values.get("privacyConsent") === "on",
      schoolName: value("schoolName"),
      contactName: value("contactName"),
      contactRole: value("contactRole") || undefined,
      contactEmail: value("contactEmail"),
      contactPhone: value("contactPhone") || undefined,
      topic: value("topic"),
      approximateParticipants: value("approximateParticipants")
        ? Number(value("approximateParticipants"))
        : undefined,
      courseLevel: value("courseLevel") || undefined,
      preferredDates: preferredDate ? [preferredDate] : [],
      preferredPeriod: value("preferredPeriod") || undefined,
      message: value("message") || undefined,
    };
  }

  const event = events.find((candidate) => candidate.slug === value("eventSlug"));
  const participantNames = value("participantNames")
    .split(/\r?\n/)
    .map((name) => name.trim())
    .filter(Boolean);
  if (type === "feria-stem" && participation === "exhibitor") {
    const members = value("teamMembers")
      .split(/\r?\n/)
      .map((name) => name.trim())
      .filter(Boolean);
    const formType = value("participationType") || "team";
    const contactName = value("contactName");
    return {
      idempotencyKey: key,
      privacyConsent: values.get("privacyConsent") === "on",
      activityType,
      eventSlug: event?.slug ?? "",
      participationType: formType,
      projectTitle: value("projectTitle") || undefined,
      projectDescription: value("projectDescription") || undefined,
      organizationName: value("organizationName") || undefined,
      contactName,
      contactRole: value("contactRole") || undefined,
      contactEmail: value("contactEmail"),
      contactPhone: value("contactPhone") || undefined,
      stemArea: value("stemArea"),
      technicalNeeds: value("technicalNeeds") || undefined,
      teamMembers: (members.length
        ? members
        : formType === "individual" || formType === "institution"
          ? [contactName]
          : []
      ).map((fullName) => ({ fullName })),
    };
  }

  const group =
    type === "cientifico-por-un-dia"
      ? participantNames.length > 1
      : type === "charlas-cine"
        ? participation === "group"
        : type === "feria-stem" && value("registrationKind") === "group";
  const names =
    type === "charlas-cine" || (type === "cientifico-por-un-dia" && group)
      ? participantNames
      : participantNames.slice(0, 1);
  const contactName = value("contactName");
  const authorizationData =
    type === "cientifico-por-un-dia"
      ? {
          status: authorization,
          ...(authorization === "submitted"
            ? {
                method: authorizationMethod,
                methodDetail:
                  authorizationMethod === "other" ? value("authorizationMethodDetail") : undefined,
                guardianName: contactName,
                guardianRelationship: value("relationship") || undefined,
                guardianEmail: value("contactEmail"),
                guardianPhone: value("contactPhone") || undefined,
              }
            : {}),
        }
      : undefined;
  return {
    eventSlug: event?.slug ?? "",
    idempotencyKey: key,
    privacyConsent: values.get("privacyConsent") === "on",
    activityType,
    registrationKind: group ? "group" : "individual",
    contact: {
      name: contactName,
      email: value("contactEmail"),
      phone: value("contactPhone") || undefined,
      relationship: value("relationship") || undefined,
      additionalInfo: value("additionalInfo") || undefined,
    },
    participants: names.map((fullName) => ({
      fullName,
      institutionName: value("institutionName") || undefined,
      gradeOrCourse: value("gradeOrCourse") || undefined,
      ...(authorizationData ? { authorization: authorizationData } : {}),
    })),
  };
}
