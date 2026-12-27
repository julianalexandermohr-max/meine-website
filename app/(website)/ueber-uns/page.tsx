import type { Metadata } from "next";
import { Seite } from "@/components/seite";
import { Text } from "@/components/text";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Über uns" };

export default function UeberUns() {
  const { kern, absaetze, team } = site.story;
  return (
    <Seite titel="Über uns" einleitung={<Text>{kern}</Text>}>
      <div className="max-w-[62ch] space-y-6 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
        {absaetze.map((absatz, i) => (
          <p key={i}>
            <Text>{absatz}</Text>
          </p>
        ))}
      </div>
      <h2 className="titel mt-20 text-3xl sm:mt-28 sm:text-5xl">Wer wir sind</h2>
      <ul className="mt-10 grid max-w-4xl gap-10 sm:grid-cols-2">
        {team.map(({ name, rolle }, i) => (
          <li key={i}>
            <div className="flex aspect-4/5 items-end bg-stachelbeere p-5">
              Foto fehlt noch
            </div>
            <h3 className="mt-4 text-2xl font-semibold">
              <Text>{name}</Text>
            </h3>
            <p className="mt-1 text-lg">
              <Text>{rolle}</Text>
            </p>
          </li>
        ))}
      </ul>
    </Seite>
  );
}
