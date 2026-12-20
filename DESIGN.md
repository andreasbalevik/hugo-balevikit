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
- Inter med tydelige, balanserte overskrifter
- åpne tekstkolonner, innrammede referanser og én fremhevet driftsflate
- tydelig responsiv rytme fremfor dekorativ kompleksitet

Palettverdiene står i `[params.design]` i `hugo.toml` og `--color-primary` i
`assets/css/custom.css`. Temaet eier tekstroller, container, kontrastregler og
felles komponentmål. Se [temaets designprinsipper](themes/balevikit-tailwindcss-hugo-theme/DESIGN.md).

## Colors

Paletten er monokrom med én kjølig blå aksent. Primærblå brukes sparsomt på
handlinger, lenker, fokus og strukturelle detaljer.

Fjordtint skiller utvalgte seksjoner fra hvite naboflater. Seksjonene på en
side skal veksle mellom hvit og tint; to like flater ved siden av hverandre
visker ut skillet. Kontaktskjemaet står på hvit flate og trenger derfor
tydelige feltkanter. Kanter på kort, lister og FAQ bruker en svak fjordblå
tint.

### Named Rules

**The Fjord Accent Rule.** Bruk fjordblå som eneste strukturelle aksent. Nye
visuelle farger må ha en funksjonell grunn og skal ikke bli en ny merkevarefarge.

## Typography

Nettstedet arver temaets Inter og tekstroller. Bruk
[temaets typografiregler](themes/balevikit-tailwindcss-hugo-theme/DESIGN.md).
Kompakte tilbudstitler og korttitler beholder sin visuelle rolle uavhengig av
semantisk nivå. Overskriftene beholder semantisk HTML-nivå. Lange tekstblokker
holdes i en lesbar kolonne. Nettstedet har ingen lokal skrifttype, skala eller
standardvekt; `assets/css/custom.css` beholder merkevarefarge og øvrige
stedsspesifikke stiler.

### Named Rules

**The Quiet Hierarchy Rule.** Bruk størrelse, vekt og luft for å skille nivåer.
Ikke legg til ekstra fonter, dekorativ tekst eller unødvendig fet skrift.
FAQ og fremhevede lenker kan bruke eksplisitt vekt.

## Layout

Seksjoner går kant-til-kant med hovedsakelig hvitt og utvalgte fjordtint-flater.
Header, innhold og footer deler temaets container og sideinnrykk.

Vanlige seksjoner bruker temaets `components/section.html` med `md`-luft.
Driftsflaten og den avsluttende kontaktflaten på tjenestesiden bruker `sm`,
fordi de allerede har innvendig luft. Heroen og den innfelte FAQ-seksjonen i
innholdssider beholder sine egne rammer.

Seksjonsinnhold, rammer og grid fyller containerens tilgjengelige bredde.
Overskriftene er sentrert, og brødteksten er venstrejustert. Forsiden har to
kort med lenker til tjenester og referanser, fulgt av kontakt. På tjenestesiden
står tilbudene i to kort fra nettbrettbredde. Funksjonene står som en liste i
én kolonne: tittel til venstre, tekst til høyre fra smal skjerm, med hårfine
skillelinjer. Prosessen har fire trinn som stables på mobil og står side om
side på bred skjerm. Over hvert trinn står en enkel strektegning, og på bred
skjerm binder en hårfin strek med pil tegningene sammen. Driftsvalget er én
blå flate med to alternativer, fulgt av FAQ.

Referansesiden ligger på fjordtint og viser prosjektflater i to kolonner.
Skjermbildene bruker temaets responsive bildekomponent, med prosjektets adresse
i en stille linje over. Kort for løsninger som ikke kan besøkes offentlig, får
en statusmerkelapp. Avviklede løsninger står i en egen gruppe som mindre kort
uten bilde. Kontaktskjemaet er venstrejustert; navn og e-post står side om
side fra nettbrettbredde.
På mobil stables innholdet i leserekkefølge. Lange tekstblokker i `prose`
har en sentrert lesekolonne, mens bilder kan fylle kolonnen.
Navigasjonen scroller bort med siden.

Siden er mobil-først. Hero-innhold, navigasjon, kontaktflater og lister skal
fortsatt ha tydelig rekkefølge og ingen horisontal overflow på små skjermer.

## Elevation & Depth

Hierarkiet bæres av tonal lagdeling (hvite flater mot svak fjordtint, blå
driftsflate og mørk footer), tynne kanter og innholdsrelevante Heroicons.
Driftsflaten har en diskret gradient mellom nettstedets blå fargetoner.
Kontaktkortet har ingen skygge. Hover og fokus endrer ikke elementenes posisjon.
Den faste Til-toppen-knappen har en avgrensende skygge.

### Named Rules

**The Flat-By-Default Rule.** Overflater skal være flate i hvile. Bruk skygge
bare for avgrensning eller som respons på hover, ikke som dekorasjon.

**The One Motion Rule.** Streken som binder prosesstrinnene sammen er sidens
eneste bevegelse. Den tegnes når nettleseren støtter scroll-styrt animasjon og
brukeren ikke har bedt om mindre bevegelse; ellers står den ferdig tegnet.
Nye seksjoner skal ikke få egne innlastings- eller scroll-animasjoner.

## Shapes

Hjørnene er moderat avrundet. Små tekstnære elementer som lenker og
fokusringer rundt FAQ-spørsmål kan være litt skarpere. Grenser er tynne og
bruker primærfargen som tint eller lys skifer. Den fikserte Til-toppen-knappen
er den eneste runde formen. Unngå store piller og mange forskjellige radier.

