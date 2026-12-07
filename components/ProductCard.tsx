import { Badge } from "./Badge";
import { Button } from "./Button";

type Props = {
  title: string;
  summary: string;
  comingSoon: boolean;
  cta?: { label: string; href: string };
};

export function ProductCard({ title, summary, comingSoon, cta }: Props) {
  return (
    <article className="flex flex-col items-start gap-4 rounded-card bg-inverse p-8 text-surface">
      {comingSoon && <Badge tone="dark" />}
      <h3 className="text-h3">{title}</h3>
      <p className="text-body">{summary}</p>
      {cta && (
        <Button variant="inverse" href={cta.href} className="mt-2">
          {cta.label}
        </Button>
      )}
    </article>
  );
}
