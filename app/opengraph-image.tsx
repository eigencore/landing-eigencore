import { site } from "@/content/site";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "EigenCore · Investigación y productos de IA para todos.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: site.name, title: site.description });
}
