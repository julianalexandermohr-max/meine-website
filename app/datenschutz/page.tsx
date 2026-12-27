import type { Metadata } from "next";
import { KontaktLink } from "@/components/kontakt-link";
import { Seite } from "@/components/seite";
import { Text } from "@/components/text";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Datenschutz" };

export default function Datenschutz() {
  const { impressum, kontakt } = site;
  return (
    <Seite
      titel="Datenschutz"
      einleitung={
        <Text>
          {{ offen: "Entwurf. Vor der Veröffentlichung rechtlich prüfen." }}
        </Text>
      }
    >
      <div className="rechtstext">
        <h2>Verantwortlich</h2>
        <p>
          <Text>{impressum.firma}</Text>
          <br />
          <Text>{impressum.strasse}</Text>
          <br />
          <Text>{impressum.ort}</Text>
          <br />
          E-Mail: <KontaktLink art="mailto">{kontakt.email}</KontaktLink>
        </p>

        <h2>Aufruf der Website</h2>
        <p>
          Diese Website wird bei Vercel Inc. in den USA gehostet. Beim Aufruf
          verarbeitet Vercel technische Daten wie IP-Adresse, Zeitpunkt,
          aufgerufene Seite und Browsertyp, um die Seite auszuliefern und vor
          Angriffen zu schützen. Rechtsgrundlage ist unser berechtigtes
          Interesse an einer sicheren und erreichbaren Website (Art. 6 Abs. 1
          lit. f DSGVO).
        </p>
        <p>
          <Text>
            {{
              offen:
                "Ergänzen: Vertrag zur Auftragsverarbeitung, Grundlage für die Übermittlung in die USA, Speicherdauer",
            }}
          </Text>
        </p>

        <h2>Kontaktaufnahme</h2>
        <p>
          Wenn ihr uns per E-Mail oder Telefon kontaktiert, verarbeiten wir eure
          Angaben, um die Anfrage zu beantworten. Rechtsgrundlage ist Art. 6
          Abs. 1 lit. b DSGVO, soweit es um einen Vertrag geht, sonst unser
          berechtigtes Interesse an der Beantwortung (Art. 6 Abs. 1 lit. f
          DSGVO).
        </p>
        <p>
          <Text>
            {{ offen: "Ergänzen: E-Mail-Anbieter und Speicherdauer" }}
          </Text>
        </p>

        <h2>Cookies und Schriften</h2>
        <p>
          Diese Website setzt keine Cookies und nutzt keine Analyse-Dienste. Die
          Schriften werden mit der Website ausgeliefert, es besteht dabei keine
          Verbindung zu Google.
        </p>

        <h2>Eure Rechte</h2>
        <p>
          Ihr habt das Recht auf Auskunft, Berichtigung, Löschung,
          Einschränkung der Verarbeitung und Datenübertragbarkeit. Einer
          Verarbeitung auf Grundlage berechtigter Interessen könnt ihr
          widersprechen. Außerdem könnt ihr euch bei einer
          Datenschutz-Aufsichtsbehörde beschweren.
        </p>
      </div>
    </Seite>
  );
}
