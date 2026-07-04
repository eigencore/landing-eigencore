/**
 * Configuración central del sitio.
 * Nombre, contacto, navegación, redes y CTAs viven aquí — un solo lugar.
 */
export const site = {
  name: "EigenCore",
  domain: "eigencore.ai",
  email: "hello@eigencore.ai",
  // TODO: reemplazar con el link real de agenda (Calendly / Cal.com).
  calendly: "https://calendly.com/max-eigencore/30min",

  socials: {
    // URL pública de la company page (la del dashboard/admin no sirve para visitantes).
    linkedin: "https://www.linkedin.com/company/105054878/",
    instagram: "https://www.instagram.com/eigen.core/",
    github: "https://github.com/eigencore",
  },

  // Los labels viven en los diccionarios de traducción (src/i18n) por `id`;
  // los href no cambian entre idiomas.
  nav: [
    { id: "services", href: "#technology" },
    { id: "work", href: "#use-cases" },
    { id: "team", href: "#team" },
    { id: "contact", href: "#cta" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
