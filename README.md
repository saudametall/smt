# SMT – Monolitt 0.14

Åpne `index.html` i nettleseren. Ingen installasjon, byggetrinn eller eksterne biblioteker.

- `index.html`: tekster, medlemskap og sidestruktur.
- `styles.css`: design; farger øverst i `:root`.
- `script.js`: navigasjon, datoer, arrangementsvisning og arkiv.
- `analytics.js`: valgfri besøksstatistikk, av som standard.
- `data/heimfall.js`: festivalårganger, program, plakat og manuell arkivering.
- `data/band.js`: bandnavn, beskrivelser og musikktjenester i visningsrekkefølge.
- `data/arrangementer.js`: all arrangementsinformasjon. Én oppføring per arrangement.
- `assets/`: logoer, konsertfoto og T-skjortemockup (fra innsendt PDF).

## Oppdatere arrangementer
Åpne `data/arrangementer.js`. Oppdater en eksisterende oppføring, eller legg til et nytt objekt mellom `[` og `]`. Skill objektene med komma. Eksempel (kun illustrasjon, ikke lagt inn på nettsiden):

```js
{
  "id": "nytt-arrangement-2027",
  "title": "Navn på arrangement",
  "date": "2027-02-20",
  "time": "19:00",
  "venue": "Sted",
  "summary": "Kort tekst på forsiden.",
  "description": "Lengre arrangementsbeskrivelse."
}
```

Bruk en unik `id`, dato på formatet ÅÅÅÅ-MM-DD og tid på formatet TT:MM. `lineup`, `registration`, `lead`, `lineupNote`, `sections` og `endDate` er valgfrie. `endDate` angir siste dag ved flerdagersarrangement eller arrangement som skal regnes som pågående etter midnatt. Hvis ingen `endDate` er angitt, brukes `date`. Se julebordet som eksempel på utfyllende data. `sections` er en valgfri liste med objekter med `title` og `text`, for eksempel en bandomtale i arkivet. Forsiden viser neste arrangement; Arrangement viser alle kommende; Arkiv viser tidligere arrangementer, nyeste først, gruppert etter årstall. Arrangementene er sammenfoldet som standard, med dato til venstre og utvidbare detaljer. Ved midnatt norsk tid etter siste arrangementsdag flyttes visningen automatisk til arkivet. Det skjer ved besøk/oppdatering, og i åpne faner sjekkes datoen hvert 30. sekund. Ingen fil flyttes eller slettes. Påmeldingsinformasjon slutter å være aktiv etter fristen. Datafilen er JavaScript (med JSON-lignende innhold) slik at lokal åpning fungerer uten en server eller `fetch`.

## GitHub Pages
Pakk ut ZIP-filen og legg innholdet i roten av GitHub-repositoriet. Under Settings → Pages velger du Deploy from a branch, `main` og `/ (root)`.

## Før publisering
Bekreft årstall for julebord, albumslipp og bestillingsfrist (antatt 2026), medlemsvilkår og bilderettigheter. Kontaktadressen er lagt inn; lenker til sosiale medier er ikke lagt inn. Manuell e-postpåmelding er tilgjengelig; SMT må håndtere inn- og utmeldinger privat. Nettstedet håndterer ikke betaling eller personopplysninger; vurder trygg håndtering av allergiopplysninger før publisering.

## Snarveier og band
Forsiden har snarveier til hovedsidene. Undersidene har ingen krysslenker til andre innholdssider; bruk hovedmenyen. Bandlisten oppdateres i `data/band.js`. Bandnavn i arrangementsdata vises som vanlig tekst, uten lenker.


## Bilder og video i arkivet (06)

Start gjerne med 1–2 bilder per arrangement, JPEG/WebP, ca. 200–500 KB hver og maks 1600–2000 piksler på lengste side. Behold originalene separat. Det er ingen grense i koden på antall bilder.

1. Opprett en mappe under `assets/arrangementer/` med nøyaktig samme navn som arrangementets `id` (for Hoggormr: `hoggormr-debutalbum-2026`).
2. Legg mediefilene i mappen. Bruk gjerne korte filnavn uten mellomrom.
3. Legg til feltet `media` i arrangementets objekt i `data/arrangementer.js`. Husk komma mellom feltene.

