import type { Inhalt } from "@/content/site";

/** Zeigt einen Text, oder eine deutlich markierte Lücke, solange er fehlt. */
export function Text({ children }: { children: Inhalt }) {
  if (typeof children === "string") return children;
  return (
    <mark className="box-decoration-clone rounded-sm bg-stachelbeere px-[0.2em] text-johannisbeere">
      {children.offen}
    </mark>
  );
}
