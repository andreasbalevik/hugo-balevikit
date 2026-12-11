# Balevik IT & Service

Nettside for Balevik IT & Service - enkle og effektive nettsider for små bedrifter.

## Utvikling

Start Hugo development server med Tailwind CSS watch:
```bash
npm run dev
```

Dette starter både Tailwind CSS watcher og Hugo server samtidig.
Nettsiden vil være tilgjengelig på `http://localhost:1313`

### Impeccable live

Stopp vanlig `npm run dev` før du starter live-oppsettet. Kjør bare én
Hugo-server fra prosjektet om gangen:

```bash
npm run dev:live
```

Be deretter agenten starte eller gjenoppta Impeccable live på
`http://localhost:1313/`. Overlay-scriptet injiseres i en lokal partial,
ikke i `public/`, og følger derfor med når Hugo bygger siden på nytt.
Live-serveren bruker `.impeccable/live/public/` som egen byggmappe, slik
at `npm run build` ikke overskriver siden som vises lokalt.
Den genererte partialen er Git-ignorert fordi den inneholder en lokal
tilgangstoken. Temaets `custom-script-head.html`-hook laster den bare
ved `hugo server` med `HUGO_IMPECCABLE_LIVE=1`, aldri i produksjonsbygg.

Åpne siden, aktiver Pick i verktøylinjen nederst, velg et element og trykk
Go. Agenten må ha aktiv `impeccable live-poll` for å behandle handlingene.
Hvis Impeccable-merket pulserer gult, be agenten gjenoppta live-polling.

Impeccable kan melde at `public/` ikke er dekket av live-konfigurasjonen,
og den automatiske serversøkingen finner ikke nødvendigvis Hugo på 1313.
Bruk adressen over; ikke legg `public/` tilbake som injeksjonsmål eller
start en ekstra `npm run dev` for å løse disse meldingene.

## Bygg

Bygg produksjonsversjon:
```bash
npm run build
```

Dette bygger Tailwind CSS (minified) og Hugo (minified).
Output: `public/` mappen

### Tailwind plugins og theme

Tailwind-pluginer som brukes under Hugo-build må ligge i rotprosjektets
`package.json`, selv om de også brukes av theme-et.

I dette prosjektet gjelder det blant annet
`@tailwindcss/typography`.

Årsaken er at `css.TailwindCSS` under build resolver npm-pakker fra
prosjektroten. Avhengigheter som bare er installert i
`themes/balevikit-tailwindcss-hugo-theme/` blir derfor ikke automatisk funnet
av Netlify/Hugo.

Hvis denne dependencyen fjernes fra rotprosjektet, vil build feile med en feil
som ligner på:

```text
Can't resolve '@tailwindcss/typography' in '/opt/build/repo'
```

## Deploy

Prosjektet er satt opp for Netlify med:
- Kontaktskjema-integrasjon (Netlify Forms)
- Hugo build kommando
- Tailwind CSS kompilering

### Kontaktskjema

Skjemaet i kontaktseksjonen bruker Netlify Forms uten JavaScript. Navn,
e-post og melding er påkrevd. Et skjult honeypot-felt gir ekstra spamvern.
Etter innsending viser Netlify kvitteringssiden på `/takk/`.

Før skjemaet tas i bruk:

1. Aktiver **Forms → Enable form detection** i Netlify og deploy nettstedet.
2. Kontroller at skjemaet `kontakt` vises under **Forms**.
3. Sett opp e-postvarsling under **Forms → Submission notifications** hvis
   henvendelsene skal varsles til e-postadressen i `hugo.toml`.
4. Send inn skjemaet manuelt på Netlify-deployen og bekreft at henvendelsen finnes i **Forms**.

Lokalt med Hugo kan du kontrollere utseende og feltvalidering, men ikke
mottaket hos Netlify. Nettstedets kontaktadresse aktiverer ikke e-postvarsling
automatisk. Opplysningene behandles hos Netlify; avklar personverninformasjon
og behandlingen av henvendelser før publisering.

## Verifisering

- Ikke skriv eller behold automatiserte tester, testskript eller testrigger i dette Hugo-prosjektet eller temaet.
- Behold produksjonsvalidering og kjør `npm run build` for å kontrollere at nettstedet bygger. Et vellykket bygg er ikke en visuell godkjenning.
- Verifiser UI-endringer i en faktisk nettleser på mobil og desktop, inkludert berørte interaksjoner, tastatur/fokus og lesbarhet.
- Hvis nettleserverifisering ikke kan gjennomføres, be brukeren kontrollere manuelt. Oppgi konkret hvilke sider, skjermbredder og handlinger som må sjekkes, og hva som fortsatt er uavklart.

Se [AGENTS.md](AGENTS.md) for prosjektinstruksjonene.

## Teknologi

- **Hugo** - Static site generator
- **Tailwind CSS** - Utility-first CSS framework
- **Netlify Forms** - Kontaktskjema
- **Nordisk minimalistisk design**

## Innhold og design

Bruk temaets [designprinsipper](themes/balevikit-tailwindcss-hugo-theme/DESIGN.md) og
[skriveveiledning](themes/balevikit-tailwindcss-hugo-theme/writing-content.md) ved arbeid med leservendt innhold.
Nettstedets konkrete komposisjon er dokumentert i `DESIGN.md`, og bekreftede tjenester og begrensninger i `PRODUCT.md`.

Forsiden gir en kort oversikt og kontakt. Tjenestesiden samler tilbud, fremgangsmåte, drift og spørsmål,
mens referansesiden viser prosjektene. Personvernerklæringen har en egen side,
og takkesiden bekrefter henvendelser.
Referansene er synlige uten karusell. Hver seksjon skal tilføre noe nytt; les hele siden samlet før levering.

## Struktur

- `content/` - Innhold (markdown)
- `layouts/` - HTML templates med Tailwind classes
- `static/` - Statiske filer (CSS, logo, bilder)
- `assets/css/` - Tailwind CSS input fil
- `hugo.toml` - Hugo konfigurasjon
- `tailwind.config.js` - Tailwind konfigurasjon
