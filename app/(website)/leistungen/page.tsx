import type { Metadata } from "next";
import Link from "next/link";
import { Seite } from "@/components/seite";
import { Text } from "@/components/text";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Leistungen" };

export default function Leistungen() {
  const { einleitung, liste } = site.leistungen;
  return (
    <Seite titel="Leistungen" einleitung={<Text>{einleitung}</Text>}>
      <ul className="space-y-16 sm:space-y-24">
        {liste.map(({ name, text }, i) => (
          <li key={i}>
            <h2 className="titel text-3xl sm:text-5xl">
              <Text>{name}</Text>
            </h2>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed">
              <Text>{text}</Text>
            </p>
          </li>
        ))}
      </ul>
      <Link
        href="/kontakt"
        className="knopf mt-16 bg-johannisbeere text-white sm:mt-24"
      >
        Kontakt aufnehmen
      </Link>
    </Seite>
  );
}
