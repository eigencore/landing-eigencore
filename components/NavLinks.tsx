"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { links: { label: string; href: string }[] };

export function NavLinks({ links }: Props) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-4 md:gap-8">
      {links.map(({ label, href }) => {
        // Only real routes can be active; anchors and mailto never are.
        const isRoute = href.startsWith("/") && !href.includes("#");
        const active = isRoute && (pathname === href || pathname.startsWith(`${href}/`));
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`block py-1 text-body transition-shadow hover:shadow-[inset_0_-2px_0_var(--color-divider)] ${
                active ? "shadow-[inset_0_-2px_0_var(--color-ink)]! " : ""
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
