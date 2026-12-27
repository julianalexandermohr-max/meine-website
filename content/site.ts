/**
 * Alle Texte der Website an einem Ort.
 *
 * offen("...") markiert einen Text, der noch fehlt. Auf der Website erscheint
 * er grün hinterlegt. Zum Ausfüllen offen("...") durch "Euer Text" ersetzen.
 */
export type Offen = { offen: string };
export type Inhalt = string | Offen;

const offen = (frage: string): Offen => ({ offen: frage });

export const site = {
  /** Arbeitstitel, noch nicht bestätigt. */
  name: "jam agency",

  /** Auf true stellen, sobald Google die Website finden soll. */
  oeffentlich: false,

  start: {
    aussage: offen("Was macht ihr, und für wen? Ein Satz."),
    zusatz: offen("Was haben eure Kunden davon? Ein bis zwei Sätze."),
  },

  leistungen: {
    einleitung: offen("Womit kommen Kunden zu euch? Zwei Sätze."),
    liste: [
      {
        name: offen("Leistung A"),
        text: offen("Was bekommt der Kunde konkret?"),
      },
      {
        name: offen("Leistung B"),
        text: offen("Was bekommt der Kunde konkret?"),
      },
      {
        name: offen("Leistung C"),
        text: offen("Was bekommt der Kunde konkret?"),
      },
    ] as { name: Inhalt; text: Inhalt }[],
  },

  story: {
    kern: offen("Warum habt ihr gegründet? Ein Satz."),
    absaetze: [
      offen("Wie habt ihr euch kennengelernt, und was habt ihr vorher gemacht?"),
      offen("Was hat euch gestört oder gefehlt, sodass ihr gegründet habt?"),
      offen("Was macht ihr anders, und woran merken Kunden das?"),
    ] as Inhalt[],
    team: [
      { name: offen("Name"), rolle: offen("Aufgabe in der Firma") },
      { name: offen("Name"), rolle: offen("Aufgabe in der Firma") },
    ] as { name: Inhalt; rolle: Inhalt }[],
  },

  kontakt: {
    einladung: offen("Womit sollen sich Leute bei euch melden? Ein Satz."),
    email: offen("Firmen-E-Mail") as Inhalt,
    telefon: offen("Telefonnummer") as Inhalt,
  },

  impressum: {
    firma: offen("Vollständiger Firmenname mit Rechtsform"),
    strasse: offen("Straße und Hausnummer"),
    ort: offen("PLZ und Ort"),
    vertretung: offen("Vor- und Nachname der Vertretungsberechtigten"),
    register: offen("Registergericht und Nummer, falls eingetragen"),
    ustId: offen("USt-IdNr. oder Wirtschafts-IdNr., falls vorhanden"),
  },
};
