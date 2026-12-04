import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  id?: string;
  link?: { href: string; label: string };
};

export function SectionHeader({ eyebrow, title, id, link }: Props) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="flex flex-col gap-6">
        {eyebrow && <p className="text-eyebrow text-accent">{eyebrow}</p>}
        <h2 id={id} className="text-h2">
          {title}
        </h2>
      </div>
      {link && (
        <Link href={link.href} className="text-body font-medium hover:underline underline-offset-4">
          {link.label}
        </Link>
      )}
    </div>
  );
}
