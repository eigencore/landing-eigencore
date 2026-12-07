import Link from "next/link";

type Variant = "primary" | "secondary" | "inverse";

type Props = {
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
} & (
  | { href: string; onClick?: never; disabled?: never }
  | { href?: never; onClick?: () => void; disabled?: boolean }
);

// The 1px border is an inset shadow (+1px padding, matching Figma sizes) so
// both variants measure the same.
const base =
  "inline-flex items-center justify-center rounded-full px-[25px] py-[13px] text-body font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed";
const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-bg shadow-[inset_0_0_0_1px_var(--color-ink)] hover:bg-accent hover:shadow-[inset_0_0_0_1px_var(--color-accent)]",
  secondary:
    "text-ink shadow-[inset_0_0_0_1px_var(--color-ink)] hover:bg-ink/5 disabled:hover:bg-transparent",
  // For dark surfaces (product cards).
  inverse:
    "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-surface)] hover:bg-accent-on-dark hover:shadow-[inset_0_0_0_1px_var(--color-accent-on-dark)]",
};

export function Button({ variant = "primary", children, className = "", ...rest }: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (rest.href !== undefined) {
    const external = /^(https?:|mailto:)/.test(rest.href);
    return external ? (
      <a href={rest.href} className={classes} target={rest.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <Link href={rest.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={rest.onClick}
      disabled={rest.disabled}
      aria-expanded={rest["aria-expanded"]}
      aria-controls={rest["aria-controls"]}
      className={classes}
    >
      {children}
    </button>
  );
}
