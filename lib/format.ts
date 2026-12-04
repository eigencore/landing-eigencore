const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

/** "2026-12" → "Diciembre 2026". */
export function formatMonth(date: string): string {
  const [year, month] = date.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** Single meta format for cards and rows: "EVALUACIÓN · Diciembre 2026" or "EVALUACIÓN · Próximamente". */
export function formatMeta({ category, date }: { category: string; date?: string }): string {
  return `${category.toUpperCase()} · ${date ? formatMonth(date) : "Próximamente"}`;
}
