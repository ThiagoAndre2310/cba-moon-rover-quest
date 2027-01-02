/** Shared contact address used by the site's join actions and footer. */
export const CONTACT_EMAIL = "proyectocba2627@gmail.com";
export const CONTACT_EMAIL_IS_PROVISIONAL = false;

export const mailto = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

/** The site's four main pages, in menu order. */
export const NAV_ITEMS = [
  { to: "/", label: "Misión", title: "Inicio · Nuestra misión" },
  { to: "/educacion", label: "Centro educativo", title: "Centro educativo STEM" },
  { to: "/equipo", label: "Nuestro equipo", title: "Nuestro equipo" },
  { to: "/actividades", label: "Actividades", title: "Actividades y eventos" },
] as const;
