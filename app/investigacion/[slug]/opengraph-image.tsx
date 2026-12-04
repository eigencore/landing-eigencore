import { getPaper, getPaperSlugs } from "@/lib/content";
import { formatMeta } from "@/lib/format";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Paper de EigenCore";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getPaperSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const paper = getPaper((await params).slug);
  if (!paper) throw new Error(`Unknown paper for OG image: ${(await params).slug}`);
  return renderOgImage({ eyebrow: formatMeta(paper), title: paper.title });
}
