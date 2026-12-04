import Link from "next/link";

type Props = { href: string; active: boolean; children: React.ReactNode };

// Filter chip. Inset 1px border keeps active and inactive the same size.
export function Chip({ href, active, children }: Props) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={`inline-flex rounded-full px-[17px] py-[9px] text-meta whitespace-nowrap transition-colors ${
        active
          ? "bg-ink text-bg shadow-[inset_0_0_0_1px_var(--color-ink)]"
          : "text-ink shadow-[inset_0_0_0_1px_var(--color-divider)] hover:shadow-[inset_0_0_0_1px_var(--color-ink)]"
      }`}
    >
      {children}
    </Link>
  );
}
