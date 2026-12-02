# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Arbeidshypotese basert på eksisterende innhold; bekreftes ved neste
produktavklaring:** Primærbrukeren er en liten bedrift i Vestland som trenger
en tydelig nettside og en enkel vei fra første vurdering til oppstart.
Besøkeren vil forstå hva Balevik IT & Service tilbyr og be om et
uforpliktende pristilbud.

## Product Purpose

Nettsiden selger ett tilbud: enkle nettsider for bedrifter i Vestland.
Hovedbudskapet er «Enkle nettsider for bedrifter i Vestland. Du forteller om
bedriften din. Vi bygger resten.» Nettsiden gjør prosessen forståelig og gjør
det enkelt å be om et uforpliktende pristilbud på e-post eller telefon. Suksess
er at besøkeren raskt forstår tilbudet og finner en tydelig vei til kontakt.

## Positioning

Posisjonen er enkle nettsider for bedrifter i Vestland, bygget med åpen
teknologi som statiske nettsider: ingen plattformlisens, færre deler som kan gå
galt og lite å vedlikeholde. Vi lover ingen konkrete kostnader, men ser alltid
etter løsninger som dekker behovet og holder kostnadene nede. Samarbeidet kan
skje lokalt eller digitalt. Prototyping, MVP og IT-konsultasjon er bevisst
fjernet fra nettsiden.

## Operating Context

- Nettsiden er inngangen til et lite tjenesteforetak og skal støtte vurdering
  av tilbudet og første kontakt.
- Besøk skjer på mobil, nettbrett og PC.
- Kontakt skjer primært via e-post og telefon.
- Innhold skrives i Markdown og rendres med Hugo-maler.
- Produksjonsbygget bruker Tailwind CSS og publiseres som en statisk Netlify-
  deploy.

## Capabilities and Constraints

- Nettstedet er én kort forside med hero, hva vi jobber for, spørsmål og svar,
  kontakt og referanser nederst. Det skal holdes enkelt: ingen
  prosessbeskrivelse og ingen fordelsliste. Det finnes ingen egne
  støttesider; gamle adresser videresendes med 301 i `netlify.toml`.
- Hovedleveransen er statiske nettsider med ferdig genererte filer og få
  serverkomponenter.
- Innhold oppdateres ut fra kundens behov: enten et enkelt publiseringsverktøy
  (CMS) eller ved at vi oppdaterer siden manuelt.
- Store alt-i-ett-CMS-er som WordPress er ikke standard for en enkel firmaside.
  Teknisk løsning skal velges etter behov, ikke etter størst mulig
  funksjonspakke.
- Nettsider skal beskrives som enkle å drifte og bygge videre på.
- Språket skal bruke «uforpliktende pristilbud» fremfor en offentlig prisside.
  Ingen priser eller kostnadsløfter publiseres.
- Målet er færre løpende vedlikeholdspunkter. Ingen løsning skal beskrives som
  helt uten sikkerhetsrisiko.
- Løsningen skal være responsiv, semantisk og brukbar med tastatur og
  hjelpemidler.
- Nye funksjoner og innhold må passe Hugo/Tailwind-oppsettet og den statiske
  publiseringen.
- Åpen produktbeslutning: om kontaktflyten senere skal utvides utover e-post
  og telefon.

## Brand Commitments

- Navnet er Balevik IT & Service.
- Eksisterende innhold bruker norsk bokmål, kortfattet språk og en direkte
  kontaktinvitasjon.
- Kontaktinformasjon og organisasjonsnummer skal hentes fra nettstedets
  konfigurasjon, ikke kopieres inn flere steder.
- Brukeren har fastsatt teknisk svart-hvitt hero-bilde med transparent blå
  overlay som visuell retning for heroen.

## Evidence on Hand

- Kundeoversikt og eventuelle eksterne kundelenker finnes i
  `layouts/partials/sections/referanser.html`.
- Geografisk område og spørsmål og svar finnes i `content/_index.md`.
- E-post, telefon, organisasjonsnummer og tjenesteområde finnes i
  `hugo.toml`.
- Hero-bildet finnes lokalt i `assets/images/hero-technology.jpg`.
- Det finnes ingen bekreftede testimonials, resultatmålinger eller andre
  bevis som fremtidig arbeid kan dikte opp.

## Product Principles

1. Gjør første steg enkelt og omfanget forståelig.
2. Hjelp besøkeren å forstå tilbudet og ta kontakt uten unødvendige valg.
3. Velg den minste tekniske løsningen som dekker behovet.
4. Bygg løsninger som er lette å drifte og utvide.
5. Behold Vestland-forankringen og bruk bare bekreftede kunder, erfaringer,
   priser og resultater.

## Accessibility & Inclusion

- Innhold og handlinger skal fungere på mobil, nettbrett og PC.
- Semantisk HTML, tydelig tastaturfokus og lesbar kontrast skal bevares når
  nye seksjoner eller komponenter legges til.
- Viktig informasjon skal ikke kommuniseres gjennom farge eller bilde alene.
