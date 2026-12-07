// Site-wide copy and links.
export const site = {
  name: "EigenCore",
  url: "https://www.eigencore.ai",
  description: "Investigación y productos de IA para todos.",
  email: "hello@eigencore.ai",
  instagram: "https://www.instagram.com/eigen.core/",
};

export const hero = {
  title: "Investigación y productos de IA para todos.",
  lead: "Un laboratorio de IA que construye para todos, para que la tecnología sea de quien la usa y no de quien la controla.",
  primaryCta: { label: "Ver nuestro trabajo", href: "/investigacion" },
  secondaryCta: { label: "Chat · próximamente" },
};

export const productsIntro =
  "Los modelos que entrenamos y los que servimos, listos para usar: por API si construyes, por chat si no. Y agentes que ya trabajan dentro de tu empresa.";

export const about = {
  title: "Nosotros",
  points: [
    { number: "01", text: "Construimos en abierto. Nuestros modelos son para que cualquiera los use, los revise y los mejore." },
    { number: "02", text: "Pensamos desde el contexto LATAM. Entrenamos y servimos modelos pensados para tus problemas reales." },
    { number: "03", text: "Llegamos a producción. Nuestro trabajo ya opera en empresas reales, no solo en un laboratorio." },
  ],
};

export const navLinks = [
  { label: "Investigación", href: "/investigacion" },
  { label: "Productos", href: "/#productos" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Contacto", href: `mailto:${site.email}` },
];

export const footerLinks = [
  { label: "Investigación", href: "/investigacion" },
  { label: "Productos", href: "/#productos" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Instagram", href: site.instagram },
  { label: "Contacto", href: `mailto:${site.email}` },
];
