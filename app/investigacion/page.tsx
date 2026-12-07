import type { Metadata } from "next";
import { Chip } from "@/components/Chip";
import { PaperRow } from "@/components/PaperRow";
import { type Category, getPapers, hasPage } from "@/lib/content";
import { formatMeta } from "@/lib/format";

export const metadata: Metadata = {
  title: "Investigación",
  description: "Publicamos lo que aprendemos.",
  alternates: { canonical: "/investigacion" },
  openGraph: { siteName: "EigenCore", locale: "es_MX", title: "Investigación · EigenCore", description: "Publicamos lo que aprendemos.", url: "/investigacion" },
};

// ?categoria=<key> → category. Unknown keys fall back to "Todo".
const FILTERS: { key?: string; label: string; category?: Category }[] = [
  { label: "Todo" },
  { key: "evaluacion", label: "Evaluación", category: "Evaluación" },
  { key: "eficiencia", label: "Eficiencia", category: "Eficiencia" },
  { key: "modelos", label: "Modelos", category: "Modelos" },
];

type Props = { searchParams: Promise<{ categoria?: string | string[] }> };

export default async function ResearchPage({ searchParams }: Props) {
  const { categoria } = await searchParams;
  const active = FILTERS.find((f) => f.key && f.key === categoria) ?? FILTERS[0];
  const papers = getPapers(active.category);

  return (
    <main id="contenido" className="container-site flex flex-col gap-12 py-16 md:py-24">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-6">
          <p className="text-eyebrow text-accent">Investigación</p>
          <h1 className="text-h1">Investigación</h1>
          <p className="text-lead">Publicamos lo que aprendemos.</p>
        </div>
        <nav aria-label="Filtrar por categoría">
          <ul className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <li key={f.label}>
                <Chip href={f.key ? `/investigacion?categoria=${f.key}` : "/investigacion"} active={f === active}>
                  {f.label}
                </Chip>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <h2 className="sr-only">Publicaciones{active.category ? ` de ${active.label}` : ""}</h2>
      {papers.length > 0 ? (
        <ul className="border-b border-divider">
          {papers.map((paper) => (
            <li key={paper.slug}>
              <PaperRow
                meta={formatMeta(paper)}
                title={paper.title}
                summary={paper.summary}
                href={hasPage(paper) ? `/investigacion/${paper.slug}` : undefined}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-y border-divider py-8 text-body">Aún no hay publicaciones en esta categoría.</p>
      )}
    </main>
  );
}
