---
name: Balevik IT & Service
description: Enkle nettsider for bedrifter i Vestland.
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
    fontSize: "clamp(1.875rem, 4vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.25rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.625
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.1em"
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
- Inter med moderate vekter og balanserte overskrifter
- flate overflater med konsistente 1px kanter; skygge bare som respons på hover
- tydelig responsiv rytme fremfor dekorativ kompleksitet

## Colors

Paletten er monokrom med én kjølig blå aksent. Primærblå brukes sparsomt på
handlinger, lenker, fokus og strukturelle detaljer.

### Primary

- **Fjordblå** (`oklch(44% 0.11 244)`): Primær handling, overskrifter, lenker,
  fokus og heroens underliggende flate.
- **Fjordtint** (`#e4eef4`, lag 2): Bakgrunn på annenhver seksjon og på
  innholdsboksene, så seksjonene skilles uten linjer. Kanter på kort og FAQ
  bruker fjordblå ved 15–20 %, og innholdsboksene fortsatt `bg-primary/2`.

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
- `surface = '#e4eef4'` — lag 2, fjordtint `hsl(202 42% 93%)` på annenhver
  seksjon og innholdsbokser, brukt som `bg-surface text-on-surface`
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

`font_body` og `font_heading` er ikke satt: nettstedet har ingen egen
fonttoken, og systemfonten gjelder uendret.

Fargebehovene utenfor de fire rollene ligger som før i Tailwind-utilities i
malene (`text-gray-700`, `border-primary/20`, `bg-primary/2` i
innholdsboksene) og som nettstedets egen primærfarge i
`assets/css/custom.css`.

Temaet maler `html` med dominant og setter målt forgrunnsfarge på `body` og
`h1`–`h6` (`#000000` på hvit og på fjordtint flate). Brødtekst og overskrifter
uten eksplisitt tekstfarge rendres derfor svart, mens flater med egen
tekstfarge (hero, footer) og eksplisitte tekstfarge-utilities beholder dagens
farger.

## Typography

**Display Font:** Inter (med system-ui, -apple-system, sans-serif fallback)

**Body Font:** Inter (med system-ui, -apple-system, sans-serif fallback)

**Character:** Typografien er saklig og luftig. Medium overskrifter gir
hierarki uten å bli tunge, mens brødtekst prioriterer lesbarhet og en rolig
linjehøyde.

### Hierarchy

- **Display** (500, 30/36/48px, 1.2): Hovedoverskrift i hero.
- **Headline** (500, 24/30/36px, 1.2): Seksjonsoverskrifter i fjordblå.
- **Title** (500, 18px, 1.625): FAQ-spørsmål og referansenavn.
- **Body** (400, 16px, 1.625): Svar og forklaringer. Støttetekst bruker 18px,
  og ledetekster i hero og «Hva vi jobber for» bruker 20–24px.
- **Label** (400, 14px, 0.1em, store bokstaver): Etiketter over kontaktdetaljer.
  Handlingstekst i knapper og kontaktlenker bruker vekt 600.

### Named Rules

**The Quiet Hierarchy Rule.** Bruk størrelse, vekt og luft for å skille nivåer.
Ikke legg til ekstra fonter, dekorativ tekst eller unødvendig fet skrift.

## Layout

Seksjoner går kant-til-kant og skifter mellom hvit og fjordtint, mens
`.container` samler innholdet ved maksimalt 1280px. Containeren har 16px
sidepadding og 48px vertikal padding som standard, 64px vertikal padding fra
1024px og 80px vertikal padding uten sidepadding fra 1536px. Heroen har 96px
vertikal padding fra 768px.

Innholdet er én sentrert kolonne på alle bredder, uten kolonnegrid. Tekst og
FAQ ligger i en smal kolonne (768px), kontaktkortet og referanselisten i en
smalere (672px). Mellom seksjonsoverskrift og
innhold er det 48–64px. Navigasjonen er 69px høy og scroller bort med siden
(ikke klebrig); `scroll-padding-top: 80px` ligger i temaet.

Siden er mobil-først. Hero-innhold, navigasjon, kontaktflater og lister skal
fortsatt ha tydelig rekkefølge og ingen horisontal overflow på små skjermer.

## Elevation & Depth

Systemet er flatt. Hierarkiet bæres av tonal lagdeling (hvite flater mot svak
fjordtint og mørk footer) og 1px kanter. Kontaktkortet har ingen skygge. Skygge
brukes bare på hover-løftet i hero-handlingen og på den faste Til-toppen-knappen.

### Shadow Vocabulary

