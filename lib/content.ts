/**
 * The only module that knows where content comes from (Velite today).
 * Pages import from here, so moving to a CMS means rewriting this file only.
 */
import { research as allPapers, products as allProducts } from "#site/content";

export type Category = "Evaluación" | "Eficiencia" | "Modelos" | "Por definir";

export type TocItem = { title: string; id: string };

export type Paper = {
  title: string;
  slug: string;
  category: Category;
  date?: string; // "AAAA-MM"
  status: "publicado" | "proximamente";
  summary: string;
  authors: string[];
  pdf?: string;
  toc: TocItem[];
  body: string; // Compiled MDX, rendered by components/mdx/MdxContent.
};

export type Product = {
  title: string;
  summary: string;
  status: "publicado" | "proximamente";
  cta?: { label: string; href: string };
};

/** Only published papers have their own page. */
export function hasPage(paper: Paper): boolean {
  return paper.status === "publicado";
}

// Newest first by date; undated papers go last, in file-name order.
const papers: Paper[] = allPapers
  .filter((p) => !p.draft)
  .sort((a, b) => {
    if (a.date && b.date && a.date !== b.date) return b.date.localeCompare(a.date);
    if (a.date && !b.date) return -1;
    if (!a.date && b.date) return 1;
    return a.path.localeCompare(b.path);
  })
  .map((p) => ({
    title: p.title,
    slug: p.slug,
    category: p.category,
    date: p.date,
    status: p.status,
    summary: p.summary,
    authors: p.authors,
    pdf: p.pdf,
    // Only top-level sections (## in MDX); ids match the anchors set by the h2 component.
    toc: p.toc.map((entry) => ({ title: entry.title, id: decodeURIComponent(entry.url.slice(1)) })),
    body: p.body,
  }));

export function getPapers(category?: Category): Paper[] {
  return category ? papers.filter((p) => p.category === category) : papers;
}

export function getRecentPapers(count: number): Paper[] {
  return papers.slice(0, count);
}

export function getPaper(slug: string): Paper | undefined {
  return papers.find((p) => p.slug === slug && hasPage(p));
}

export function getPaperSlugs(): string[] {
  return papers.filter(hasPage).map((p) => p.slug);
}

export function getProducts(): Product[] {
  return [...allProducts]
    .sort((a, b) => a.path.localeCompare(b.path))
    .map(({ title, summary, status, cta }) => ({ title, summary, status, cta }));
}
