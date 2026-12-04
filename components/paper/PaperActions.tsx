"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

type Props = { title: string; pdf?: string; bibtex: string };

/** Sidebar buttons: download PDF (optional), copy BibTeX, share. */
export function PaperActions({ title, pdf, bibtex }: Props) {
  const [status, setStatus] = useState("");

  async function copy(text: string, done: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(done);
    } catch (error) {
      console.error("Clipboard write failed", error);
      setStatus("No se pudo copiar. Inténtalo de nuevo.");
    }
  }

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        // The user closed the share sheet: nothing to do.
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Web Share failed, falling back to copying the link", error);
      }
    }
    await copy(url, "Link copiado.");
  }

  return (
    <div className="flex flex-col gap-2">
      {pdf && (
        <Button href={pdf} variant="secondary" className="w-full">
          Descargar PDF
        </Button>
      )}
      <Button variant="secondary" className="w-full" onClick={() => copy(bibtex, "Cita BibTeX copiada.")}>
        Citar
      </Button>
      <Button variant="secondary" className="w-full" onClick={share}>
        Compartir
      </Button>
      <p role="status" className="min-h-[1.5em] text-meta">
        {status}
      </p>
    </div>
  );
}
