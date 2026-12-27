import Link from "next/link";
import { Text } from "@/components/text";
import { Wortmarke } from "@/components/wortmarke";
import { site } from "@/content/site";

export default function Startseite() {
  const { start, leistungen, story, kontakt } = site;
  return (
    <>
      <section className="overflow-hidden bg-aprikose">
        <div className="rand pt-12 pb-12 sm:pt-20">
          <h1 className="titel max-w-[18ch] text-[clamp(2.25rem,5.5vw,5rem)]">
            <Text>{start.aussage}</Text>
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            <Text>{start.zusatz}</Text>
          </p>
          <Link
            href="/kontakt"
            className="knopf mt-8 bg-johannisbeere text-white"
          >
            Kontakt aufnehmen
          </Link>
        </div>
        <Wortmarke />
      </section>

      <section className="rand py-20 sm:py-32">
        <h2 className="titel text-4xl sm:text-6xl">Leistungen</h2>
        <ul className="mt-10 sm:mt-14">
          {leistungen.liste.map(({ name, text }, i) => (
            <li
              key={i}
              className="grid gap-3 border-t-2 border-johannisbeere py-7 md:grid-cols-2 md:gap-10"
            >
              <h3 className="text-2xl font-semibold sm:text-3xl">
                <Text>{name}</Text>
              </h3>
              <p className="max-w-[50ch] text-lg leading-relaxed">
                <Text>{text}</Text>
              </p>
            </li>
          ))}
        </ul>
        <Link href="/leistungen" className="link mt-4 inline-block py-2 text-lg">
          Alle Leistungen ansehen
        </Link>
      </section>

      <section className="rand bg-johannisbeere py-20 text-white sm:py-32">
        <h2 className="titel max-w-[20ch] text-4xl sm:text-6xl">
          <Text>{story.kern}</Text>
        </h2>
        <Link href="/ueber-uns" className="link mt-8 inline-block py-2 text-lg">
          Unsere Geschichte lesen
        </Link>
      </section>

      <section className="rand py-20 sm:py-32">
        <h2 className="titel text-4xl sm:text-6xl">Kontakt</h2>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
          <Text>{kontakt.einladung}</Text>
        </p>
        <Link href="/kontakt" className="knopf mt-8 bg-johannisbeere text-white">
          Kontakt aufnehmen
        </Link>
      </section>
    </>
  );
}
