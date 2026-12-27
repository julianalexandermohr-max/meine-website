import type { Metadata } from "next";
import { KontaktLink } from "@/components/kontakt-link";
import { Seite } from "@/components/seite";
import { Text } from "@/components/text";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Kontakt" };

export default function Kontakt() {
  const { einladung, email, telefon } = site.kontakt;
  return (
    <Seite titel="Kontakt" einleitung={<Text>{einladung}</Text>}>
      <dl className="space-y-10">
        <div>
          <dt className="text-lg">E-Mail</dt>
          <dd className="mt-2 text-2xl font-semibold wrap-anywhere sm:text-4xl">
            <KontaktLink art="mailto">{email}</KontaktLink>
          </dd>
        </div>
        <div>
          <dt className="text-lg">Telefon</dt>
          <dd className="mt-2 text-2xl font-semibold sm:text-4xl">
            <KontaktLink art="tel">{telefon}</KontaktLink>
          </dd>
        </div>
      </dl>
    </Seite>
  );
}
