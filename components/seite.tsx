import type { ReactNode } from "react";

/** Gemeinsamer Aufbau der Unterseiten: farbiger Kopf, darunter der Inhalt. */
export function Seite({
  titel,
  einleitung,
  children,
}: {
  titel: string;
  einleitung?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <header className="rand bg-aprikose pt-16 pb-12 sm:pt-28 sm:pb-16">
        <h1 className="titel text-[clamp(2.75rem,10vw,8rem)]">{titel}</h1>
        {einleitung && (
          <p className="mt-6 max-w-[36ch] text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            {einleitung}
          </p>
        )}
      </header>
      <div className="rand py-16 sm:py-24">{children}</div>
    </>
  );
}