```js
"media": [
  { "type": "image", "src": "bilde-01.jpg", "alt": "Beskriv motivet kort", "caption": "Valgfri bildetekst", "credit": "Fotografens navn" },
  { "type": "image", "src": "bilde-02.jpg", "alt": "Beskriv motivet kort" }
]
```

`alt`, `caption` og `credit` er valgfrie (bruk helst beskrivende alt-tekst). Bilder/videoer vises bare i arkivet og lastes når arrangementet åpnes. Klikk på bilder for større visning; piltaster, berøring og Escape støttes. Stående og liggende medier vises uten beskjæring. Galleriet vises ikke dersom `media` mangler eller er tomt.

Ved behov kan du legge til følgende elementer i samme liste:

```js
{ "type": "video", "src": "klipp.mp4", "caption": "Konsertklipp", "poster": "forhandsvisning.jpg" }
{ "type": "youtube", "videoId": "VIDEO_ID", "caption": "Konsertvideo", "orientation": "portrait" }
```

Eksemplene over er alternative listeelementer; skill dem med komma. MP4 med H.264/AAC anbefales for kompatibilitet. `poster` er valgfritt. YouTube-ID må være den faktiske ID-en på 11 tegn, ikke hele URL-en. `orientation` kan utelates for liggende video. YouTube lastes først ved klikk, og har også en ekstern lenke. Ekstern avspilling kan kreve publisert nettsted og tillatelse fra videoinnehaver. Ingen automatisk avspilling av lokale videoer. Avspilling stoppes når arrangementet lukkes eller du går til en annen side.

Det er ikke lagt inn ekte arrangementsbilder ennå. Bruk kildefilene til videre redigering; den selvstendige HTML-filen er en øyeblikkskopi for testing. En separat galleridemonstrasjon inneholder kun tydelig merkede tekniske testmedier og skal ikke publiseres.

## Besøksstatistikk (07)

Statistikk er **deaktivert**. Ingen statistikkforespørsler sendes i denne versjonen. Når nettstedet er publisert og personvern er avklart:

1. Opprett en konto på https://www.goatcounter.com/ og hold kontrollpanelet privat.
2. Åpne `analytics.js`. Sett `siteCode` til den faktiske GoatCounter-koden (delen foran `.goatcounter.com`) og `publishedUrl` til nøyaktig HTTPS-adresse til nettstedets rot (inkludert eventuell GitHub-repositoriemappe og avsluttende `/`). Sett `enabled: true` først når alt er klart.
3. Under GoatCounter Settings / Data collection: behold bare nødvendig statistikk, slå av innsamling av individuelle sidevisninger, nettleser, system, geografi, språk, skjermstørrelse og henvisningsinformasjon der valgene finnes. Behold Sessions for besøk per side, eller slå av Sessions dersom hver sidevisning skal telles. Informer om verktøyet i personvernerklæringen og avklar samtykkekrav før aktivering.
4. Test publisert nettsted og kontroller at de åtte sidene dukker opp i kontrollpanelet. Ingen hemmelige nøkler eller passord skal legges i kildekoden.

Kun faste sidenavn (/hjem, /om, /arrangement, /heimfall, /arkiv, /saudaband, /medlemskap, /kontakt) sendes ved første visning og faktisk sideskifte. Tilbake/frem fungerer også. Klikk på en allerede åpen side, arkivoppføringer, gallerier og andre enkeltklikk registreres ikke. Siden bruker det dokumenterte GET-endepunktet direkte: https://www.goatcounter.com/help/pixel. Det lastes ikke ekstern statistikk-JavaScript. Ingen informasjonskapsler, henvisningsadresse eller skjermstørrelse sendes av denne koden; tjenesten mottar vanlige nettverksopplysninger som IP og nettleserheader. Se https://www.goatcounter.com/help/privacy. GoatCounter kan filtrere eller slå sammen besøk i kontrollpanelet: https://www.goatcounter.com/help/sessions. Direkte pikselintegrasjon kan gi mindre presis botfiltrering enn standardintegrasjonen.

Lokal filåpning, localhost og andre adresser enn konfigurert produksjonsadresse telles ikke. DNT og GPC respekteres. Nettlesere kan blokkere statistikk, så tallene vil ikke nødvendigvis dekke alle besøk. Statistikken er ikke nødvendig for at nettstedet skal fungere.

