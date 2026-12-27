import type { Metadata } from "next";
import { KontaktLink } from "@/components/kontakt-link";
import { Seite } from "@/components/seite";
import { Text } from "@/components/text";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Impressum" };

export default function Impressum() {
  const { impressum, kontakt } = site;
  return (
    <Seite titel="Impressum">
      <div className="rechtstext">
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          <Text>{impressum.firma}</Text>
          <br />
          <Text>{impressum.strasse}</Text>
          <br />
          <Text>{impressum.ort}</Text>
        </p>

        <h2>Vertreten durch</h2>
        <p>
          <Text>{impressum.vertretung}</Text>
        </p>

        <h2>Kontakt</h2>
        <p>
          E-Mail: <KontaktLink art="mailto">{kontakt.email}</KontaktLink>
          <br />
          Telefon: <KontaktLink art="tel">{kontakt.telefon}</KontaktLink>
        </p>

        <h2>Registereintrag</h2>
        <p>
          <Text>{impressum.register}</Text>
        </p>

        <h2>Umsatzsteuer</h2>
        <p>
          <Text>{impressum.ustId}</Text>
        </p>
      </div>
    </Seite>
  );
}
