// Oppdater arrangementer her. Datoer: ÅÅÅÅ-MM-DD. For flerdagersarrangement, legg til endDate.
// Fjern eller legg til valgfrie felt etter behov. Behold en unik id per arrangement.
// Valgfritt media-felt: se README. Filer legges i assets/arrangementer/<id>/.
window.SMT_ARRANGEMENTER = [
  {
    "id": "metalljulebord-2026",
    "title": "Metalljulebord: Kapellmester Solvang er tilbake",
    "date": "2026-12-18",
    "time": "19:00",
    "venue": "Alfred",
    "summary": "Fem band spiller på årets siste metallkveld",
    "lead": "Vi avslutter året med et RÅTT program!",
    "description": "Kapellmester Solvang med venner ringer året ut! Tradisjonen tro blir det musikalske innslag fra ulike deler av metallmiljøet vårt, levert med glimt i øya og nok kaos til at du kjenner at du lever.",
    "lineup": [
      {
        "name": "Bråtsverk",
        "description": "Husbandet til SMT. Grand finale med originalbesetningen."
      },
      {
        "name": "Vardeild",
        "description": "Historier om folk i ei bygd. Naturen ser på. Svartmetall. Scenedebut."
      },
      {
        "name": "Kauk",
        "description": "Slagget fra metallet. Scenedebut."
      },
      {
        "name": "Blodørn",
        "description": "Svartmetall. Bakkadalen, Sauda."
      },
      {
        "name": "Ulvhedner",
        "description": "Melodisk svartmetall inspirert av generasjoners slit på gårdene. Fjøsmetall."
      }
    ],
    "lineupNote": "… Og kanskje noe attåt!",
    "registration": {
      "deadline": "2026-12-15",
      "vipps": "956489",
      "prices": [
        {
          "label": "Medlemmer",
          "price": "250 kr"
        },
        {
          "label": "Ikke-medlemmer",
          "price": "350 kr"
        }
      ],
      "instructions": "Merk betalingen med navn og eventuelle allergier eller matpreferanser.",
      "menu": "I år holder vi menyen enkel og god: PIZZA!",
      "freeEntry": "Vil du ikke ha mat? Null problem! Det er helt gratis å stikke innom og få med seg konsertene!"
    }
  },
  {
    "id": "hoggormr-debutalbum-2026",
    "title": "Debutalbumslipp med Hoggormr",
    "date": "2026-11-20",
    "time": "19:30",
    "venue": "Alfred",
    "summary": "Hoggormr slipper debutalbumet «Ut av skygge inn i eld»!",
    "lead": "Hoggormr slipper debutalbumet «Ut av skygge inn i eld»! Det feirer vi selvsagt på metalkveld!",
    "description": "Det blir gjennomlytting av hele albumet og konsert. Vi gleder oss!",
    "sections": [
      {
        "title": "Om Hoggormr",
        "text": "Hoggormr ble dannet av Arild Hodne og Svein Terje Solvang, med intensjon om å spille gitarer i samme band. Det har de aldri gjort før. Musikkstilen er en form for kompromissløs black thrash metal, med tekster som omhandler skildringer av naturen i, og rundt Sauda. Med seg på laget har de Lisa Fløgstad på bass og Sindre Nordengen på trommer."
      }
    ]
  }
];
// Historiske arrangementer 2023–2024. Lim inn én gang nederst i data/arrangementer.js.
window.SMT_ARRANGEMENTER.push(...[
  {
    "id": "smt-forste-mote-2023",
    "title": "SMTs aller første møte",
    "date": "2023-12-16",
    "time": "",
    "venue": "Gamle Alfred",
    "description": "16 musikkglade deltakere samlet seg foran peisen på gamle Alfred. Sveinung ønsket velkommen og fortalte hvordan en T-skjorte med Black Sabbath-motiv hadde startet samtalen som førte til opprettelsen av lokallaget. Deltakerne diskuterte blant annet månedlige musikkvelder med roterende DJ-ansvar, film-, quiz- og jamkvelder, flere rockekonserter og familievennlige aktiviteter.",
    "lead": "SMTs første møte fant sted lørdag 16. desember.",
    "sections": [
      {
        "title": "Ulvhedner – Fjosmetall",
        "text": "Kveldens høydepunkt var en gjennomlytting av Ulvhedners ferske album «Fjosmetall». Musikerne fortalte om albumet, spilte et utvalg tunge gitarriff live og signerte platecover og andre bandeffekter."
      },
      {
        "title": "Kilde",
        "text": "Sammendrag av avisinnlegget «Rapport fra første møte i Sauda Metall- og Tungrocklag»."
      }
    ]
  },
  {
    "id": "norsk-tungrock-2024-01-26",
    "title": "Norsk tungrock på «nye» Alfred",
    "date": "2024-01-26",
    "time": "19:00–23:00",
    "venue": "Alfred, 2. etasje",
    "description": "Sauda Metall- og Tungrocklag vil i 2024 ha regelmessige tungrockkvelder på «nye» Alfred (2. etasje i Brynelokalene) den siste fredagen i hver måned. Vi håper at mange i Sauda tar turen innom disse fredagene for godt lag, rå musikk og litt «opplegg». Det blir servering av drikke og snacks. Vi spiller norsk tungrock hele kvelden, fra klassiske låter av Raga Rockers til Mayhems svartmetall. Sveinung og Espen innleder kvelden med informasjon om hva som er nytt siden forrige gang. Opprinnelig inngangspris: 25 kr (inntektene går til drift av lokallaget).",
    "lead": "SMTs andre metallkveld."
  },
  {
    "id": "metallica-2024-02-23",
    "title": "We're off to never-never land: Metallica-kveld",
    "date": "2024-02-23",
    "time": "19:00",
    "venue": "Alfred, 2. etasje",
    "description": "I år kan du åpne vinterferien med et smell. Sauda Metall- og Tungrocklag arrangerer nemlig Metallica-kveld! Alle påmeldte får Metallica-inspirerte småretter i løpet av kvelden og noe godt i glasset ved ankomst. Opprinnelig pris: 300 kr."
  },
  {
    "id": "smatroll-2024-03-16",
    "title": "Småtroll i Tungrockland",
    "date": "2024-03-16",
    "time": "15:00",
    "venue": "Alfred, kjelleren",
    "description": "Sauda Metall- og Tungrocklag har blitt utfordret til å lage et arrangement for barn i forbindelse med lokalmatfestivalen den 16. mars. Den utfordringen tar vi gjerne! Det blir aktiviteter og minikonsert for barn fra 3 til 10 år i kjelleren på Alfred. Kom for å ha det kjekt og høre «opprockede» versjoner av kjente barnesanger! Gratis inngang."
  },
  {
    "id": "klassisk-heavy-metal-2024-03-22",
    "title": "«Klassisk» heavy metal-kveld med quiz",
    "date": "2024-03-22",
    "time": "19:00–23:00",
    "venue": "Alfred, 2. etasje",
    "description": "Sauda Metall- og Tungrocklag åpnet årets vinterferie i Sauda, og gjør det samme med påskeferien! Tema denne gangen blir «klassisk» heavy metal (tenk: Black Sabbath, Judas Priest, Motörhead, Dio, Warlock, Bathory). Quiz blir det også! Alle påmeldte får noe mat i løpet av kvelden og noe godt i glasset ved ankomst. Opprinnelig pris: 300 kr."
  },
  {
    "id": "kvinner-i-tungrocken-2024-04-19",
    "title": "Metallkveld med tema «Kvinner i tungrocken»",
    "date": "2024-04-19",
    "time": "19:00",
    "venue": "Alfred, 2. etasje",
    "description": "Bli med på en avslappet kveld der vi utforsker og feirer kvinnenes rolle i heavy metal. Espen gir en uformell oversikt over kvinnelige tungrockikoner og temaene kvinnene tar med seg inn i metalsjangeren. Fra Heart til Arch Enemy og en hel del mellom der. En kveld for deg som er interessert i metal. Eller digger tøffe kvinner. Eller kvinnekamp. Eller alle tre! Åpent for alle."
  },
  {
    "id": "blodorn-release-2024-06-07",
    "title": "Blodørn release",
    "date": "2024-06-07",
    "time": "19:00",
    "venue": "Alfred",
    "description": "Den siste metallkvelden før sommeren byr på svartmetall formet i Bakkadalens dype skoger. Saudas egen Blodørn slipper nemlig ny plate: «Dødsjakt». Og gjett hvor du får høre den først? Yes – på Sauda Metall- og Tungrocklags neste kveld på Alfred! Låtskriveren i Blodørn, Arild Hodne, kommer for å fortelle om albumet. Han og Svein Terje Solvang drar også live-riff fra plata. Vil du varme opp allerede i kveld? Da kan du for eksempel begynne med «Ei øks i lufta» eller «Fjellas farer» fra «Fandens inntog» (forrige plate fra 2020). Bare kom innom for bra musikk og godt lag."
  },
  {
    "id": "rammstein-2024-08-30",
    "title": "Metallkveld med tema: Rammstein",
    "date": "2024-08-30",
    "time": "19:00–23:00",
    "venue": "Alfred",
    "description": "Sauda Metall- og Tungrocklag er tilbake fredag 30. august! Tyskerne har mye av det meste: spektakulære sceneshow, bevisst provokasjon og ikoniske låter! Denne kvelden tar Erik Hovland turen til oss med Rammstein-samlingen sin. Bare møt opp for rå musikk og godt lag! Ses vi der?"
  },
  {
    "id": "akustisk-metal-2024-09-27",
    "title": "Spesiell kveld med Sauda Metall- og Tungrocklag: Akustisk Metal Live",
    "date": "2024-09-27",
    "time": "19:00–23:30",
    "venue": "Alfred, 2. etasje",
    "description": "Metal er ikke alltid brutal – noen ganger er det nemlig den rå sårbarheten som treffer hardest. Vi inviterer til en akustisk metal-kveld med Rune Fløgstad Klimek på scenen! Dette er selvsagt en kveld for deg som liker hard musikk, men også for deg som kanskje ikke helt henger med når døds- eller svartmetallen blir skrudd på. For å si det med Metallica: Her blir det mer i retning Nothing Else Matters enn Creeping Death. Kom og opplev hvordan metal kan høres ut når den strippes ned!"
  },
  {
    "id": "bratsverk-debut-2024-11-01",
    "title": "Minikonsert med Bråtsverk",
    "date": "2024-11-01",
    "time": "19:00",
    "venue": "Alfred, 2. etasje",
    "description": "Fredag 1. november smeller det! Sauda Metall- og Tungrocklag inviterer til en ny kveld fylt med tunge riff og rå stemning – dagen etter Halloween. Kvelden blir en milepæl for lokallaget: Husbandet vårt Bråtsverk går nemlig på scenen for sin første liveopptreden. Kom som du er – eller fortsatt i Halloween-kostyme! Dette blir en kveld du ikke vil gå glipp av."
  },
  {
    "id": "julebord-blodorn-2024-12-13",
    "title": "Julebord + konsert med Blodørn",
    "date": "2024-12-13",
    "time": "19:00",
    "venue": "Alfred, 2. etasje",
    "description": "Sauda Metall- og Tungrocklag inviterer til årets råeste julebord! Vi byr på mat, konsert med Blodørn og et blikk på første år med metal-gjengen i Sauda. Vi starter kvelden med tapas kl. 19. For at vi skal kunne servere mat, trenger vi minimum 10 påmeldte til middagen. Opprinnelig pris for middag: 440 kr. Hvis du ikke har anledning til å være med på mat fra kl. 19, er du likevel velkommen til Blodørn-konsert kl. 20:30. Vi gleder oss!"
  }
]);
