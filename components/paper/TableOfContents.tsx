"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/content";

type Props = { items: TocItem[] };

/** Sticky index of the article's h2; marks the section currently in view. */
export function TableOfContents({ items }: Props) {
  const [activeId, setActiveId] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    // Active = last heading above the top 30% line; at the very bottom of the
    // page, the last one (it may never reach that line).
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const line = window.innerHeight * 0.3;
      const passed = headings.filter((h) => h.getBoundingClientRect().top <= line);
      const current = atBottom ? headings.at(-1) : (passed.at(-1) ?? headings[0]);
      setActiveId(current?.id);
    };

    // Fires whenever a heading crosses the line, in either direction.
    const headingObserver = new IntersectionObserver(update, { rootMargin: "0px 0px -70% 0px" });
    headings.forEach((h) => headingObserver.observe(h));

    // Fires while the footer scrolls into view, to catch the bottom of the page.
    const footer = document.querySelector("footer");
    const footerObserver = new IntersectionObserver(update, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    if (footer) footerObserver.observe(footer);

    return () => {
      headingObserver.disconnect();
      footerObserver.disconnect();
    };
  }, [items]);

  const list = (
    <ul className="flex flex-col gap-2">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active ? "location" : undefined}
              className={`text-meta hover:underline underline-offset-4 ${active ? "text-accent" : "text-ink"}`}
            >
              {item.title}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Mobile: collapsible index above the article. */}
      <details
        // Close the index after jumping to a section.
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) e.currentTarget.open = false;
        }}
        className="rounded-card bg-surface p-[17px] shadow-[inset_0_0_0_1px_var(--color-divider)] md:hidden">
        <summary className="cursor-pointer text-eyebrow text-accent">Contenido</summary>
        <nav aria-label="Contenido" className="pt-3">
          {list}
        </nav>
      </details>

      {/* Tablet and desktop: sticky index. */}
      <nav aria-labelledby="toc-title" className="hidden flex-col gap-3 md:flex">
        <p id="toc-title" className="text-eyebrow text-accent">
          Contenido
        </p>
        {list}
      </nav>
    </>
  );
}
