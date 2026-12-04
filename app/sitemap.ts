import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPapers, hasPage } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const papers = getPapers()
    .filter(hasPage)
    .map((paper) => ({
      url: `${site.url}/investigacion/${paper.slug}`,
      lastModified: paper.date ? new Date(`${paper.date}-01`) : undefined,
    }));
  return [{ url: site.url }, { url: `${site.url}/investigacion` }, ...papers];
}
