// Temporary stage-1 preview of tokens; replaced by the real home in stage 4.
export default function Home() {
  return (
    <main id="contenido" className="container-site py-24">
      <p className="text-eyebrow text-accent">Eyebrow</p>
      <h1 className="text-display mt-6">Investigación y productos de IA para todos.</h1>
      <p className="text-h1 mt-12">H1 Investigación</p>
      <p className="text-h2 mt-6">H2 Investigación</p>
      <p className="text-h3 mt-6">H3 Investigación</p>
      <p className="text-lead mt-6">Lead: Entrenamos nuestros propios modelos y publicamos lo que aprendemos.</p>
      <p className="text-body mt-3">Body 16/1.5</p>
      <p className="text-meta mt-3">Meta 14/1.5</p>
      <p className="text-article mt-3">Cuerpo del paper 19/1.65</p>
      <div className="grid-site mt-12">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="h-16 rounded-card bg-surface shadow-[inset_0_0_0_1px_var(--color-divider)]" />
        ))}
      </div>
    </main>
  );
}
