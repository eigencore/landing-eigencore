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
