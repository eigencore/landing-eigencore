import Link from "next/link";
import { footerLinks } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-inverse text-surface">
      <div className="container-site flex flex-col gap-16 pt-24 pb-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="shrink-0 self-start">
            <Logo tone="inverse" height={48} />
          </Link>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {footerLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="text-body hover:underline underline-offset-4">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-accent-on-dark pt-6 text-meta">
          © 2026 EigenCore · Hecho en México
        </p>
      </div>
    </footer>
  );
}
