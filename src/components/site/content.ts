/**
 * Provisional address: the team has not confirmed its real contact email yet.
 * When they do, replace it and set CONTACT_EMAIL_IS_PROVISIONAL to false to hide the notices.
 */
export const CONTACT_EMAIL = "contacto@cbanasaherc.org";
export const CONTACT_EMAIL_IS_PROVISIONAL = true;

export const mailto = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

/** The site's four pages, in menu order. */
export const NAV_ITEMS = [
  { to: "/", label: "Misión", title: "Inicio · Nuestra misión" },
  { to: "/educacion", label: "Centro educativo", title: "Centro educativo STEM" },
  { to: "/equipo", label: "Nuestro equipo", title: "Nuestro equipo" },
  { to: "/actividades", label: "Actividades", title: "Actividades y eventos" },
] as const;
