/** Übergangsseite, solange die eigentliche Website noch nicht fertig ist. */
export default function ImAufbau() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-white p-6 text-center text-[#0b1f4d]">
      <h1 className="text-[clamp(3rem,11vw,8rem)] leading-none font-bold tracking-tight">
        jam Agency
      </h1>
      <p className="mt-5 text-xl sm:mt-8 sm:text-3xl">Im Aufbau</p>
    </main>
  );
}
