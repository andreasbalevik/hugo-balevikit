---
name: Balevik IT & Service
description: Enkle nettsider for bedrifter.
colors:
  primary: "oklch(44% 0.11 244)"
  neutral-bg: "#ffffff"
  neutral-dark: "#111827"
  neutral-body: "#1f2937"
  neutral-muted: "#374151"
  neutral-border: "#e5e7eb"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "2.375rem / 3.25rem"
    fontWeight: 500
    lineHeight: "1.12 / 1.1"
    letterSpacing: "-0.015em / -0.02em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.875rem / 2.375rem"
    fontWeight: 500
    lineHeight: "1.25 / 1.2"
    letterSpacing: "-0.005em / -0.01em"
  lead:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  action:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.5029rem"
    fontWeight: 600
    lineHeight: 1.3
  title:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.6
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "4px"
  md: "8px"
  full: "9999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "2rem"
  lg: "3rem"
  section: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "1rem 2rem"
  button-hero:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "1rem 2rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "1rem 2rem"
  card:
    backgroundColor: "{colors.neutral-bg}"
    rounded: "{rounded.md}"
    padding: "2rem"
  faq-item:
    textColor: "{colors.neutral-body}"
    typography: "{typography.title}"
    padding: "1.5rem 0"
  reference-link:
    textColor: "{colors.primary}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0"
  module-row:
    textColor: "{colors.primary}"
    typography: "{typography.title}"
    padding: "1.25rem 0"
  navigation:
    backgroundColor: "{colors.neutral-bg}"
    height: "69px"
---

# Design System: Balevik IT & Service

## Overview

**Creative North Star: "Det klare nordiske verkstedet"**

Dette er en arbeidsmetafor utledet fra den eksisterende nordiske,
funksjonelle utformingen og er ikke en ny visuell retning. Systemet skal føles
rolig, presist og lett å forstå. Hvit bakgrunn, en kjølig fjordblå aksent og
moderate overflater lar budskapet og neste steg være tydelige.

Komposisjonen bruker god luft, enkel geometri og få visuelle virkemidler.
Teknisk innhold kan få en tydeligere rolle gjennom den eksisterende
svart-hvitt-heroen med blå overlay, men resten av siden skal ikke konkurrere
med den.

**Key Characteristics:**

- kjølig fjordblå aksent mot hvite og mørke nøytraler
- Inter med middels tunge og balanserte overskrifter
- åpne tekstkolonner, innrammede referanser og én fremhevet driftsflate
- tydelig responsiv rytme fremfor dekorativ kompleksitet

## Colors

Paletten er monokrom med én kjølig blå aksent. Primærblå brukes sparsomt på
handlinger, lenker, fokus og strukturelle detaljer.

### Primary

- **Fjordblå** (`oklch(44% 0.11 244)`): Primær handling, overskrifter, lenker,
  fokus og heroens underliggende flate.
- **Fjordtint** (`#e4eef4`, lag 2): Bakgrunn på forsidens oversikt,
  presentasjonen av Andreas, funksjonslisten, referanser og FAQ, slik at de
  skilles fra de hvite naboseksjonene. Seksjonene på en side skal veksle mellom
  hvit og tint; to tintede eller to hvite seksjoner ved siden av hverandre
  visker ut skillet. Kontaktskjemaet står på hvit flate og bruker da full
  fjordblå på feltkantene (7,7:1) i stedet for 15–20 %, ellers forsvinner
  feltgrensene. Kanter på kort, lister og FAQ bruker fjordblå ved 15–20 %.

### Neutral

- **Hvit bakgrunn** (`#ffffff`): Seksjonsbakgrunn, kort og tekst på mørke flater.
- **Mørk fjordskifer** (`#1b2932`): Footerflate og tekst i navigasjonen på
  mørke flater.
- **Kulltekst** (`#1f2937`): Brødtekst og metadata med eksplisitt tekstfarge
  (`text-gray-700`/`text-gray-800`). Tekst uten eksplisitt tekstfarge får
  temaets målte forgrunnsfarge på dominant-flaten, se Designroller.
