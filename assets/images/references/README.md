# Prosjektbilder

## Introduksjon

Skjermbilder av referanseprosjekter som vises på referansesiden til Balevik IT & Service. Mappen ligger under `assets/images/references/` i foreldrerepoet.

## Hvordan ta i bruk

Legg nye bilder som PNG i denne mappen, og registrer filnavnet i `content/referanser.md` i foreldrerepoet. Kjør kommandoene fra foreldrerepoet:

```bash
npm run dev
npm run build
```

## Konfigurasjon

Bildene vises med temaets `thumbnail`-preset i `themes/balevikit-tailwindcss-hugo-theme/layouts/partials/components/images/image.html`. Ved oppdatering av bilder beholdes filnavn og format.
