"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

type Props = { title: string; pdf?: string; bibtex: string };

// Brand marks from Simple Icons (CC0). Decorative: each link has a text label.
const LINKEDIN = "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
const X = "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z";
const WHATSAPP = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" width="1.125em" height="1.125em" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d={path} />
    </svg>
  );
}

function StrokeIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1.125em"
      height="1.125em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {children}
    </svg>
  );
}

/** Sidebar buttons: download PDF (optional), copy BibTeX, share. */
export function PaperActions({ title, pdf, bibtex }: Props) {
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);
  // Both are read in the browser when the menu opens, so server and first client render match.
  const [url, setUrl] = useState("");
  const [canNativeShare, setCanNativeShare] = useState(false);

  async function copy(text: string, done: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(done);
    } catch (error) {
      console.error("Clipboard write failed", error);
      setStatus("No se pudo copiar. Inténtalo de nuevo.");
    }
  }

  function toggleShare() {
    setUrl(window.location.href);
    setCanNativeShare(typeof navigator.share === "function");
    setOpen((value) => !value);
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, url });
    } catch (error) {
      // The user closed the share sheet: nothing to do.
      if (error instanceof DOMException && error.name === "AbortError") return;
      console.error("Web Share failed", error);
      setStatus("No se pudo abrir el menú de compartir.");
    }
  }

  const encodedUrl = encodeURIComponent(url);
  const targets = [
    { label: "LinkedIn", path: LINKEDIN, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { label: "X", path: X, href: `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodedUrl}` },
    { label: "WhatsApp", path: WHATSAPP, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];

  return (
    <div className="flex flex-wrap gap-2 xl:flex-col">
      {pdf && (
        <Button href={pdf} variant="secondary" className="xl:w-full">
          Descargar PDF
        </Button>
      )}
      <Button variant="secondary" className="xl:w-full" onClick={() => copy(bibtex, "Cita BibTeX copiada.")}>
        Citar
      </Button>
      <Button variant="secondary" className="gap-2 xl:w-full" onClick={toggleShare} aria-expanded={open} aria-controls="share-options">
        Compartir
        <svg
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </Button>
      {/* Grid rows 0fr → 1fr animates the height; inert keeps closed links out of the tab order. */}
      <div
        id="share-options"
        inert={!open}
        className={`grid basis-full transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="flex min-h-0 flex-col gap-2 overflow-hidden">
          {targets.map(({ label, path, href }) => (
            <li key={label}>
              <Button href={href} variant="secondary" className="w-full justify-start gap-3">
                <BrandIcon path={path} />
                {label}
              </Button>
            </li>
          ))}
          <li>
            <Button variant="secondary" className="w-full justify-start gap-3" onClick={() => copy(url, "Enlace copiado.")}>
              <StrokeIcon>
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </StrokeIcon>
              Copiar enlace
            </Button>
          </li>
          {canNativeShare && (
            <li>
              <Button variant="secondary" className="w-full justify-start gap-3" onClick={nativeShare}>
                <StrokeIcon>
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </StrokeIcon>
                Más opciones…
              </Button>
            </li>
          )}
        </ul>
      </div>
      <p role="status" className="min-h-[1.5em] basis-full text-meta">
        {status}
      </p>
    </div>
  );
}
