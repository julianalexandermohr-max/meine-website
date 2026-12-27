# Website jam agency

- **Texte ändern:** alle Texte stehen in `content/site.ts`. Grün markierte Stellen auf der Website sind dort mit `offen("...")` eingetragen.
- **Für Google freigeben:** in `content/site.ts` `oeffentlich` auf `true` setzen.
- **Übergangsseite:** Öffentlich erscheint nur „Im Aufbau“, bis `imAufbau` in `next.config.ts` auf `false` steht. Vorschauen zeigen die ganze Website.
- **Lokal ansehen:** `npm install`, dann `npm run dev` und http://localhost:3000 öffnen.

Jede Änderung auf `main` geht automatisch über Vercel online.
