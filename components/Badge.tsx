type Props = { tone?: "light" | "dark" };

// "Próximamente" badge for light (bg/surface) or dark (inverse) backgrounds.
export function Badge({ tone = "light" }: Props) {
  return (
    <span
      className={`inline-flex rounded-full px-[13px] py-[5px] text-eyebrow whitespace-nowrap ${
        tone === "light"
          ? "text-accent shadow-[inset_0_0_0_1px_var(--color-accent)]"
          : "text-accent-on-dark shadow-[inset_0_0_0_1px_var(--color-accent-on-dark)]"
      }`}
    >
      Próximamente
    </span>
  );
}