## Saudaband (09)

Rediger `data/band.js` for å legge til eller endre et band. Rekkefølgen i filen brukes direkte; `historical: true` plasserer bandet i historisk seksjon. `description`, `spotify`, `bandcamp`, `youtube` og `logo` er valgfrie. Bruk direkte artist-, album- eller kanallenker, ikke søkelenker. Uten lenke vises ingen knapp. `lang: "en"` kan brukes for engelsk beskrivelse. Ved senere logotillegg legger du filen i `assets/` og angir f.eks. `logo: "assets/bratsverk.png"`. Ingen bandlogoer vises i 09. Musikklenker åpnes i en ny fane og ingen musikkspillere lastes inn automatisk.

Hoggormrs Bandcamp-albumlenke er funnet i en ekstern omtale; direkte sidevisning kunne ikke bekreftes. Spotify-lenkene for Hoggormr og Grillfeast samt YouTube-kanalene for Ulvhedner, Blodørn og Bråtsverk er oppgitt av SMT. Spotify for Drylar er oppgitt av SMT; Bandcamp for Bråtsverk er fortsatt utelatt.

## Heimfall Metallfestival (12)

Festivalen redigeres i `data/heimfall.js`. Hver årgang har én oppføring i `editions`. `activeYear: 2027` viser 2027 på festivalsiden, også etter at festivalen er avholdt. Billettknappen skjules etter sluttdatoen. Alle andre årganger vises i det ordinære arkivet, gruppert etter år og dato sammen med øvrige arrangementer. De arkiveres ikke automatisk etter dato. Sett `activeYear: null` for å arkivere alle; festivalsiden viser da en kort melding om at informasjon om neste festival kommer. Når ny årgang er klar, legg inn dens oppføring og sett `activeYear` til den nye årgangen. Ingen kopiering eller flytting av innhold. Ikke legg samme festival inn i `data/arrangementer.js`.

2025 og 2026 er lagt inn i `editions` med oppgitte programmer og plakater. Nye årganger legges til på samme måte, med egen `id`, `year`, `title`, `date` og `endDate` (ISO-dato), samt valgfrie `venue`, `lead`, `days`, `daytime`, `poster`, `prices`, `ticketNote`, `guests` og `media`. Se 2027-oppføringen som mal. Ikke legg inn oppdiktede datoer. Arkivvisningen har ingen aktiv billettlenke eller plakatplassholder.

Plakat: legg filen f.eks. i `assets/heimfall-2027.jpg` og sett `poster: "assets/heimfall-2027.jpg"` i årgangen. Oppvarming på lørdag ligger i `daytime`, og klokkeslett (`time`) og sted (`venue`) kan fylles inn senere. Medier i arkivet bruker samme `media`-struktur og arrangementsmappe som ellers, med festivalens egen ID (f.eks. `assets/arrangementer/heimfall-2027/`).

2025- og 2026-plakatene ligger i `assets/heimfall-2025.jpg` og `assets/heimfall-2026.jpg` og kan åpnes i bildevinduet. Rune Klimek er spesialgjest i 2026 uten angitt dag. Takras står i lørdagens program slik det er oppgitt. Historiske tekster er språkjustert til bokmål.

## Planlagte utvidelser etter første publisering
- Bestilling av SMT-patch.
- Bestilling av Bråtsverk + SMT T-skjorte. Pris, størrelser, bilder og betalingsmåte avklares før publisering av tilbudene.


## Manuell e-postliste (0.14)
På- og avmelding ligger under Kontakt, med snarvei fra forsiden. Knappene åpner en ferdig e-postmelding; ingen adresser registreres automatisk. Oppbevar påmeldingsmeldinger som dokumentasjon på samtykke, og før en privat mottakerliste med begrenset tilgang. Send meldinger med mottakerne i blindkopi (BCC), og oppgi hvordan man melder seg av i hver utsending. Fjern avmeldte fra mottakerlisten før neste utsending. Ikke legg mottakerlisten, medlemsregister eller samtykkedokumentasjon på GitHub. Avklar informasjon om behandling, lagring og rettigheter før publisering.
