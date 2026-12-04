// Temporary stage-2 component gallery; replaced by the real home in stage 4.
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { Note } from "@/components/Note";
import { PaperCard } from "@/components/PaperCard";
import { PaperRow } from "@/components/PaperRow";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Table } from "@/components/Table";

export default function Home() {
  return (
    <main id="contenido" className="container-site flex flex-col gap-12 py-24">
      <div className="flex items-center gap-6">
        <Button href="/investigacion">Leer la investigación</Button>
        <Button variant="secondary">Leer la investigación</Button>
        <Button variant="secondary" disabled>Chat · próximamente</Button>
      </div>
      <div className="flex items-center gap-6">
        <Chip href="/" active>Todo</Chip>
        <Chip href="/" active={false}>Todo</Chip>
        <Badge />
        <span className="bg-inverse p-4"><Badge tone="dark" /></span>
      </div>
      <SectionHeader eyebrow="Investigación" title="Investigación" link={{ href: "/investigacion", label: "Ver todo →" }} />
      <div className="grid-site gap-y-6">
        <div className="xl:col-span-4"><PaperCard href="/x" meta="EVALUACIÓN · Diciembre 2026" title="Evaluación de modelos abiertos en español mexicano" summary="Protocolo de estudio." /></div>
        <div className="xl:col-span-4"><PaperCard meta="EFICIENCIA · Próximamente" title="Nuestro modelo de 124M de parámetros" summary="[Texto de Max]" /></div>
        <div className="xl:col-span-4"><PaperCard meta="POR DEFINIR · Próximamente" title="[Por publicar]" summary="[Texto de Max]" /></div>
      </div>
      <div className="border-b border-divider">
        <PaperRow href="/x" meta="EVALUACIÓN · Diciembre 2026" title="Evaluación de modelos abiertos en español mexicano: protocolo de estudio" summary="50 prompts, evaluadores ciegos y una rúbrica de 0 a 2." />
        <PaperRow meta="EFICIENCIA · Próximamente" title="Nuestro modelo de 124M de parámetros" summary="[Texto de Max]" />
      </div>
      <div className="grid-site gap-y-6">
        <div className="flex flex-col gap-6 xl:col-span-7 xl:col-start-6">
          <ProductCard title="API" summary="[Texto de Max]" comingSoon />
          <Note label="Declaración de conflicto de interés">
            <p>EigenCore planea ofrecer servicios de inferencia con algunos de los modelos evaluados. Publicamos el protocolo antes de ver resultados.</p>
          </Note>
          <Table>
            <thead><tr><th>Modelo</th><th>[Criterio]</th><th>[Criterio]</th><th>[Criterio]</th></tr></thead>
            <tbody>
              {["A", "B", "C"].map((m) => (
                <tr key={m}><td>Modelo {m}</td><td>—</td><td>—</td><td>—</td></tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </main>
  );
}
