import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/mdx/MdxContent";
import { PaperActions } from "@/components/paper/PaperActions";
import { TableOfContents } from "@/components/paper/TableOfContents";
import { site } from "@/content/site";
import { toBibtex } from "@/lib/bibtex";
import { getPaper, getPaperSlugs } from "@/lib/content";
import { formatMeta, formatMonth } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

// Only published papers have pages; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPaperSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const paper = getPaper((await params).slug);
  if (!paper) return {};
  return { title: paper.title, description: paper.summary };
}

export default async function PaperPage({ params }: Props) {
  const paper = getPaper((await params).slug);
  if (!paper) notFound();

  const url = `${site.url}/investigacion/${paper.slug}`;

  return (
    <main id="contenido" className="container-site flex flex-col gap-12 py-24">
      <header className="grid-site">
        <div className="flex flex-col gap-6 md:col-span-8 xl:col-span-9">
          <Link href="/investigacion" className="self-start pb-6 text-body font-medium hover:underline underline-offset-4">
            ← Investigación
          </Link>
          <p className="text-meta text-accent">{formatMeta(paper)}</p>
          <h1 className="text-h1">{paper.title}</h1>
        </div>
      </header>

      <div className="grid-site items-start gap-y-12 border-t border-divider pt-12">
        <aside className="sticky top-8 md:col-span-2 xl:col-span-3">
          <TableOfContents items={paper.toc} />
        </aside>
        <article className="md:col-span-4 xl:col-span-7">
          <MdxContent code={paper.body} toc={paper.toc} />
        </article>
        <aside aria-label="Detalles del paper" className="flex flex-col gap-6 md:col-span-2">
          {paper.date && (
            <dl className="flex flex-col gap-1">
              <dt className="text-eyebrow text-accent">Fecha</dt>
              <dd className="text-meta">{formatMonth(paper.date)}</dd>
            </dl>
          )}
          {paper.authors.length > 0 && (
            <dl className="flex flex-col gap-1">
              <dt className="text-eyebrow text-accent">Autores</dt>
              <dd className="text-meta">{paper.authors.join(", ")}</dd>
            </dl>
          )}
          <PaperActions title={paper.title} pdf={paper.pdf} bibtex={toBibtex(paper, url)} />
        </aside>
      </div>
    </main>
  );
}
