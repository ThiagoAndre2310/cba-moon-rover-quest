import { randomBytes } from "node:crypto";
import { z } from "zod";

import { ApiError, withTransaction } from "./api";
import { withDbClient } from "./db";
import type { AdminIdentity } from "./auth";

const activityTypes = ["scientist_day", "cinema_talk", "stem_fair", "other"] as const;

export const publicEventQuerySchema = z.object({
  activityType: z.enum(activityTypes).optional(),
});

export const registrationSchema = z
  .object({
    eventSlug: z.string().trim().min(1).max(160),
    activityType: z.enum(["scientist_day", "cinema_talk", "stem_fair"]),
    idempotencyKey: z.uuid(),
    privacyConsent: z.literal(true),
    registrationKind: z.enum(["individual", "group"]).optional(),
    contact: z
      .object({
        name: z.string().trim().min(1).max(160),
        email: z.email().max(254),
        phone: z.string().trim().max(80).optional(),
        relationship: z.string().trim().max(80).optional(),
        additionalInfo: z.string().trim().max(4000).optional(),
      })
      .strict(),
    participants: z
      .array(
        z
          .object({
            fullName: z.string().trim().min(1).max(160),
            schoolId: z.uuid().optional(),
            institutionName: z.string().trim().max(200).optional(),
            gradeOrCourse: z.string().trim().max(80).optional(),
            interestAreas: z.array(z.string().trim().min(1).max(80)).optional(),
            authorization: z
              .object({
                status: z.enum(["pending", "submitted"]),
                method: z
                  .enum(["digital", "email", "signed_document", "institutional", "other"])
                  .optional(),
                methodDetail: z.string().trim().max(300).optional(),
                guardianName: z.string().trim().max(160).optional(),
                guardianRelationship: z.string().trim().max(80).optional(),
                guardianEmail: z.email().max(254).optional(),
                guardianPhone: z.string().trim().max(80).optional(),
              })
              .superRefine((authorization, context) => {
                if (authorization.status === "submitted" && !authorization.method) {
                  context.addIssue({
                    code: "custom",
                    path: ["method"],
                    message: "Indica el método de autorización.",
                  });
                }
                if (authorization.method === "other" && !authorization.methodDetail?.trim()) {
                  context.addIssue({
                    code: "custom",
                    path: ["methodDetail"],
                    message: "Describe el otro método.",
                  });
                }
                if (authorization.status === "submitted" && !authorization.guardianName?.trim()) {
                  context.addIssue({
                    code: "custom",
                    path: ["guardianName"],
                    message: "Indica quién autorizó.",
                  });
                }
              })
              .strict()
              .optional(),
          })
          .strict(),
      )
      .min(1),
  })
  .superRefine((registration, context) => {
    if (registration.registrationKind === "group" && registration.participants.length < 2) {
      context.addIssue({
        code: "custom",
        path: ["participants"],
        message: "Una inscripción grupal necesita al menos dos participantes.",
      });
    }
    if (registration.registrationKind === "individual" && registration.participants.length > 1) {
      context.addIssue({
        code: "custom",
        path: ["participants"],
        message: "Para varios participantes, selecciona inscripción grupal.",
      });
    }
    if (
      registration.activityType === "scientist_day" &&
      registration.participants.some((participant) => !participant.authorization)
    ) {
      context.addIssue({
        code: "custom",
        path: ["participants"],
        message: "Indica el estado de autorización de cada participante.",
      });
    }
  })
  .strict();

export const schoolTalkRequestSchema = z
  .object({
    idempotencyKey: z.uuid(),
    privacyConsent: z.literal(true),
    schoolId: z.uuid().optional(),
    schoolName: z.string().trim().min(1).max(200),
    contactName: z.string().trim().min(1).max(160),
    contactRole: z.string().trim().max(120).optional(),
    contactEmail: z.email().max(254),
    contactPhone: z.string().trim().max(80).optional(),
    topic: z.string().trim().min(1).max(500),
    approximateParticipants: z.number().int().positive().optional(),
    courseLevel: z.string().trim().max(200).optional(),
    preferredDates: z.array(z.iso.date()).max(10).default([]),
    preferredPeriod: z.string().trim().max(300).optional(),
    message: z.string().trim().max(4000).optional(),
  })
  .superRefine((request, context) => {
    if (!request.preferredDates.length && !request.preferredPeriod?.trim()) {
      context.addIssue({
        code: "custom",
        path: ["preferredPeriod"],
        message: "Indica una fecha o un período preferido.",
      });
    }
  })
  .strict();