- **Dempet skifer** (`#374151`): Sekundær tekst og metadata.
- **Lys skiferkant** (`#e5e7eb`): Diskré grenser og skillelinjer. Navigasjonens
  bunnkant bruker 20 % av temaets forgrunnsfarge på dominant-flaten over hvit
  flate.

### Named Rules

**The Fjord Accent Rule.** Bruk fjordblå som eneste strukturelle aksent. Nye
visuelle farger må ha en funksjonell grunn og skal ikke bli en ny merkevarefarge.

### Designroller

Palettrollene (60–30–10) er deklarert i `hugo.toml` under `[params.design]`.
Temaet har seks valgfrie og uavhengige nøkler — `dominant`, `surface`,
`secondary`, `accent`, `font_body` og `font_heading` — og nettstedet bruker de
fire fargenøklene som lag:

- `dominant = '#ffffff'` — lag 1, hvit side- og headerflate
- `surface = '#e4eef4'` — lag 2, fjordtint `hsl(202 42% 93%)` på
  utvalgte seksjoner, brukt som `bg-surface text-on-surface`
- `secondary = '#1b2932'` — lag 3, mørk fjordskifer `hsl(203 30% 15%)` i footer
- `accent = '#00578a'` — lag 4, fjordblå primærfarge, samme farge som
  `oklch(44% 0.11 244)`

Temaet ber om en monokromatisk eller dempet analog palett rundt kundens
primærfarge. De tre kromatiske rollene ligger derfor på samme fargetone som
`accent`: målt til 202,2° (`accent`), 202,5° (`surface`) og 203,5°
(`secondary`). Spredningen er 1,3°, altså mindre enn ett kanalsteg i 8-bits
RGB — å snappe `surface` og `secondary` nøyaktig til `accent`-tonen gir samme
hex-verdi. `dominant` er akromatisk hvit fordi det er nettstedets faktiske
side- og headerflate. Ingen komplementær- eller triadefarge brukes på store
flater. Målte kontraster på den rendrede flaten:

| Par | Forhold |
| --- | --- |
| Brødtekst på dominant (`#000000` på `#ffffff`) | 21,0:1 |
| Brødtekst på surface (`#000000` på `#e4eef4`) | 17,8:1 |
| Tekst på secondary (`#ffffff` på `#1b2932`) | 14,9:1 |
| Accent mot hvit (`#00578a` på `#ffffff`) | 7,7:1 |
| Accent mot surface (`#00578a` på `#e4eef4`) | 6,5:1 |
| Surface mot dominant (`#e4eef4` mot `#ffffff`) | 1,2:1 (lagdeling, ikke tekstkontrast) |

`font_body` og `font_heading` er ikke satt: nettstedet bruker temaets selvhostede Inter. Paletten i `hugo.toml` beholdes; tekstfargen `#1f2c3d` brukes når den har minst 4,5:1 kontrast mot flaten. Ellers velger temaet svart eller hvitt. Hero og footer beholder egne tekstfarger.

## Typography

Temaet leverer Inter og navngitte typeroller. Nettstedet tilpasser rollene i `assets/css/custom.css`: overskrifter bruker vekt 500, vanlig tekst 400 og FAQ og handlinger 600. Størrelsene er i `rem` og følger nettleserens skriftstørrelse; brødtekstens linjehøyde er 1,6.

| Rolle | rem | Bruk |
| --- | --- | --- |
| Display | 2.375 / 3.25 | Hovedoverskrift, mobil / desktop |
| Headline | 1.875 / 2.375 | Seksjonsoverskrift, mobil / desktop |
| Underoverskrift | 1.625 | Underordnet overskrift |
| FAQ-spørsmål | 1.125 | Brødtekststørrelse med vekt 600 |
| Body | 1.125 | Brødtekst og skjemafelt |
| Body large | 1.25 | Hero- og sideingress |
| Label | 0.9383 / 1.0556 | Hjelpetekst / handlinger |

`prose` bruker de samme overskriftsrollene og 18px brødtekst på alle bredder ved 16px nettleserstandard. Tekstkolonnene er begrenset for lesbarhet.

### Named Rules

**The Quiet Hierarchy Rule.** Bruk størrelse, vekt og luft for å skille nivåer.
Ikke legg til ekstra fonter, dekorativ tekst eller unødvendig fet skrift.
Overskrifter holder vekt 500; FAQ og handlinger kan bruke 600.

