import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <main id="contenido" className="container-site flex flex-col items-start gap-6 py-24 md:py-32">
      <p className="text-eyebrow text-accent">Error 404</p>
      <h1 className="text-h1">No encontramos esta página.</h1>
      <p className="text-lead">Puede que se haya movido o que todavía no esté publicada.</p>
      <div className="pt-6">
        <Button href="/">Volver al inicio</Button>
      </div>
    </main>
  );
}
