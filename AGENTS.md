# Prosjektinstruksjoner

Gjelder dette Hugo-prosjektet og arbeid i temaet.

- Les og følg [temaets instruksjoner](themes/balevikit-tailwindcss-hugo-theme/AGENTS.md). Temaet eier felles header, footer, sidestruktur og UI-JavaScript.
- Bruk temaets [designprinsipper](themes/balevikit-tailwindcss-hugo-theme/DESIGN.md) og nettstedets `DESIGN.md`. Bekreftede tjenester og begrensninger står i `PRODUCT.md`.
- Før du skriver, omskriver eller oversetter leservendt innhold, les og følg [writing-content.md](themes/balevikit-tailwindcss-hugo-theme/writing-content.md), også for UI- og SEO-tekst. Bruk kvalitetssjekklisten på hele siden før levering.

## Verifisering

- Ikke skriv eller behold automatiserte tester av noe slag i dette Hugo-prosjektet eller temaet. Dette gjelder også testfiler, testfixtures, testskript, selvtester og testrigger.
- Behold produksjonsvalidering, inkludert skjema-, URL- og kontrastvalidering. Kjør `npm run build` ved relevante endringer; et Hugo-bygg er ikke en test eller visuell godkjenning.
- Verifiser UI-endringer i en faktisk nettleser med tilgjengelige nettleserverktøy, uten å innføre en testrigg. Kontroller berørte sider og handlinger på mobil og desktop, inkludert 320 px, zoom, tastatur/fokus, uten JS og kontrast der det er relevant.
- Hvis du ikke kan verifisere i nettleser eller kontrollen er ufullstendig, be brukeren sjekke resten manuelt. Oppgi konkrete sider, skjermbredder, handlinger og forventede resultater. Ikke lever bare en merknad om at nettleseren mangler.
- Oppgi hva som er bygget, kildekontrollert, faktisk kontrollert i nettleser og fortsatt venter på manuell kontroll. Ikke påstå kontroller som ikke er utført.
