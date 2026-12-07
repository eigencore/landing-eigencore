import * as runtime from "react/jsx-runtime";
import { Note } from "@/components/Note";
import { Table } from "@/components/Table";
import type { TocItem } from "@/lib/content";

type MdxComponents = Record<string, React.ComponentType<Record<string, unknown>>>;
type MdxModule = (props: { components: MdxComponents }) => React.ReactNode;

// Velite compiles MDX to a function body; evaluate it with the JSX runtime.
function evaluate(code: string): MdxModule {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
}

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

function isGithub(href: string): boolean {
  try {
    return new URL(href).hostname === "github.com";
  } catch {
    return false;
  }
}

// GitHub's Octicon "mark-github" (16px), decorative: the link text names the destination.
function GithubMark() {
  return (
    <svg viewBox="0 0 16 16" width="1em" height="1em" fill="currentColor" aria-hidden="true" className="mr-[0.4em] inline-block align-[-0.125em]">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

type Props = { code: string; toc: TocItem[] };

/**
 * Article body. Spacing follows Figma: 24 inside a section, 48 between
 * sections (h2 and Note add 24 on top of the 24 gap), 12 table → caption.
 */
export function MdxContent({ code, toc }: Props) {
  const components = {
    h2: ({ children }: { children?: React.ReactNode }) => {
      // Same id Velite used for the table of contents.
      const id = toc.find((t) => t.title === textOf(children))?.id;
      return (
        <h2 id={id} className="text-h3 scroll-mt-8 not-first:mt-6">
          {id ? (
            <a href={`#${id}`} className="hover:underline underline-offset-4 decoration-1">
              {children}
            </a>
          ) : (
            children
          )}
        </h2>
      );
    },
    p: (props: React.ComponentPropsWithoutRef<"p">) => <p className="text-article" {...props} />,
    a: ({ href = "", children }: React.ComponentPropsWithoutRef<"a">) => {
      const external = /^https?:/.test(href);
      const github = external && isGithub(href);
      return (
        <a
          href={href}
          className="font-medium text-accent underline underline-offset-4 decoration-1 hover:text-ink"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {github && <GithubMark />}
          {children}
          {external && !github && <span aria-hidden="true"> ↗</span>}
        </a>
      );
    },
    // Inline code only: the posts have no fenced blocks yet.
    code: (props: React.ComponentPropsWithoutRef<"code">) => (
      <code className="rounded-[4px] bg-ink/[0.06] px-[0.35em] py-[0.1em] font-mono text-[0.85em] break-words" {...props} />
    ),
    table: Table,
    Note: ({ label, children }: { label: string; children?: React.ReactNode }) => (
      <div className="mt-6">
        <Note label={label}>{children}</Note>
      </div>
    ),
    Caption: ({ children }: { children?: React.ReactNode }) => (
      <p className="-mt-3 text-meta">{children}</p>
    ),
  } as unknown as MdxComponents;

  // MDX output is a plain function without hooks, so calling it directly is safe.
  return <div className="flex flex-col gap-6">{evaluate(code)({ components })}</div>;
}