- **Action lift** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`):
  Hover på hero-handlingen.
- **Floating control** (`0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`):
  Den faste Til-toppen-knappen.

### Named Rules

**The Flat-By-Default Rule.** Overflater skal være flate i hvile. Bruk skygge
bare for avgrensning eller som respons på hover, ikke som dekorasjon.

## Shapes

Hjørnene er moderat avrundet med 8px som standard og 4px for små tekstnære
elementer som lenker og fokusringer rundt FAQ-spørsmål. Grenser er vanligvis 1px og bruker
primærfargen som tint eller lys skifer. Den fikserte Til-toppen-knappen er den
eneste runde formen. Unngå store piller og mange forskjellige radier.

## Components

### Buttons

Knappene er tydelige, tekstbaserte handlinger med rolig overgang.

- **Shape:** Moderat avrundet (`8px`).
- **Hero (brukes på forsiden):** Hvit bakgrunn, fjordblå tekst (600, 16px) og
  `16px 32px` padding på mørk hero. Hover løfter handlingen 2px med Action
  lift. Fokus bruker hvit outline.
- **Primary (kun innholdssidemalene):** Fjordblå bakgrunn, hvit tekst og
  `16px 32px` padding. Hover bruker fjordblå ved 90 %.
- **Secondary (kun innholdssidemalene):** Transparent bakgrunn med 1px fjordblå
  kant ved 30 %.
- **Focus:** Tastaturfokus bruker 2px synlig outline med 2px offset i fjordblå.
  Globalt fallback i `custom.css` er 2px `currentColor` med 3px offset.

### Links

Lenker utenfor navigasjonen er fjordblå og skal kunne skilles fra vanlig tekst
uten at farge er eneste signal. Referanselenker har en vedvarende understrek
(4px offset, fjordblå ved 40 %, full styrke på hover). Kontaktlenker er 20px,
vekt 600, med minst 44px trykkflate.

### Cards / Containers

Kontaktkortet er det eneste kortet på forsiden.

- **Corner Style:** 8px radius.
- **Background:** Hvit på fjordtint-seksjonen.
- **Shadow Strategy:** Ingen skygge; 1px kant avgrenser kortet.
- **Border:** 1px fjordblå ved 20 %; innvendige skillelinjer har samme farge.
- **Internal Padding:** `32px` på mobil og `48px` fra 768px. Innholdet er
  sentrert.

### FAQ

FAQ er en liste med `<details>`-rader uten kortramme. Raden har 1px skillelinjer
i fjordblå ved 15 % over, mellom og under radene og 24px vertikal padding.
Spørsmålet står til venstre (Title), og et fjordblått `+` til høyre roterer 45°
når raden er åpen. Svaret er 16px i dempet skifer og begrenset til lesbar
linjelengde.

### Navigation

Navigasjonen kommer fra temaet: en hvit 69px-flate med diskret bunnkant som
scroller bort med siden. Lenkene bruker 16px tekst, 8px gap og 44px høyde. Under
1024px erstattes de av en 44×44px ikonknapp med `aria-label` «Åpne hovedmeny»
(«Lukk hovedmeny» når den er åpen) og `aria-expanded`; menyen foldes ut under
navigasjonsraden. Menyen er brukbar uten JavaScript: uten skript står lenkene
synlige og knappen er skjult.

### Hero

Heroen bruker en mørk primærflate med lokal svart-hvitt-teknologi som dekker
hele flaten. Bildet har gråtone, økt kontrast og redusert opacity, med en transparent
fjordblå overlay over bildet. Tekst og hovedhandling ligger i et sentrert,
begrenset innholdsområde med lik luft over og under.

### Footer

Footeren kommer fra temaet: en mørk skiferflate (`#111827`) med hvit tittel og
venstrejustert kontaktinformasjon i hvitt med understrekede lenker.
Kontaktlinjene (e-post, telefon, org.nr.) har ikoner i samme flatefarge som
teksten, og krediteringen «Nettside levert av Balevik IT» står nederst ved siden
av opphavsretten. Nettstedet har ingen `[params.footer]`, så temaets
standardkolonne med kontaktinformasjon gjelder.

### Til toppen

En fast, rund fjordblå knapp nederst til høyre med hvit pil, 12px padding og
Floating control-skygge. Den vises først etter litt scrolling.

## Do's and Don'ts

### Do:

- **Do** bruk `--color-primary` som eneste merkevareaksent.
- **Do** bruk Tailwind utilities og eksisterende container-/spacing-mønstre.
- **Do** hold én tydelig primærhandling per seksjon.
- **Do** behold 1px grenser, moderate radier og synlig tastaturfokus.
- **Do** la hero-bildet være teknisk, svart-hvitt og blåtonet av overlayen.
- **Do** skille lenker fra vanlig tekst med mer enn farge, for eksempel en
  vedvarende understrek.

### Don't:

- **Don't** introduser nye fargepaletter, gradienter eller tunge skygger uten
  en konkret funksjon.
- **Don't** bruk `font-bold` eller legg til en ny fontfamilie.
- **Don't** bruk mange piller, tykke sidekanter eller dekorkort.
- **Don't** la nye elementer gi horisontal overflow på mobil.
- **Don't** legg tilbake en offentlig prisside eller konkrete prisbeløp.
