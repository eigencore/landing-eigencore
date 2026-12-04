type Props = React.ComponentPropsWithoutRef<"table">;

// Styles the plain <table> that MDX produces: auto-height cells, full-width
// 1px row separators, 12px radius. Scrolls horizontally on narrow screens
// (focusable so keyboard users can scroll it too).
export function Table(props: Props) {
  return (
    <div tabIndex={0} role="region" aria-label="Tabla" className="overflow-x-auto rounded-card border border-divider bg-surface">
      <table
        {...props}
        className="w-full min-w-[32rem] border-collapse text-left text-body [&_thead]:bg-bg [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium [&_td]:px-5 [&_td]:py-4 [&_tr]:border-b [&_tr]:border-divider [&_tbody_tr:last-child]:border-b-0 [&_th]:align-top [&_td]:align-top"
      />
    </div>
  );
}
