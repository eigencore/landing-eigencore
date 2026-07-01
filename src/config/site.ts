/**
 * Configuración central del sitio.
 * Nombre, contacto, navegación, redes y CTAs viven aquí — un solo lugar.
 */
export const site = {
  name: "EigenCore",
  domain: "eigencore.ai",
  tagline: "Real AI, all the way to production",
  email: "hello@eigencore.ai",
  // TODO: reemplazar con el link real de agenda (Calendly / Cal.com).
  calendly: "https://calendly.com/eigencore/intro",

  socials: {
    // URL pública de la company page (la del dashboard/admin no sirve para visitantes).
    linkedin: "https://www.linkedin.com/company/105054878/",
    // TODO: pegar el link real de Instagram cuando lo quieran mostrar.
    instagram: "",
  },

  nav: [
    { label: "Services", href: "#technology" },
    { label: "Work", href: "#use-cases" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#cta" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
