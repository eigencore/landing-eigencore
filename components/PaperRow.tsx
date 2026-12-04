import Link from "next/link";
import { Badge } from "./Badge";

type Props = {
  meta: string;
  title: string;
  summary: string;
  href?: string; // Omitted for "próximamente" papers: no link, badge instead of arrow.
};

// Columns 2 / 9 / 1 on desktop (meta, title + summary, arrow).
export function PaperRow({ meta, title, summary, href }: Props) {
  return (
    <article className="group relative grid-site gap-y-3 border-t border-divider py-8">
      <div className="flex flex-col items-start gap-3 md:col-span-2">
        <p className="text-meta text-accent">{meta}</p>
        {!href && <Badge />}
      </div>
      <div className="flex flex-col gap-3 md:col-span-5 xl:col-span-9">
        <h3 className="text-h3">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0 group-hover:underline underline-offset-4 decoration-1">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="text-body">{summary}</p>
      </div>
      {href && (
        <span aria-hidden className="hidden text-right font-display text-[2rem] leading-[1.05] transition-transform group-hover:translate-x-1 md:col-span-1 md:block">
          →
        </span>
      )}
    </article>
  );
}