export const exhibitorProjectSchema = z
  .object({
    idempotencyKey: z.uuid(),
    privacyConsent: z.literal(true),
    eventSlug: z.string().trim().min(1).max(160),
    schoolId: z.uuid().optional(),
    projectTitle: z.string().trim().max(200).optional(),
    projectDescription: z.string().trim().max(8000).optional(),
    participationType: z.enum(["individual", "team", "institution"]),
    organizationName: z.string().trim().max(200).optional(),
    contactRole: z.string().trim().max(120).optional(),
    stemArea: z.string().trim().min(1).max(120),
    technicalNeeds: z.string().trim().max(2000).optional(),
    contactName: z.string().trim().min(1).max(160),
    contactEmail: z.email().max(254),
    contactPhone: z.string().trim().max(80).optional(),
    teamMembers: z
      .array(
        z
          .object({
            fullName: z.string().trim().min(1).max(160),
            gradeOrCourse: z.string().trim().max(80).optional(),
            schoolId: z.uuid().optional(),
          })
          .strict(),
      )
      .min(1),
  })
  .superRefine((project, context) => {
    if (project.participationType === "team" && !project.projectTitle?.trim()) {
      context.addIssue({
        code: "custom",
        path: ["projectTitle"],
        message: "Indica el nombre del proyecto del equipo.",
      });
    }
    if (project.participationType === "team" && !project.projectDescription?.trim()) {
      context.addIssue({
        code: "custom",
        path: ["projectDescription"],
        message: "Describe brevemente el proyecto.",
      });
    }
    if (project.participationType === "team" && project.teamMembers.length < 2) {
      context.addIssue({
        code: "custom",
        path: ["teamMembers"],
        message: "Registra al menos a dos integrantes del equipo.",
      });
    }
  })
  .strict();

export const registrationStatusSchema = z
  .object({
    status: z.enum(["confirmed", "cancelled"]),
  })
  .strict();

export const schoolTalkStatusSchema = z
  .object({
    status: z.enum([
      "reviewing",
      "info_requested",
      "accepted",
      "rejected",
      "completed",
      "cancelled",
    ]),
    reviewNote: z.string().trim().max(2000).optional(),
  })
  .superRefine((input, context) => {
    if (input.status === "info_requested" && !input.reviewNote?.trim()) {
      context.addIssue({
        code: "custom",
        path: ["reviewNote"],
        message: "Indica qué información falta.",
      });
    }
  })
  .strict();

export const exhibitorProjectStatusSchema = z
  .object({
    status: z.enum(["reviewing", "info_requested", "accepted", "rejected", "withdrawn"]),
    reviewNote: z.string().trim().max(2000).optional(),
  })
  .superRefine((input, context) => {
    if (input.status === "info_requested" && !input.reviewNote?.trim()) {
      context.addIssue({
        code: "custom",
        path: ["reviewNote"],
        message: "Indica qué información falta.",
      });
    }
  })
  .strict();

export const authorizationStatusSchema = z
  .object({ status: z.enum(["submitted", "verified", "correction_required"]) })
  .strict();

export const adminListQuerySchema = z.object({
  status: z.string().trim().optional(),
});

function newPublicReference(prefix: string): string {
  return `${prefix}-${randomBytes(9).toString("hex").toUpperCase()}`;
}

export async function listPublicEvents(activityType?: (typeof activityTypes)[number]) {
  return withDbClient(async (client) => {
    const result = await client.query(
      `SELECT slug, title, description, activity_type AS "activityType",
              starts_at AS "startsAt", ends_at AS "endsAt",
              registration_status AS "registrationStatus",
              registration_opens_at AS "registrationOpensAt",
              registration_closes_at AS "registrationClosesAt", location
       FROM events
       WHERE publication_status = 'published' AND dates_status = 'confirmed'
         AND starts_at IS NOT NULL
         AND ($1::text IS NULL OR activity_type = $1)
       ORDER BY starts_at ASC, title ASC`,
      [activityType ?? null],
    );
    return result.rows;
  });
}

