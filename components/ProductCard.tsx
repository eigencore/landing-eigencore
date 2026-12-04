import { Badge } from "./Badge";

type Props = { title: string; summary: string; comingSoon: boolean };

export function ProductCard({ title, summary, comingSoon }: Props) {
  return (
    <article className="flex flex-col items-start gap-4 rounded-card bg-inverse p-8 text-surface">
      {comingSoon && <Badge tone="dark" />}
      <h3 className="text-h3">{title}</h3>
      <p className="text-body">{summary}</p>
    </article>
  );
}
