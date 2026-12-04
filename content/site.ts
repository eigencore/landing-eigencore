// Site-wide copy and links.
export const site = {
  name: "EigenCore",
  url: "https://eigencore.ai",
  description: "Investigación y productos de IA para todos.",
  email: "hello@eigencore.ai",
  instagram: "https://www.instagram.com/eigen.core/",
};

export const hero = {
  title: "Investigación y productos de IA para todos.",
  lead: "Entrenamos nuestros propios modelos y publicamos lo que aprendemos.",
  primaryCta: { label: "Leer la investigación", href: "/investigacion" },
  secondaryCta: { label: "Chat · próximamente" },
};

export const productsIntro = "[Texto de Max]";

export const about = {
  title: "Nosotros",
  points: [
    { number: "01", text: "[Texto de Max]" },
    { number: "02", text: "[Texto de Max]" },
    { number: "03", text: "[Texto de Max]" },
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