## Layout

Seksjoner går kant-til-kant med hovedsakelig hvitt og utvalgte fjordtint-flater, mens
`.container` samler innholdet ved maksimalt 1280px. Temaets oppdaterte
container har 20px sidepadding og 48px vertikal padding som standard,
32px sidepadding og 64px vertikal padding fra 1024px, og 80px vertikal
padding fra 1536px. Header, innhold og footer deler samme innrykk. Heroen har 96px
vertikal padding fra 768px.

Seksjonsinnhold, rammer og grid fyller containerens tilgjengelige bredde.
Overskriftene er sentrert, og brødteksten er venstrejustert. Forsiden har to
kort med lenker til tjenester og referanser, fulgt av kontakt. På tjenestesiden
står tilbudene i to kort fra 768px. Funksjonene står som en liste i én kolonne:
tittel til venstre, tekst til høyre fra 640px, med hårfine skillelinjer.
Prosessen har fire trinn, én kolonne på mobil, to fra 768px og fire fra 1024px.
Over hvert trinn står en enkel strektegning, og fra 1024px binder en hårfin
strek med pil tegningene sammen. Driftsvalget er én blå flate med to
alternativer, fulgt av FAQ.

Referansesiden ligger på fjordtint og viser prosjektflater i to kolonner.
Skjermbildene bruker temaets responsive bildekomponent, med prosjektets adresse
i en stille linje over. Kort for løsninger som ikke kan besøkes offentlig, får
en statusmerkelapp. Avviklede løsninger står i en egen gruppe som mindre kort
i tre kolonner uten bilde. Kontaktskjemaet er venstrejustert; navn og e-post
står i to like kolonner fra 768px.
På mobil stables innholdet i leserekkefølge. Lange tekstblokker i `prose`
har en sentrert lesekolonne på maksimalt 768px, mens bilder kan fylle kolonnen.
Mellom seksjonsoverskrift og innhold er det vanligvis 40px. Navigasjonen er 69px høy og scroller bort med siden
(ikke klebrig); `scroll-padding-top: 80px` ligger i temaet.

Siden er mobil-først. Hero-innhold, navigasjon, kontaktflater og lister skal
fortsatt ha tydelig rekkefølge og ingen horisontal overflow på små skjermer.

## Elevation & Depth

Hierarkiet bæres av tonal lagdeling (hvite flater mot svak fjordtint, blå
driftsflate og mørk footer), 1px kanter og innholdsrelevante Heroicons.
Driftsflaten har en diskret gradient mellom nettstedets blå fargetoner.
Kontaktkortet har ingen skygge. Hover og fokus endrer ikke elementenes posisjon. Den faste
Til-toppen-knappen har en avgrensende skygge.

### Shadow Vocabulary

- **Floating control** (`0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`):
  Den faste Til-toppen-knappen.

### Named Rules

**The Flat-By-Default Rule.** Overflater skal være flate i hvile. Bruk skygge
bare for avgrensning eller som respons på hover, ikke som dekorasjon.

**The One Motion Rule.** Streken som binder prosesstrinnene sammen er sidens
eneste bevegelse. Den tegnes med `animation-timeline: view()` når nettleseren
støtter det og brukeren ikke har bedt om mindre bevegelse; ellers står den
ferdig tegnet. Nye seksjoner skal ikke få egne innlastings- eller
scroll-animasjoner.

## Shapes

Hjørnene er moderat avrundet med 8px som standard og 4px for små tekstnære
elementer som lenker og fokusringer rundt FAQ-spørsmål. Grenser er vanligvis 1px og bruker
primærfargen som tint eller lys skifer. Den fikserte Til-toppen-knappen er den
eneste runde formen. Unngå store piller og mange forskjellige radier.

## Ikoner

Bruk temaets `components/icon.html`; ikke kopier SVG-markup eller last
eksterne ikonbiblioteker i seksjonene.
Heroicons Outline markerer nettside og funksjonalitet i tilbudet (40px),
hostingalternativene (28px) og handlinger (20px). Ikonene arver tekstfargen,
er skjult for hjelpemidler og supplerer synlige tekstetiketter. Prosessens
nummerering beholdes; FAQ og skjema får ikke dekorative innholdsikoner.

