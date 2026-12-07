import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { PaperCard } from "@/components/PaperCard";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { about, hero, productsIntro } from "@/content/site";
import { getProducts, getRecentPapers, hasPage } from "@/lib/content";
import { formatMeta } from "@/lib/format";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const papers = getRecentPapers(3);
  const products = getProducts();

  return (
    <main id="contenido">
      <section aria-labelledby="hero-title" className="container-site py-16 md:py-24 xl:py-32">
        <div className="grid-site items-center gap-y-12">
          <div className="flex flex-col gap-6 md:col-span-5 xl:col-span-7">
            <h1 id="hero-title" className="text-display">
              {hero.title}
            </h1>
            <p className="text-lead">{hero.lead}</p>
            <div className="flex flex-wrap gap-4 pt-6">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button variant="secondary" disabled>
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
          <div className="flex md:col-span-3 md:justify-end xl:col-span-5">
            {/* Decorative: the heading already says what EigenCore is. */}
            <Image src="/brand/1.svg" alt="" width={440} height={440} priority className="h-auto w-full max-w-[200px] md:max-w-[440px]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="investigacion" className="container-site flex flex-col gap-12 py-16 md:py-24">
        <SectionHeader id="investigacion" title="Investigación" link={{ href: "/investigacion", label: "Ver todo →" }} />
        <ul className="grid-site gap-y-6">
          {papers.map((paper) => (
            <li key={paper.slug} className="md:col-span-8 xl:col-span-4">
              <PaperCard
                meta={formatMeta(paper)}
                title={paper.title}
                summary={paper.summary}
                href={hasPage(paper) ? `/investigacion/${paper.slug}` : undefined}
              />
            </li>
          ))}
        </ul>
      </section>

      <section id="productos" aria-labelledby="productos-title" className="container-site scroll-mt-8 py-16 md:py-24">
        <div className="grid-site items-start gap-y-12">
          <div className="flex flex-col gap-6 md:sticky md:top-8 md:col-span-3 xl:col-span-5">
            <SectionHeader id="productos-title" eyebrow="Productos" title="Productos" />
            <p className="text-lead">{productsIntro}</p>
          </div>
          <ul className="flex flex-col gap-6 md:col-span-5 xl:col-span-7">
            {products.map((product) => (
              <li key={product.title}>
                <ProductCard
                  title={product.title}
                  summary={product.summary}
                  comingSoon={product.status === "proximamente"}
                  cta={product.cta}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="nosotros" aria-labelledby="nosotros-title" className="container-site flex scroll-mt-8 flex-col gap-12 py-16 md:py-24">
        <SectionHeader id="nosotros-title" title={about.title} />
        <ol className="grid gap-6 md:grid-cols-3">
          {about.points.map((point) => (
            <li key={point.number} className="flex flex-col gap-3 border-t border-ink pt-6">
              <span className="text-eyebrow text-accent">{point.number}</span>
              <p className="text-body">{point.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
