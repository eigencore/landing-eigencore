"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

type Props = { links: { label: string; href: string }[] };

export function NavLinks({ links }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className="rounded-full px-[17px] py-[9px] text-meta shadow-[inset_0_0_0_1px_var(--color-ink)] md:hidden"
      >
        {open ? "Cerrar" : "Menú"}
      </button>
      <ul
        id={menuId}
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full z-40 flex-col gap-1 border-b border-divider bg-bg px-5 pb-6 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0`}
      >
        {links.map(({ label, href }) => {
          // Only real routes can be active; anchors and mailto never are.
          const isRoute = href.startsWith("/") && !href.includes("#");
          const active = isRoute && (pathname === href || pathname.startsWith(`${href}/`));
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`inline-block py-2 text-lead transition-shadow hover:shadow-[inset_0_-2px_0_var(--color-divider)] md:py-1 md:text-body ${
                  active ? "shadow-[inset_0_-2px_0_var(--color-ink)]!" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
