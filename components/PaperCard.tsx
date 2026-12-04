import Link from "next/link";

type Props = {
  meta: string;
  title: string;
  summary: string;
  href?: string; // Omitted for "próximamente" papers, which have no page.
};

export function PaperCard({ meta, title, summary, href }: Props) {
  return (
    <article className="relative flex h-full flex-col gap-4 rounded-card bg-surface p-8 transition-shadow has-[a:hover]:shadow-[inset_0_0_0_1px_var(--color-ink)]">
      <p className="text-meta text-accent">{meta}</p>
      <h3 className="text-h3">
        {href ? (
          // Stretched link: the whole card is clickable, one link in the a11y tree.
          <Link href={href} className="after:absolute after:inset-0 after:rounded-card">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="text-body">{summary}</p>
    </article>
  );
}