export async function getPublicEvent(slug: string) {
  return withDbClient(async (client) => {
    const result = await client.query(
      `SELECT slug, title, description, activity_type AS "activityType",
              starts_at AS "startsAt", ends_at AS "endsAt",
              registration_status AS "registrationStatus",
              registration_opens_at AS "registrationOpensAt",
              registration_closes_at AS "registrationClosesAt", location
       FROM events
       WHERE slug = $1 AND publication_status = 'published'
         AND dates_status = 'confirmed' AND starts_at IS NOT NULL
       LIMIT 1`,
      [slug],
    );
    return result.rows[0] ?? null;
  });
}

export async function createRegistration(input: z.infer<typeof registrationSchema>) {
  return withTransaction(async (client) => {
    const eventResult = await client.query<{ id: string; activity_type: string }>(
      "SELECT id, activity_type FROM events WHERE slug = $1",
      [input.eventSlug],
    );
    const event = eventResult.rows[0];
    if (event && event.activity_type !== input.activityType) {
      throw new ApiError(
        400,
        "ACTIVITY_TYPE_MISMATCH",
        "El evento no corresponde a esta actividad.",
      );
    }
    if (!event)
      throw new ApiError(404, "EVENT_NOT_FOUND", "No se encontró la actividad solicitada.");

    const existing = await client.query<{ public_reference: string; status: string }>(
      "SELECT public_reference, status FROM registrations WHERE event_id = $1 AND idempotency_key = $2",
      [event.id, input.idempotencyKey],
    );
    if (existing.rows[0]) {
      return {
        publicReference: existing.rows[0].public_reference,
        status: existing.rows[0].status,
        repeated: true,
      };
    }

    const openEvent = await client.query(
      `SELECT id FROM events
       WHERE id = $1 AND publication_status = 'published' AND dates_status = 'confirmed'
         AND starts_at > now() AND registration_status = 'open'
         AND (registration_opens_at IS NULL OR registration_opens_at <= now())
         AND (registration_closes_at IS NULL OR registration_closes_at >= now())`,
      [event.id],
    );
    if (!openEvent.rowCount) {
      throw new ApiError(
        409,
        "REGISTRATION_CLOSED",
        "Las inscripciones para esta actividad no están abiertas.",
      );
    }

    const publicReference = newPublicReference("CBA");
    const created = await client.query<{ id: string }>(
      `INSERT INTO registrations (event_id, public_reference, idempotency_key, status, confirmed_at, registration_kind)
       VALUES ($1, $2, $3, 'confirmed', now(), $4)
       ON CONFLICT (event_id, idempotency_key) DO NOTHING
       RETURNING id`,
      [
        event.id,
        publicReference,
        input.idempotencyKey,
        input.registrationKind ?? (input.participants.length > 1 ? "group" : "individual"),
      ],
    );
    if (!created.rows[0]) {
      const duplicate = await client.query<{ public_reference: string; status: string }>(
        "SELECT public_reference, status FROM registrations WHERE event_id = $1 AND idempotency_key = $2",
        [event.id, input.idempotencyKey],
      );
      if (!duplicate.rows[0])
        throw new ApiError(409, "DUPLICATE_REQUEST", "La solicitud ya fue procesada.");
      return {
        publicReference: duplicate.rows[0].public_reference,
        status: duplicate.rows[0].status,
        repeated: true,
      };
    }

    await client.query(
      `INSERT INTO registration_contacts (registration_id, name, email, phone, relationship, additional_info, privacy_consent_at)
       VALUES ($1, $2, $3, $4, $5, $6, now())`,
      [
        created.rows[0].id,
        input.contact.name,
        input.contact.email.trim().toLowerCase(),
        input.contact.phone ?? null,
        input.contact.relationship ?? null,
        input.contact.additionalInfo ?? null,
      ],
    );

    for (const participant of input.participants) {
      const inserted = await client.query<{ id: string }>(
        `INSERT INTO participants (registration_id, school_id, institution_name, full_name, grade_or_course, interest_areas)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
        [
          created.rows[0].id,
          participant.schoolId ?? null,
          participant.institutionName ?? null,
          participant.fullName,
          participant.gradeOrCourse ?? null,
          participant.interestAreas ?? [],
        ],
      );
      if (participant.authorization) {
        await client.query(
          `INSERT INTO participant_authorizations
             (participant_id, status, method, method_detail, guardian_name, guardian_relationship,
              guardian_email, guardian_phone, received_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, CASE WHEN $2 = 'submitted' THEN now() ELSE NULL END)`,
          [
            inserted.rows[0].id,
            participant.authorization.status,
            participant.authorization.method,
            participant.authorization.methodDetail ?? null,
            participant.authorization.guardianName ?? null,
            participant.authorization.guardianRelationship ?? null,
            participant.authorization.guardianEmail?.trim().toLowerCase() ?? null,
            participant.authorization.guardianPhone ?? null,
          ],
        );
      }
    }

    return { publicReference, status: "confirmed", repeated: false };
  });
}

export async function createSchoolTalkRequest(input: z.infer<typeof schoolTalkRequestSchema>) {
  return withTransaction(async (client) => {
    const existing = await client.query<{ public_reference: string; status: string }>(
      "SELECT public_reference, status FROM school_talk_requests WHERE idempotency_key = $1",
      [input.idempotencyKey],
    );
    if (existing.rows[0]) {
      return {
        publicReference: existing.rows[0].public_reference,
        status: existing.rows[0].status,
        repeated: true,
      };
    }

    const publicReference = newPublicReference("SCH");
    const created = await client.query<{ id: string }>(
      `INSERT INTO school_talk_requests
         (school_id, school_name_snapshot, contact_name, contact_email, contact_phone,
          topic, approximate_participants, status, message, public_reference, idempotency_key,
          contact_role, course_level, preferred_period, privacy_consent_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'received', $8, $9, $10, $11, $12, $13, now())
       ON CONFLICT (idempotency_key) WHERE idempotency_key IS NOT NULL DO NOTHING
       RETURNING id`,
      [
        input.schoolId ?? null,
        input.schoolName,
        input.contactName,
        input.contactEmail.trim().toLowerCase(),
        input.contactPhone ?? null,
        input.topic,
        input.approximateParticipants ?? null,
        input.message ?? null,
        publicReference,
        input.idempotencyKey,
        input.contactRole ?? null,
        input.courseLevel ?? null,
        input.preferredPeriod ?? null,
      ],
    );
    if (!created.rows[0]) {
      const duplicate = await client.query<{ public_reference: string; status: string }>(
        "SELECT public_reference, status FROM school_talk_requests WHERE idempotency_key = $1",
        [input.idempotencyKey],
      );
      if (!duplicate.rows[0])
        throw new ApiError(409, "DUPLICATE_REQUEST", "La solicitud ya fue procesada.");
      return {
        publicReference: duplicate.rows[0].public_reference,
        status: duplicate.rows[0].status,
        repeated: true,
      };
    }

    for (const preferredDate of new Set(input.preferredDates)) {
      await client.query(
        "INSERT INTO school_talk_date_preferences (request_id, preferred_date) VALUES ($1, $2)",
        [created.rows[0].id, preferredDate],
      );
    }
    return { publicReference, status: "received", repeated: false };
  });
}

export async function createExhibitorProject(input: z.infer<typeof exhibitorProjectSchema>) {
  return withTransaction(async (client) => {
    const existing = await client.query<{ public_reference: string; status: string }>(
      "SELECT public_reference, status FROM exhibitor_projects WHERE idempotency_key = $1",
      [input.idempotencyKey],
    );
    if (existing.rows[0]) {
      return {
        publicReference: existing.rows[0].public_reference,
        status: existing.rows[0].status,
        repeated: true,
      };
    }

    const event = await client.query<{ id: string }>(
      `SELECT id FROM events
       WHERE slug = $1 AND activity_type = 'stem_fair' AND publication_status = 'published'
         AND dates_status = 'confirmed' AND starts_at > now() AND registration_status = 'open'
         AND (registration_opens_at IS NULL OR registration_opens_at <= now())
         AND (registration_closes_at IS NULL OR registration_closes_at >= now())`,
      [input.eventSlug],
    );
    if (!event.rows[0]) {
      throw new ApiError(
        409,
        "EXHIBITOR_CALL_CLOSED",
        "La convocatoria de proyectos para esta Feria STEM no está abierta.",
      );
    }

    const publicReference = newPublicReference("STEM");
    const created = await client.query<{ id: string }>(
      `INSERT INTO exhibitor_projects
         (event_id, school_id, project_title, project_description, contact_name, contact_email,
          contact_phone, status, public_reference, idempotency_key, participation_type,
          organization_name, contact_role, stem_area, technical_needs, privacy_consent_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'received', $8, $9, $10, $11, $12, $13, $14, now())
       ON CONFLICT (idempotency_key) WHERE idempotency_key IS NOT NULL DO NOTHING
       RETURNING id`,
      [
        event.rows[0].id,
        input.schoolId ?? null,
        input.projectTitle ?? null,
        input.projectDescription ?? null,
        input.contactName,
        input.contactEmail.trim().toLowerCase(),
        input.contactPhone ?? null,
        publicReference,
        input.idempotencyKey,
        input.participationType,
        input.organizationName ?? null,
        input.contactRole ?? null,
        input.stemArea,
        input.technicalNeeds ?? null,
      ],
    );
    if (!created.rows[0]) {
      const duplicate = await client.query<{ public_reference: string; status: string }>(
        "SELECT public_reference, status FROM exhibitor_projects WHERE idempotency_key = $1",
        [input.idempotencyKey],
      );
      if (!duplicate.rows[0])
        throw new ApiError(409, "DUPLICATE_REQUEST", "La solicitud ya fue procesada.");
      return {
        publicReference: duplicate.rows[0].public_reference,
        status: duplicate.rows[0].status,
        repeated: true,
      };
    }

    for (const member of input.teamMembers) {
      await client.query(
        `INSERT INTO exhibitor_team_members (project_id, full_name, grade_or_course, school_id)
         VALUES ($1, $2, $3, $4)`,
        [
          created.rows[0].id,
          member.fullName,
          member.gradeOrCourse ?? null,
          member.schoolId ?? null,
        ],
      );
    }
    return { publicReference, status: "received", repeated: false };
  });
}

export async function listAdminRegistrations(
  page: number,
  pageSize: number,
  offset: number,
  filters: { status?: string; activityType?: string; eventSlug?: string; search?: string } = {},
) {
  return withDbClient(async (client) => {
    const count = await client.query<{ total: string }>(
      `SELECT count(*)::text AS total
       FROM registrations r
       JOIN events e ON e.id = r.event_id
       LEFT JOIN registration_contacts c ON c.registration_id = r.id
       WHERE ($1::text IS NULL OR r.status = $1)
         AND ($2::text IS NULL OR e.activity_type = $2)
         AND ($3::text IS NULL OR e.slug = $3)
         AND ($4::text IS NULL OR c.name ILIKE '%' || $4 || '%'
           OR c.email ILIKE '%' || $4 || '%'
           OR EXISTS (
             SELECT 1 FROM participants participant
             LEFT JOIN schools school ON school.id = participant.school_id
             WHERE participant.registration_id = r.id
               AND (participant.full_name ILIKE '%' || $4 || '%'
                 OR participant.institution_name ILIKE '%' || $4 || '%'
                 OR school.name ILIKE '%' || $4 || '%')
           ))`,
      [
        filters.status ?? null,
        filters.activityType ?? null,
        filters.eventSlug ?? null,
        filters.search ?? null,
      ],
    );
    const rows = await client.query(
      `SELECT r.id, r.public_reference, r.status, r.registration_kind, r.confirmed_at, r.cancelled_at, r.created_at,
              e.slug AS event_slug, e.title AS event_title, e.activity_type,
              c.name AS contact_name, c.email AS contact_email, c.phone AS contact_phone,
              c.relationship AS contact_relationship, c.additional_info,
              COALESCE(p.participants, '[]'::jsonb) AS participants
       FROM registrations r
       JOIN events e ON e.id = r.event_id
       LEFT JOIN registration_contacts c ON c.registration_id = r.id
       LEFT JOIN LATERAL (
         SELECT jsonb_agg(jsonb_build_object(
           'id', participant.id, 'fullName', participant.full_name,
           'gradeOrCourse', participant.grade_or_course, 'schoolId', participant.school_id,
           'institutionName', participant.institution_name,
           'schoolName', school.name,
           'interestAreas', participant.interest_areas,
           'authorizationId', pa.id, 'authorizationStatus', pa.status,
           'authorizationMethod', pa.method,
           'authorizationMethodDetail', pa.method_detail,
           'guardianName', pa.guardian_name, 'guardianRelationship', pa.guardian_relationship,
           'guardianEmail', pa.guardian_email, 'guardianPhone', pa.guardian_phone
         ) ORDER BY participant.created_at) AS participants
         FROM participants participant
         LEFT JOIN participant_authorizations pa ON pa.participant_id = participant.id
         LEFT JOIN schools school ON school.id = participant.school_id
         WHERE participant.registration_id = r.id
       ) p ON true
       WHERE ($3::text IS NULL OR r.status = $3)
         AND ($4::text IS NULL OR e.activity_type = $4)
         AND ($5::text IS NULL OR e.slug = $5)
         AND ($6::text IS NULL OR c.name ILIKE '%' || $6 || '%'
           OR c.email ILIKE '%' || $6 || '%'
           OR EXISTS (
             SELECT 1 FROM participants participant
             LEFT JOIN schools school ON school.id = participant.school_id
             WHERE participant.registration_id = r.id
               AND (participant.full_name ILIKE '%' || $6 || '%'
                 OR participant.institution_name ILIKE '%' || $6 || '%'
                 OR school.name ILIKE '%' || $6 || '%')
           ))
       ORDER BY r.created_at DESC
       LIMIT $1 OFFSET $2`,
      [
        pageSize,
        offset,
        filters.status ?? null,
        filters.activityType ?? null,
        filters.eventSlug ?? null,
        filters.search ?? null,
      ],
    );
    return { items: rows.rows, page, pageSize, total: Number(count.rows[0]?.total ?? 0) };
  });
}

export async function listAdminSchoolTalkRequests(
  page: number,
  pageSize: number,
  offset: number,
  status?: string,
) {
  return withDbClient(async (client) => {
    const count = await client.query<{ total: string }>(
      "SELECT count(*)::text AS total FROM school_talk_requests WHERE ($1::text IS NULL OR status = $1)",
      [status ?? null],
    );
    const rows = await client.query(
      `SELECT request.id, request.public_reference, request.school_name_snapshot, request.contact_name,
              request.contact_email, request.contact_phone, request.contact_role, request.topic,
              request.approximate_participants, request.course_level, request.preferred_period,
              request.status, request.message, request.created_at, request.updated_at, request.admin_review_note,
              COALESCE(dates.preferred_dates, '[]'::jsonb) AS preferred_dates
       FROM school_talk_requests request
       LEFT JOIN LATERAL (
         SELECT jsonb_agg(preference.preferred_date ORDER BY preference.preferred_date) AS preferred_dates
         FROM school_talk_date_preferences preference WHERE preference.request_id = request.id
       ) dates ON true
       WHERE ($1::text IS NULL OR request.status = $1)
       ORDER BY request.created_at DESC LIMIT $2 OFFSET $3`,
      [status ?? null, pageSize, offset],
    );
    return { items: rows.rows, page, pageSize, total: Number(count.rows[0]?.total ?? 0) };
  });
}

export async function listAdminExhibitorProjects(
  page: number,
  pageSize: number,
  offset: number,
  status?: string,
) {
  return withDbClient(async (client) => {
    const count = await client.query<{ total: string }>(
      "SELECT count(*)::text AS total FROM exhibitor_projects WHERE ($1::text IS NULL OR status = $1)",
      [status ?? null],
    );
    const rows = await client.query(
      `SELECT project.id, project.public_reference, project.project_title, project.project_description,
              project.contact_name, project.contact_email, project.contact_phone, project.status,
              project.participation_type, project.organization_name, project.contact_role,
              project.stem_area, project.technical_needs, project.admin_review_note,
              project.created_at, event.slug AS event_slug, event.title AS event_title,
              COALESCE(members.team_members, '[]'::jsonb) AS team_members
       FROM exhibitor_projects project
       JOIN events event ON event.id = project.event_id
       LEFT JOIN LATERAL (
         SELECT jsonb_agg(jsonb_build_object(
           'id', member.id, 'fullName', member.full_name,
           'gradeOrCourse', member.grade_or_course, 'schoolId', member.school_id
         ) ORDER BY member.created_at) AS team_members
         FROM exhibitor_team_members member WHERE member.project_id = project.id
       ) members ON true
       WHERE ($1::text IS NULL OR project.status = $1)
       ORDER BY project.created_at DESC LIMIT $2 OFFSET $3`,
      [status ?? null, pageSize, offset],
    );
    return { items: rows.rows, page, pageSize, total: Number(count.rows[0]?.total ?? 0) };
  });
}

const schoolTalkTransitions: Record<string, string[]> = {
  received: ["reviewing", "info_requested", "rejected", "cancelled"],
  reviewing: ["info_requested", "accepted", "rejected", "cancelled"],
  info_requested: ["reviewing", "accepted", "rejected", "cancelled"],
  accepted: ["completed", "cancelled"],
  rejected: [],
  completed: [],
  cancelled: [],
};

const exhibitorTransitions: Record<string, string[]> = {
  received: ["reviewing", "info_requested", "rejected", "withdrawn"],
  reviewing: ["info_requested", "accepted", "rejected", "withdrawn"],
  info_requested: ["reviewing", "accepted", "rejected", "withdrawn"],
  accepted: ["withdrawn"],
  rejected: [],
  withdrawn: [],
};

async function updateManagedStatus(
  table: "school_talk_requests" | "exhibitor_projects",
  id: string,
  status: string,
  reviewNote: string | undefined,
  transitions: Record<string, string[]>,
  identity: AdminIdentity,
) {
  return withTransaction(async (client) => {
    const current = await client.query<{ status: string; admin_review_note: string | null }>(
      `SELECT status, admin_review_note FROM ${table} WHERE id = $1 FOR UPDATE`,
      [id],
    );
    const old = current.rows[0];
    const oldStatus = old?.status;
    if (!oldStatus) throw new ApiError(404, "RECORD_NOT_FOUND", "No se encontró el registro.");
    const nextNote = reviewNote?.trim() || null;
    const statusChanged = oldStatus !== status;
    const noteChanged = old.admin_review_note !== nextNote;
    if (!statusChanged && !noteChanged) return { id, status, unchanged: true };
    if (statusChanged && !transitions[oldStatus]?.includes(status)) {
      throw new ApiError(
        409,
        "INVALID_STATUS_TRANSITION",
        `No se puede cambiar el estado de ${oldStatus} a ${status}.`,
      );
    }

    const result = await client.query(
      `UPDATE ${table}
       SET status = $2, admin_review_note = $3,
           reviewed_by = $4, reviewed_at = now(), updated_at = now()
       WHERE id = $1 RETURNING id, status, admin_review_note`,
      [id, status, nextNote, identity.id],
    );
    await client.query(
      `INSERT INTO admin_logs (actor_user_id, action, entity_type, entity_id, metadata)
       VALUES ($1, $2, $3, $4,
               jsonb_build_object('from', $5::text, 'to', $6::text, 'note_updated', $7::boolean))`,
      [
        identity.id,
        statusChanged ? "status_changed" : "review_note_updated",
        table,
        id,
        oldStatus,
        status,
        noteChanged,
      ],
    );
    return { ...result.rows[0], unchanged: false };
  });
}

export async function updateRegistrationStatus(
  id: string,
  status: "confirmed" | "cancelled",
  identity: AdminIdentity,
) {
  return withTransaction(async (client) => {
    const current = await client.query<{ status: string }>(
      "SELECT status FROM registrations WHERE id = $1 FOR UPDATE",
      [id],
    );
    const oldStatus = current.rows[0]?.status;
    if (!oldStatus) throw new ApiError(404, "RECORD_NOT_FOUND", "No se encontró la inscripción.");
    if (oldStatus === status) return { id, status, unchanged: true };
    if (
      !["confirmed", "cancelled"].includes(oldStatus) ||
      !["confirmed", "cancelled"].includes(status)
    ) {
      throw new ApiError(
        409,
        "INVALID_STATUS_TRANSITION",
        "La inscripción no se puede actualizar desde su estado actual.",
      );
    }

    await client.query(
      `UPDATE registrations
       SET status = $2,
           confirmed_at = CASE WHEN $2 = 'confirmed' THEN now() ELSE confirmed_at END,
           cancelled_at = CASE WHEN $2 = 'cancelled' THEN now() ELSE NULL END,
           updated_at = now()
       WHERE id = $1`,
      [id, status],
    );
    await client.query(
      `INSERT INTO admin_logs (actor_user_id, action, entity_type, entity_id, metadata)
       VALUES ($1, 'registration_status_changed', 'registrations', $2,
               jsonb_build_object('from', $3::text, 'to', $4::text))`,
      [identity.id, id, oldStatus, status],
    );
    return { id, status, unchanged: false };
  });
}

export const updateSchoolTalkRequest = (
  id: string,
  status: string,
  reviewNote: string | undefined,
  identity: AdminIdentity,
) =>
  updateManagedStatus(
    "school_talk_requests",
    id,
    status,
    reviewNote,
    schoolTalkTransitions,
    identity,
  );

export const updateExhibitorProject = (
  id: string,
  status: string,
  reviewNote: string | undefined,
  identity: AdminIdentity,
) =>
  updateManagedStatus("exhibitor_projects", id, status, reviewNote, exhibitorTransitions, identity);

export async function updateParticipantAuthorization(
  id: string,
  status: "submitted" | "verified" | "correction_required",
  identity: AdminIdentity,
) {
  return withTransaction(async (client) => {
    const current = await client.query<{ status: string }>(
      "SELECT status FROM participant_authorizations WHERE id = $1 FOR UPDATE",
      [id],
    );
    const oldStatus = current.rows[0]?.status;
    if (!oldStatus)
      throw new ApiError(404, "RECORD_NOT_FOUND", "No se encontrÃ³ la autorizaciÃ³n.");
    const transitions: Record<string, string[]> = {
      pending: ["submitted"],
      submitted: ["verified", "correction_required"],
      correction_required: ["submitted"],
      verified: [],
      not_required: [],
    };
    if (oldStatus === status) return { id, status, unchanged: true };
    if (!transitions[oldStatus]?.includes(status)) {
      throw new ApiError(
        409,
        "INVALID_STATUS_TRANSITION",
        "La autorizaciÃ³n no puede pasar a ese estado.",
      );
    }

    await client.query(
      `UPDATE participant_authorizations
       SET status = $2::text,
           reviewed_by = CASE WHEN $2::text = 'submitted' THEN NULL::uuid ELSE $3::uuid END,
           reviewed_at = CASE WHEN $2::text = 'submitted' THEN NULL::timestamptz ELSE now() END,
           updated_at = now()
       WHERE id = $1::uuid`,
      [id, status, identity.id],
    );
    await client.query(
      `INSERT INTO admin_logs (actor_user_id, action, entity_type, entity_id, metadata)
       VALUES ($1, 'authorization_status_changed', 'participant_authorizations', $2,
               jsonb_build_object('from', $3::text, 'to', $4::text))`,
      [identity.id, id, oldStatus, status],
    );
    return { id, status, unchanged: false };
  });
}

export async function getAdminStats() {
  return withDbClient(async (client) => {
    const result = await client.query(
      `SELECT
         (SELECT count(*)::int FROM registrations) AS registrations_total,
         (SELECT count(*)::int FROM registrations r JOIN events e ON e.id = r.event_id WHERE e.activity_type = 'scientist_day') AS scientist_day_registrations,
         (SELECT count(*)::int FROM school_talk_requests) AS school_talk_requests,
         (SELECT count(*)::int FROM registrations r JOIN events e ON e.id = r.event_id WHERE e.activity_type = 'cinema_talk') AS cinema_talk_registrations,
         (SELECT count(*)::int FROM exhibitor_projects) AS stem_fair_requests,
         ((SELECT count(*)::int FROM school_talk_requests WHERE status IN ('received', 'reviewing', 'info_requested'))
           + (SELECT count(*)::int FROM exhibitor_projects WHERE status IN ('received', 'reviewing', 'info_requested'))) AS pending_requests,
         ((SELECT count(*)::int FROM school_talk_requests WHERE status = 'accepted')
           + (SELECT count(*)::int FROM exhibitor_projects WHERE status = 'accepted')) AS approved_requests,
         (SELECT count(*)::int FROM events WHERE publication_status = 'published' AND dates_status = 'confirmed'
           AND (starts_at >= now() OR ends_at >= now())) AS active_events,
         (SELECT COALESCE(jsonb_agg(jsonb_build_object('slug', slug, 'title', title, 'activityType', activity_type)
           ORDER BY starts_at DESC NULLS LAST, title), '[]'::jsonb) FROM events) AS events`,
    );
    return result.rows[0];
  });
}
