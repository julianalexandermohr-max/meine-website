import { Bauzeichnung } from "./bauzeichnung";

/** Übergangsseite, solange die eigentliche Website noch nicht fertig ist. */
export default function ImAufbau() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-white text-[#0b1f4d]">
      <h1 className="sr-only">JAM Agency</h1>
      <Bauzeichnung zusatz="Im Aufbau" />
    </main>
  );
}
