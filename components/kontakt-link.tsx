import type { Inhalt } from "@/content/site";
import { Text } from "./text";

/** Macht E-Mail oder Telefon anklickbar, sobald sie eingetragen sind. */
export function KontaktLink({
  art,
  children,
}: {
  art: "mailto" | "tel";
  children: Inhalt;
}) {
  if (typeof children !== "string") return <Text>{children}</Text>;
  const ziel = art === "tel" ? children.replace(/[^+\d]/g, "") : children;
  return (
    <a href={`${art}:${ziel}`} className="link">
      {children}
    </a>
  );
}
