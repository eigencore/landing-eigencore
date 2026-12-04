import Link from "next/link";
import { navLinks } from "@/content/site";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function Nav() {
  return (
    <header className="relative border-b border-divider">
      <nav
        aria-label="Principal"
        className="container-site flex items-center justify-between gap-6 py-6"
      >
        <Link href="/" className="shrink-0">
          <Logo height={32} priority />
        </Link>
        <NavLinks links={navLinks} />
      </nav>
    </header>
  );
}
