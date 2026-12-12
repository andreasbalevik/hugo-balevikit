# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primærbrukeren er en bedrift, ofte liten til mellomstor, som ønsker
en tydelig nettside og en enkel vei fra behov til løsning. Besøkeren vil
forstå hva Balevik IT & Service tilbyr og be om et gratis utkast til nettsiden sin.

## Product Purpose

Nettsiden presenterer enkle nettsider som hovedtilbud, og digitale verktøy
når kunden trenger mer funksjonalitet. Hovedbudskapet er
«Enkle webløsninger for bedrifter». Den gjør det enkelt å be om et gratis utkast
via kontaktskjema. Suksess er at besøkeren raskt forstår tilbudet og finner
en tydelig vei til kontakt.

## Positioning

Posisjonen er enkle nettsider for bedrifter, bygget med åpen
teknologi som statiske nettsider: ingen plattformlisens, færre deler som kan gå
galt og lite å vedlikeholde. Vi oppgir ingen konkrete priser for selve nettsiden,
men ser etter løsninger som dekker behovet og holder kostnadene nede. Ved behov
utvikler vi digitale verktøy som del av nettsiden eller som en egen løsning.
Prototyping, MVP og IT-konsultasjon er fortsatt ikke egne tilbud på nettsiden.

## Operating Context

- Nettsiden er inngangen til et lite tjenesteforetak og skal støtte vurdering
  av tilbudet og første kontakt.
- Besøk skjer på mobil, nettbrett og PC.
- Kontakt skjer via Netlify Forms. E-post og telefon står i personvernerklæringen.
  Skjemaet fungerer uten JavaScript og ber bare om navn, e-post og melding.
- Innhold skrives i Markdown og rendres med Hugo-maler.
- Produksjonsbygget bruker Tailwind CSS og publiseres som en statisk Netlify-
  deploy.

## Capabilities and Constraints

- Nettstedet har en kort forside med hovedbudskap og kontakt, en tjenesteside
  med tilbud, fremgangsmåte, drift og spørsmål, og en referanseside med korte
  prosjektomtaler. Personvernerklæringen og kvitteringssiden etter innsending
  har egne sider. Gamle adresser videresendes med 301 i `netlify.toml`.
- Hovedleveransen er statiske nettsider med ferdig genererte filer og få
  serverkomponenter.
- Innhold oppdateres ut fra kundens behov: enten et enkelt publiseringsverktøy
  (CMS) eller ved at vi oppdaterer siden manuelt.
- Store alt-i-ett-CMS-er som WordPress er ikke standard for en enkel firmaside.
  Teknisk løsning skal velges etter behov, ikke etter størst mulig
  funksjonspakke.
- Nettsider skal beskrives som enkle å drifte og bygge videre på.
- Hovedhandlingen er å be om et gratis utkast til nettsiden. Ingen konkrete
  priser eller kostnadsløfter for selve nettsiden publiseres.
- Målet er færre løpende vedlikeholdspunkter. Ingen løsning skal beskrives som
  helt uten sikkerhetsrisiko.
- Løsningen skal være responsiv, semantisk og brukbar med tastatur og
  hjelpemidler.
- Nye funksjoner og innhold må passe Hugo/Tailwind-oppsettet og den statiske
  publiseringen.

## Brand Commitments

- Navnet er Balevik IT & Service.
- Eksisterende innhold bruker norsk bokmål, kortfattet språk og en direkte
  kontaktinvitasjon.
- Stemmen er eierens egen: kort og direkte, uten salgsspråk eller
  prosjektjargon. Gjenbruk etablerte vendinger som «så lager vi et gratis
  utkast», «så finner vi en dekkende løsning», «etter behov» og «uten
  mellomledd» der de passer; ikke bytt dem ut med synonymer i forbifarten.
- Kontaktinformasjon og organisasjonsnummer skal hentes fra nettstedets
  konfigurasjon, ikke kopieres inn flere steder.
- Brukeren har fastsatt teknisk svart-hvitt hero-bilde med transparent blå
  overlay som visuell retning for heroen.

## Evidence on Hand

- Kundeoversikten med korte omtaler og bekreftede nettsidelenker finnes i
  `content/referanser.md`.
- Spørsmål og svar finnes i `content/tjenester.md`, og personvernerklæringen
  finnes i `content/personvern.md`.
- E-post, telefon, organisasjonsnummer og firmaets adresse finnes i
  `hugo.toml`.
- Hero-bildet finnes lokalt i `assets/images/hero-technology.jpg`.
- Det finnes ingen bekreftede testimonials, resultatmålinger eller andre
  bevis som fremtidig arbeid kan dikte opp.

## Product Principles

Bruk temaets `writing-content.md` for alt leservendt innhold. Hver seksjon
har én oppgave: tilbudet forklarer leveransen, referansene viser faktisk arbeid,
fremgangsmåten leder frem til lansering, drift forklarer valgene etterpå,
og FAQ avklarer kostnader, redigering og statiske nettsider.


1. Gjør første steg enkelt og omfanget forståelig.
2. Hjelp besøkeren å forstå tilbudet og ta kontakt uten unødvendige valg.
3. Velg den minste tekniske løsningen som dekker behovet.
4. Bygg løsninger som er lette å drifte og utvide.
5. Ikke presiser geografisk dekning. Bruk bare bekreftede kunder, erfaringer,
   priser og resultater.

## Accessibility & Inclusion

- Innhold og handlinger skal fungere på mobil, nettbrett og PC.
- Semantisk HTML, tydelig tastaturfokus og lesbar kontrast skal bevares når
  nye seksjoner eller komponenter legges til.
- Viktig informasjon skal ikke kommuniseres gjennom farge eller bilde alene.
