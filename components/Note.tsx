type Props = { label: string; children: React.ReactNode };

export function Note({ label, children }: Props) {
  return (
    <aside className="flex flex-col gap-2 rounded-card bg-surface p-[25px] shadow-[inset_0_0_0_1px_var(--color-divider)]">
      <p className="text-eyebrow text-accent">{label}</p>
      <div className="text-body [&_p]:text-body!">{children}</div>
    </aside>
  );
}
