import type { Paper } from "./content";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** BibTeX @misc entry built from the paper's frontmatter. */
export function toBibtex(paper: Paper, url: string): string {
  const [year, month] = paper.date?.split("-") ?? [];
  const fields: [string, string | undefined][] = [
    ["title", `{${paper.title}}`],
    ["author", paper.authors.length ? `{${paper.authors.join(" and ")}}` : undefined],
    ["year", year ? `{${year}}` : undefined],
    ["month", month ? MONTHS[Number(month) - 1] : undefined],
    ["publisher", "{EigenCore}"],
    ["url", `{${url}}`],
  ];
  const key = `eigencore${year ?? ""}${paper.slug.replace(/[^a-z0-9]/g, "")}`;
  const body = fields
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `  ${name} = ${value}`)
    .join(",\n");
  return `@misc{${key},\n${body}\n}`;
}
