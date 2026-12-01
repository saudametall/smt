# SMT nettside

Oppdatert 1. desember 2026.

Publisert nettside: https://saudametall.github.io/smt/  
Repositorium: https://github.com/saudametall/smt

- `index.html`: tekster, medlemskap og sidestruktur.
- `personvern.html`: personvernerklæring, lenket fra bunnteksten.
- `styles.css`: design; farger øverst i `:root`.
- `script.js`: navigasjon, datoer, arrangementsvisning og arkiv.
- `analytics.js`: valgfri besøksstatistikk, av som standard.
- `data/heimfall.js`: festivalårganger, program, plakat og manuell arkivering.
- `data/band.js`: bandnavn, beskrivelser og musikktjenester i visningsrekkefølge.
- `data/arrangementer.js`: all arrangementsinformasjon. Én oppføring per arrangement.
- `assets/`: logoer, konsertfoto og produktbilder, festivalplakater og arrangementsmedier.

## Videre vedlikehold

- Legg inn arrangementsbilder bakover i tid.
- Arbeid med søkemotorsynlighet (SEO).
- Besøksstatistikk er satt på pause. 


## Oppskrift: Legge til et nytt arrangement

### 1. Åpne arrangementsfilen

Åpne `data/arrangementer.js` på GitHub og klikk på blyanten for å redigere.

### 2. Legg til arrangementet

Gå helt nederst i filen og lim inn følgende kode etter eksisterende kode:

```js
window.SMT_ARRANGEMENTER.push({
    "id": "metallkveld-2027-02-20",
    "title": "Metallkveld",
    "date": "2027-02-20",
    "time": "19:00",
    "venue": "Navn på lokale",
    "summary": "Kort beskrivelse til forsiden.",
    "description": "Fullstendig beskrivelse av arrangementet."
});
```

### 3. Tilpass informasjonen

- `id`: Unikt navn uten mellomrom, gjerne med dato.
- `title`: Arrangementets navn.
- `date`: Dato (ÅÅÅÅ-MM-DD).
- `time`: Klokkeslett (TT:MM).
- `venue`: Arrangementssted.
- `summary`: Kort beskrivelse til forsiden.
- `description`: Utfyllende arrangementsbeskrivelse, inkludert eventuell pris og påmeldingsinformasjon.

Eksempelet over er fiktivt. Erstatt alle verdiene med faktiske opplysninger.

### 4. Lagre og kontroller

- Klikk på **Commit changes**.
- Kontroller forsiden og arrangementssiden etter publisering.
- Ved behov, oppdater nettleserens hurtigbuffer.

### 5. Automatisk visning og arkivering

- Forsiden viser neste kommende arrangement.
- Arrangementssiden viser alle kommende arrangementer.
- Etter arrangementsdatoen flyttes arrangementet automatisk til arkivet.
- Bilder og videoer kan legges til senere.

Ingen endringer i HTML, CSS eller andre JavaScript-filer er nødvendige.

