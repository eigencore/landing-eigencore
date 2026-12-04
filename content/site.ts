// Site-wide copy and links. Hero and Nosotros texts are added in stage 3.
export const site = {
  name: "EigenCore",
  email: "hello@eigencore.ai",
  instagram: "https://www.instagram.com/eigen.core/",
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