## Ikoner

Bruk temaets `components/icon.html`; ikke kopier SVG-markup eller last
eksterne ikonbiblioteker i seksjonene.
Heroicons Outline markerer nettside og funksjonalitet i tilbudet,
hostingalternativene og handlinger. Ikonene arver tekstfargen, er skjult for
hjelpemidler og supplerer synlige tekstetiketter. Prosessens nummerering
beholdes; FAQ og skjema får ikke dekorative innholdsikoner.

## Components

### Buttons

Knappene er tydelige, tekstbaserte handlinger med rolig overgang.

- **Hero (brukes på forsiden):** Hvit bakgrunn og fjordblå tekst på mørk hero.
  Hover bruker en lys fjordtint uten løft. Fokus bruker hvit outline.
- **Primary (kun innholdssidemalene):** Fjordblå bakgrunn og hvit tekst.
- **Secondary (kun innholdssidemalene):** Transparent bakgrunn med tynn
  fjordblå kant.
- **Focus:** Tastaturfokus skal være synlig mot flaten knappen står på.

### Links

Lenker utenfor navigasjonen er fjordblå og skal kunne skilles fra vanlig tekst
uten at farge er eneste signal. Referanselenker har en vedvarende understrek.
Lenken «Ta kontakt» i footeren følger brødtekststørrelsen og har stor nok
trykkflate.

### Cards / Containers

Forsidens oversikt og tjenestesidens tilbud står i kort med hvit flate og tynn
ramme; prosessen bruker åpne kolonner uten ramme. Referansesiden bruker
prosjektflater. Eierskap og driftsvalg har én sammenhengende blå flate, mens
FAQ står i en fullbredderamme.

Kort har hvit flate på fjordtint-seksjonen, ingen skygge og en tynn fjordblå
kant. Innvendige skillelinjer har samme farge. Skjemainnholdet er
venstrejustert.

### Modulliste

Oppramsingen av moduler er en liste, ikke kort: hver rad har tittel i
fjordblå og én setning forklaring, skilt med tynne linjer. Listen står i én
kolonne på mobil og med tittelkolonne fra smal skjerm. Linjelengden holdes
lesbar. Under listen står en kort invitasjon med en tekstlenke og pil-ikon,
ikke en knapp.

### Prosess-tegninger

De fire trinnene har hver sin strektegning: løs skisse med stiplet strek, så
en rett ramme, så samme ramme med innhold, og til slutt et ferdig
nettleservindu med vindusramme, tre prikker, adressefelt og fjordblå
fyllinger. Bare det siste trinnet har ramme rundt seg. Streken er kulltekst i
lav styrke, fyllinger i svak fjordblå, og tegningene skalerer med kolonnen.
De er dekorative. Mellom tegningene står en strek med pil, bare på bred
skjerm, i svak fjordblå.

### FAQ

FAQ er en liste med `<details>`-rader i én fullbredderamme. Raden har tynne
skillelinjer over, mellom og under radene. Hele spørsmålsraden er klikkbar.
Spørsmålet står til venstre, og et fjordblått `+` til høyre roterer når raden
er åpen. Svaret bruker temaets brødtekst og er begrenset til lesbar
linjelengde.

### Navigation

Navigasjonen kommer fra temaet: en hvit flate med diskret bunnkant som
scroller bort med siden. Lenkene bruker temaets standard typografi og
trykkflater. På bred skjerm står primærhandlingen «Ta kontakt» til høyre som
fjordblå fylt knapp med post-ikon, og den går til kontaktskjemaet. Den er
konfigurert i `params.header` og skjules på smalere skjerm, der heroen bærer
hovedhandlingen. På smal skjerm erstattes lenkene av en ikonknapp med
`aria-label` «Åpne hovedmeny» («Lukk hovedmeny» når den er åpen) og
`aria-expanded`; menyen foldes ut under navigasjonsraden. Menyen er brukbar
uten JavaScript: uten skript står lenkene synlige og knappen er skjult.

### Hero

Heroen bruker en mørk primærflate med lokal svart-hvitt-teknologi som dekker
hele flaten. Bildet har gråtone, økt kontrast og redusert opacity, med en
transparent fjordblå overlay over bildet. Tekst og hovedhandling ligger i et
sentrert, begrenset innholdsområde med lik luft over og under.

### Footer

Footeren bruker temaets felles typografi og mørke skiferflate. De tre
kolonnene stables på smal skjerm: «Kontakt oss» (kort oppfordring og lenken
«Ta kontakt» til skjemaet), «Snarveier» (lenker til tjenester, referanser og
spørsmål) og «Om oss» (organisasjonsnummer og sted). Under kolonnene ligger
lenken til personvernerklæringen, opphavsrett og leverandørkreditering.
E-post og telefon vises ikke i footeren.

### Til toppen

En fast, rund fjordblå lenke nederst til høyre med lokal hvit pil. Den går til
starten av hovedinnholdet og flytter tastaturfokus dit. Med JavaScript vises
den etter litt scrolling og beholdes så lenge den har fokus. Uten JavaScript
er lenken synlig og fungerer fortsatt. Fokus vises med hvit outline inni den
blå flaten.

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

- **Do** bruk fjordblå som eneste merkevareaksent.
- **Do** bruk Tailwind utilities og eksisterende container-/spacing-mønstre.
- **Do** hold én tydelig primærhandling per seksjon.
- **Do** behold tynne grenser, moderate radier og synlig tastaturfokus.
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