## Components

### Buttons

Knappene er tydelige, tekstbaserte handlinger med rolig overgang.

- **Shape:** Moderat avrundet (`8px`).
- **Hero (brukes på forsiden):** Hvit bakgrunn, fjordblå tekst (600, 16px) og
  `16px 32px` padding på mørk hero. Hover bruker en lys fjordtint uten løft.
  Fokus bruker hvit outline.
- **Primary (kun innholdssidemalene):** Fjordblå bakgrunn, hvit tekst og
  `16px 32px` padding. Hover bruker fjordblå ved 90 %.
- **Secondary (kun innholdssidemalene):** Transparent bakgrunn med 1px fjordblå
  kant ved 30 %.
- **Focus:** Tastaturfokus bruker 2px synlig outline med 2px offset i fjordblå.
  Globalt fallback i `custom.css` er 2px `currentColor` med 3px offset.

### Links

Lenker utenfor navigasjonen er fjordblå og skal kunne skilles fra vanlig tekst
uten at farge er eneste signal. Referanselenker har en vedvarende understrek
(4px offset, fjordblå ved 40 %, full styrke på hover). Lenken «Ta kontakt» i
footeren følger brødtekststørrelsen med minst 44px trykkflate.

### Cards / Containers

Forsidens oversikt og tjenestesidens tilbud står i kort med hvit flate og 1px
ramme; prosessen bruker åpne kolonner uten ramme. Referansesiden bruker
prosjektflater. Eierskap og driftsvalg har én sammenhengende blå flate, mens
FAQ står i en fullbredderamme.

- **Corner Style:** 8px radius.
- **Background:** Hvit på fjordtint-seksjonen.
- **Shadow Strategy:** Ingen skygge; 1px kant avgrenser kortet.
- **Border:** 1px fjordblå ved 20 %; innvendige skillelinjer har samme farge.
- **Internal Padding:** Kontakt har `24px` på mobil, `32px` fra 640px og
  `48px` fra 768px. Skjemainnholdet er venstrejustert.

### Modulliste

Oppramsingen av moduler er en liste, ikke kort: hver rad har tittel i
fjordblå (Title) og én setning forklaring, skilt med 1px linjer i fjordblå ved
20 % over og under. Raden har 20px vertikal luft og står i én kolonne på mobil,
med `13rem` tittelkolonne og 32px gap fra 640px. Listen er begrenset til
`48rem` slik at linjelengden holder seg lesbar. Under listen står en kort
invitasjon med en tekstlenke og pil-ikon, ikke en knapp.

### Prosess-tegninger

De fire trinnene har hver sin strektegning i `viewBox="0 0 180 112"`: løs
skisse med stiplet strek, så en rett ramme, så samme ramme med innhold, og til
slutt et ferdig nettleservindu med vindusramme, tre prikker, adressefelt og
fjordblå fyllinger. Bare det siste trinnet har ramme rundt seg. Streken er
1,5px i kulltekst ved 32–38 %, fyllinger i fjordblå ved 10–12 %, og tegningene
skalerer med kolonnen (`w-full h-auto`). De er dekorative (`aria-hidden`).
Mellom tegningene står en 32px strek med pil, bare fra 1024px, i fjordblå ved
30 %.

### FAQ

FAQ er en liste med `<details>`-rader i én fullbredderamme. Raden har 1px skillelinjer
i fjordblå ved 15 % over, mellom og under radene. Hele spørsmålsraden, inkludert
24px vertikal padding, er klikkbar.
Spørsmålet står til venstre (Title), og et fjordblått `+` til høyre roterer 45°
når raden er åpen. Svaret bruker 18px brødtekst og er begrenset til lesbar
linjelengde.

### Navigation

Navigasjonen kommer fra temaet: en hvit flate med diskret bunnkant som
scroller bort med siden. Lenkene bruker `text-label-lg` (ca. 17px/24px,
vekt 600), 8px gap og minst 44px høyde. Fra 1024px står primærhandlingen
«Ta kontakt» til høyre: fjordblå fylt knapp, 44px høy, med post-ikon, og den
går til kontaktskjemaet. Den er konfigurert i `params.header` og skjules under
1024px, der heroen bærer hovedhandlingen. Under 1024px erstattes lenkene av en
44×44px ikonknapp med `aria-label` «Åpne hovedmeny»
(«Lukk hovedmeny» når den er åpen) og `aria-expanded`; menyen foldes ut under
navigasjonsraden. Menyen er brukbar uten JavaScript: uten skript står lenkene
synlige og knappen er skjult.

### Hero

Heroen bruker en mørk primærflate med lokal svart-hvitt-teknologi som dekker
hele flaten. Bildet har gråtone, økt kontrast og redusert opacity, med en transparent
fjordblå overlay over bildet. Tekst og hovedhandling ligger i et sentrert,
begrenset innholdsområde med lik luft over og under.

### Footer

Footeren bruker temaets mørke skiferflate (`#1b2932`) og tre kolonner som
stables under 1024px. Kolonneoverskriftene bruker temaets `title-lg`
(24px/1,35, vekt 600), brødteksten er 18px og lenkene er 18px med understrek
og minst 44px trykkflate. Kolonnene er «Kontakt oss» (kort oppfordring og
lenken «Ta kontakt» til skjemaet), «Snarveger» (lenker til tjenester, referanser og spørsmål) og
«Om oss» (organisasjonsnummer og sted). Under kolonnene ligger lenken til
personvernerklæringen, opphavsrett og leverandørkreditering i temaets
label-størrelse med vekt 400. E-post og telefon vises ikke i footeren.

### Til toppen

En fast, rund fjordblå lenke nederst til høyre med lokal hvit pil, 12px padding og
Floating control-skygge. Den går til starten av hovedinnholdet og flytter tastaturfokus dit.
Med JavaScript vises den etter litt scrolling og beholdes så lenge den har fokus.
Uten JavaScript er lenken synlig og fungerer fortsatt. Fokus vises med hvit outline inni den blå flaten.

## Innholdsprogresjon

Bruk temaets `writing-content.md`. Forsiden leder fra hovedbudskapet til
tjenester, referanser og kontakt. Tjenestesiden samler tilbud, funksjoner,
fremgangsmåte, drift og spørsmål; referansesiden viser prosjektene.
Personvernerklæringen og takkesiden ligger på egne sider. Visuelt veksler
nettstedet mellom kort, åpne kolonner, prosjektflater, nummererte steg
med tegninger, en liste med skillelinjer, en blå valgflate og et rolig skjema.
Variasjonen følger innholdets hensikt, og naboseksjoner skal aldri dele samme
flate uten at en ramme, en liste eller luft skiller dem.
Ikke legg til generiske stockbilder eller tomme kort for å fylle bredden.

## Do's and Don'ts

### Do:

- **Do** bruk `--color-primary` som eneste merkevareaksent.
- **Do** bruk Tailwind utilities og eksisterende container-/spacing-mønstre.
- **Do** hold én tydelig primærhandling per seksjon.
- **Do** behold 1px grenser, moderate radier og synlig tastaturfokus.
- **Do** la hero-bildet være teknisk, svart-hvitt og blåtonet av overlayen.
- **Do** skille lenker fra vanlig tekst med mer enn farge, for eksempel en
  vedvarende understrek.
- **Do** bruk kort når hvert punkt er et tilbud, og en liste med skillelinjer
  når punktene er en oppramsing.
- **Do** hold én bevegelse per side: streken i prosessen.

### Don't:

- **Don't** introduser nye fargepaletter, gradienter eller tunge skygger uten
  en konkret funksjon.
- **Don't** bruk `font-bold` eller legg til en ny fontfamilie.
- **Don't** bruk mange piller, tykke sidekanter eller dekorkort.
- **Don't** la nye elementer gi horisontal overflow på mobil.
- **Don't** legg tilbake en offentlig prisside eller konkrete prisbeløp.
- **Don't** legg til nye scroll- eller innlastingsanimasjoner, og **don't** la
  bakgrunnsfarger bli et automatisk annenhver-seksjon-mønster.
