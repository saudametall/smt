// Oppdater arrangementer her. Datoer: ÅÅÅÅ-MM-DD. For flerdagersarrangement, legg til endDate.
// Fjern eller legg til valgfrie felt etter behov. Behold en unik id per arrangement.
// Valgfritt media-felt: se README. Filer legges i assets/arrangementer/<id>/.
window.SMT_ARRANGEMENTER = [
    {
    "id": "videokavalkade-metallquiz-2027",
    "poster": "plakat-quiz.png",
    "title": "Metallkveld: Videokavalkade og metallquiz",
    "date": "2027-01-22",
    "time": "19:30",
    "venue": "Alfred",
    "summary": "Metallquiz og et tilbakeblikk på metallåret i Sauda 2026!",
    "lead": "Vi sparker i gang det nye året med metallquiz og et tilbakeblikk på metallåret i Sauda 2026!",
    "description": "Rune varter opp med metallquiz.\n\nDu trenger verken å være et metall-leksikon eller quizmester for å delta. Bare kom for å ha det kjekt! \n\n Vi setter sammen lag på kvelden, så det er bare å møte opp, enten du kommer alene eller med venner.\n\nVi har også satt sammen en video med små og store øyeblikk fra 2026, for det er mye å feire fra året som gikk!\n\nSom alltid blir det rå musikk og godt selskap på metallkveld!\n\nGratis inngang, alle er velkomne."
  },
  {
    "id": "metalljulebord-2026",
    "media": [
      {
        "type": "video",
        "src": "video-01.mp4",
        "caption": "Metalljulebordet 18. desember 2026"
      }
    ],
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
        "description": "Historier om folk i ei bygd. Naturen ser på, men dømmer ingen. Svartmetall. Scenedebut."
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
        "description": "Melodisk svartmetall inspirert av generasjoners slit på gårdene. Fjosmetall."
      }
    ],
    "lineupNote": "… Og kanskje nåke attåt!",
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
      "menu": "I år holder vi menyen enkel og god: PIZZA + nåke godt i glaset!",
      "freeEntry": "Vil du ikke ha mat? Null problem! Det er helt gratis å stikke innom og få med seg konsertene!"
    }
  },
  {
    "id": "hoggormr-debutalbum-2026",
    "media": [
      {
        "type": "image",
        "src": "bilde-01.jpeg"
      },
      {
        "type": "image",
        "src": "bilde-02.jpeg"
      },
      {
        "type": "image",
        "src": "bilde-03.jpeg"
      },
      {
        "type": "image",
        "src": "bilde-04.jpeg"
      }
    ],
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
    "media": [
        {
            "type": "image",
            "src": "bilde01.jpeg"
        },
        {
            "type": "image",
            "src": "bilde02.jpeg"
        }
    ],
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
    "venue": "Alfred",
    "description": "Sauda Metall- og Tungrocklag vil i 2024 ha regelmessige tungrockkvelder på «nye» Alfred (2. etasje i Brynelokalene) den siste fredagen i hver måned. Vi håper at mange i Sauda tar turen innom disse fredagene for godt lag, rå musikk og litt «opplegg». Det blir servering av drikke og snacks. Vi spiller norsk tungrock hele kvelden, fra klassiske låter av Raga Rockers til Mayhems svartmetall. Sveinung og Espen innleder kvelden med informasjon om hva som er nytt siden forrige gang. Opprinnelig inngangspris: 25 kr (inntektene går til drift av lokallaget).",
    "lead": "SMTs andre metallkveld."
  },
  {
    "id": "metallica-2024-02-23",
    "title": "We're off to never-never land: Metallica-kveld",
    "date": "2024-02-23",
    "time": "19:00",
    "venue": "Alfred",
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
    "venue": "Alfred",
    "description": "Sauda Metall- og Tungrocklag åpnet årets vinterferie i Sauda, og gjør det samme med påskeferien! Tema denne gangen blir «klassisk» heavy metal (tenk: Black Sabbath, Judas Priest, Motörhead, Dio, Warlock, Bathory). Quiz blir det også! Alle påmeldte får noe mat i løpet av kvelden og noe godt i glasset ved ankomst. Opprinnelig pris: 300 kr."
  },
  {
    "id": "kvinner-i-tungrocken-2024-04-19",
    "title": "Metallkveld med tema «Kvinner i tungrocken»",
    "date": "2024-04-19",
    "time": "19:00",
    "venue": "Alfred",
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
    "venue": "Alfred",
    "description": "Metal er ikke alltid brutal – noen ganger er det nemlig den rå sårbarheten som treffer hardest. Vi inviterer til en akustisk metal-kveld med Rune Fløgstad Klimek på scenen! Dette er selvsagt en kveld for deg som liker hard musikk, men også for deg som kanskje ikke helt henger med når døds- eller svartmetallen blir skrudd på. For å si det med Metallica: Her blir det mer i retning Nothing Else Matters enn Creeping Death. Kom og opplev hvordan metal kan høres ut når den strippes ned!"
  },
  {
    "id": "bratsverk-debut-2024-11-01",
    "title": "Minikonsert med Bråtsverk",
    "date": "2024-11-01",
    "time": "19:00",
    "venue": "Alfred",
    "description": "Fredag 1. november smeller det! Sauda Metall- og Tungrocklag inviterer til en ny kveld fylt med tunge riff og rå stemning – dagen etter Halloween. Kvelden blir en milepæl for lokallaget: Husbandet vårt Bråtsverk går nemlig på scenen for sin første liveopptreden. Kom som du er – eller fortsatt i Halloween-kostyme! Dette blir en kveld du ikke vil gå glipp av."
  },
  {
    "id": "julebord-blodorn-2024-12-13",
    "title": "Julebord + konsert med Blodørn",
    "date": "2024-12-13",
    "time": "19:00",
    "venue": "Alfred",
    "description": "Sauda Metall- og Tungrocklag inviterer til årets råeste julebord! Vi byr på mat, konsert med Blodørn og et blikk på første år med metal-gjengen i Sauda. Vi starter kvelden med tapas kl. 19. For at vi skal kunne servere mat, trenger vi minimum 10 påmeldte til middagen. Opprinnelig pris for middag: 440 kr. Hvis du ikke har anledning til å være med på mat fra kl. 19, er du likevel velkommen til Blodørn-konsert kl. 20:30. Vi gleder oss!"
  }
]);
// Historiske arrangementer 2025. Lim inn én gang nederst i data/arrangementer.js.
window.SMT_ARRANGEMENTER.push(...[
  {
    "id": "system-of-a-down-2025-01-24",
    "title": "Metallkveld med tema: System of a Down",
    "date": "2025-01-24",
    "time": "19:00",
    "venue": "Alfred",
    "description": "Energi, kaos og udødelige hits! Metallgjengen i Sauda sparker i gang 2025 med en hyllest til System of a Down – et band som har rekruttert mange metallhoder og som hadde stor innflytelse på sjangeren! Finn frem SOAD-merchen din, ta med deg vennene dine, og bli med på felles headbanging til klassikere som Chop Suey, Toxicity og B.Y.O.B. Gratis inngang."
  },
  {
    "id": "saudametallen-2025-02-21",
    "title": "Metallkveld med tema: En hyllest til Saudametallen",
    "date": "2025-02-21",
    "time": "19:00",
    "venue": "Alfred",
    "description": "Det er klart for vinterferie og vi hyller Saudametallen! Mr. Saudametall himself Svein Terje Solvang byr på blant annet spillelister med kjente og ukjente låter, bakgrunn for ulike låter og intervjuer. Gratis inngang! Mulighet for å hente T-skjorter for alle som har meldt seg inn og betalt medlemskapet for 2025."
  },
  {
    "id": "gjenklang-heimfall-2025-04-18",
    "title": "Gjenklang fra Heimfall Metallkraft 2025",
    "date": "2025-04-18",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Hører du fortsatt gitarriffene? Kjenner du basstromma i brystet og stemningen i folkemengden? Bli med på Gjenklang fra Heimfall Metallkraft 2025 på Alfred! Vi inviterer alle festivaldeltakere, frivillige og metallentusiaster til en kveld der vi gjenopplever festivalen med liveopptak, deler våre beste (og villeste) festivalminner og diskuterer hvordan vi kan gjøre Heimfall Metallkraft enda mer massivt neste år. Ta med historier og ideer."
  },
  {
    "id": "sommeravslutning-2025-06-20",
    "title": "Sommeravslutning for Sauda Metall- og Tungrocklag",
    "date": "2025-06-20",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Siste metallkveld før sommeren! Hold av datoen! Sauda Metall- og Tungrocklag inviterer til årets siste metallkveld før sommerferien. Tema: Rock’n’roll. Få på deg rockeklærne og ta med deg metallhodet ditt, her blir det garantert topp stemning!"
  },
  {
    "id": "bandslipp-ozzy-2025-08-29",
    "title": "Metallkveld: Bandslipp for Heimfall Metallkraft 2026 + Ozzy-hyllest",
    "date": "2025-08-29",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Den aller første Heimfall Metallkraft ble en suksess. Neste års utgave blir enda større og råere: Metallfestivalen i Sauda utvides til to dager! Denne kvelden avslører Sigbjørn Johnsen Nordvik hvilke band som kommer til å spille på Heimfall Metallkraft 2026. I tillegg kommer vi til å spille mye Ozzy og Black Sabbath for å hedre mørkets prins."
  },
  {
    "id": "metalheads-against-bullying-2025-09-26",
    "title": "Metallkveld: Metalheads Against Bullying + Bråtsverk-konsert",
    "date": "2025-09-26",
    "time": "18:00",
    "venue": "Alfred",
    "description": "I forkant av Verdensdagen for psykisk helse kombinerer vi blytunge riff og viktige budskap. Metalheads Against Bullying (MAB) kommer for å fortelle om sitt arbeid mot mobbing og trakassering, og for å vise hvordan det tolerante metallmiljøet kan være en kilde til fellesskap og aksept for mangfold. Etter foredraget blir det konsert med vårt eget husband Bråtsverk, som serverer Saudametall rett fra kjelleren. Gratis inngang. Ingen påmelding. Åpent for alle frem til Bråtsverks konsert er over (senest kl. 21:30), 18-årsgrense etterpå."
  },
  {
    "id": "goatmilker-2025-10-31",
    "title": "Metallkveld: Konsert med GOATMILKER",
    "date": "2025-10-31",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Denne kvelden kommer Goatmilker fra Bergen til Sauda for å spille konsert! Goatmilker med artistens egne ord: Goatmilker er harde gitarriff krydret med dissonante partier, tostemte gitarer og punkete energi. Dystopiske tekster blir formidlet gjennom en melodiøs vokal som står i kontrast til det aggressive uttrykket. Med første album under beltet kan vi love dere en real fest! Så når geitene skal slippes løs i Sauda er det bare å chugge et glass geitemelk og komme seg til Alfred for å lage et realt GEITEHELVETE!"
  },
  {
    "id": "tilbake-til-braket-2025-11-28",
    "title": "Metallkveld: Tilbake til bråket, Sauda-rocken på 70-, 80- og 90-tallet",
    "date": "2025-11-28",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Før Ulvhedner. Før Sauda Metall- og Tungrocklag. Før Heimfall. Denne kvelden tar vi et dykk inn i Sauda-rocken fra 70-, 80- og tidlig 90-tall. To av ildsjelene fra rockemiljøet i Sauda, Nilsemann og Åge, kommer for å dele historier og minner fra tiden før internett og streaming. Kanskje får vi også høre noen gamle riff fra en støvete kjeller? Gratis inngang."
  },
  {
    "id": "metalljulebord-2025-12-19",
            "media": [
    {
        "type": "video",
        "src": "video-01.mp4",
        "caption": "Julebordskavalkade, 19. desember 2025"
    }
],
    "title": "METALLJULEBORD: Kapellmester Solvang m/venner spiller julen ut",
    "date": "2025-12-19",
    "time": "18:30–23:45",
    "venue": "Alfred",
    "description": "Vi avslutter året med et rått program! Først tar vi en liten videotur gjennom alt vi har fått til i 2025 – de gode riffene, de skeive akkordene og de sterke kveldene. Deretter kommer kveldens høydepunkt: Kapellmester Solvang med venner ringer julen ut. Mr. Saudametall har samlet et lite «husorkester» av både villmenn og vise menn. Det blir musikalske innslag fra ulike deler av metallmiljøet vårt, levert med glimt i øya og akkurat nok kaos til at du kjenner at du lever. På menyen står Meaw’s thaimat. Opprinnelig pris: 350 kr. Velkommen til en lun og høylytt avslutning på metallåret hos oss."
  }
]);
// Historiske arrangementer 2026. Lim inn én gang nederst i data/arrangementer.js.
window.SMT_ARRANGEMENTER.push(...[
  {
    "id": "hoggormr-konsert-2026-01-23",
    "title": "Metallkveld: Konsert med Hoggormr",
    "date": "2026-01-23",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Årets første metallkveld byr på helt ny musikk fra Sauda: Hoggormr!",
    "sections": [
      {
        "title": "Om Hoggormr",
        "text": "Hoggormr ble dannet av Arild Hodne og Svein Terje Solvang, med intensjon om å spille gitarer i samme band. Noe de aldri har gjort før. Musikkstilen er en form for kompromissløs black thrash metal, med tekster som omhandler skildringer av naturen i og rundt Sauda. Med seg på laget har de Lisa Fløgstad på bass og Sindre Nordengen på trommer."
      }
    ]
  },
  {
    "id": "blodorn-albumslipp-2026-02-27",
    "media": [
    {
        "type": "image",
        "src": "bilde-01.jpeg"
    }
],

    "title": "Metallkveld: Albumslipp med Blodørn",
    "date": "2026-02-27",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Blodørn slipper det nye albumet «Det finnes ingen trone» i februar. Det feirer vi selvsagt på metallkveld! Det blir gjennomlytting av hele albumet og en minikonsert med Blodørn. Vi gleder oss! Alle er velkommen!"
  },
  {
    "id": "gjenklang-renegade-olga-2026-04-18",
    "title": "Metallkveld: Gjenklang fra Heimfall + konsert med Renegade Olga",
    "date": "2026-04-18",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Tradisjonen tro blir det gjenklang fra Heimfall første metallkveld etter festivalen: premiere på offisiell video fra Heimfall Metallkraft 2026, utdeling av premier og avsløring av dato for Heimfall 2027. Ta med deg historier og ideer! Etterpå blir det konsert med Renegade Olga.",
    "sections": [
      {
        "title": "Bandets egen beskrivelse",
        "text": "Renegade Olga ble stiftet i 1998, i 04-tiden en søndag morgen, på vokalist Kjetils lille «tenkeloft» i gågaten i Bergen. Over noen brusflasker med hjemmebrygget sur «hvitvin». Etter at vokalisten hadde opplyst om at vi var booket til spillejobb på fagfest på Hulen om tre uker, ble vi fortalt at vi skulle starte band, og rollene ble fordelt: Kjetil på vokal, Kim på bass, Simon på gitar og Sveinung på trommer. Kort tid etter var vi på plass i øvingslokalet på Verftet, som enset mannlige band i Aktive Kvinners Forening. Allrounder Rune og metallgitaristen Even har også tidvis vært med."
      },
      {
        "text": "Etter debuten gikk det slag i slag med covers på Kvarteret, Garage og Hulen, før vi rundet av med gig og ikke HMS-godkjent pyro sistnevnte sted noen år senere."
      },
      {
        "text": "I fjor sommer hadde vi reunion på universitetshøyden, med bakhagekonsert på innflytningsfesten til døtrene til vokalist og gitarist, og i november ble det spilt i 45-årskalas i Kvinnherad. Tredje stopp på den utstrakte reunionturneen blir i Sauda! Med bred beinstilling står vi solid, men til tider ustøtt, musikalsk plantet i 90-tallet. Men god musikk er tidløs! Velkommen til fest og moro!"
      }
    ]
  },
  {
    "id": "ulvhedner-sommeravslutning-2026-06-12",
        "media": [
    {
        "type": "video",
        "src": "video-01.mp4",
        "caption": "Husbandet Bråtsverk covrer Ulvhedner, 12. juni 2026"
    }
],
    "title": "Metallkveld: Sommeravslutning med nytt Ulvhedner-album og konsert",
    "date": "2026-06-12",
    "time": "18:00",
    "venue": "Alfred",
    "description": "Siste metallkveld før sommeren markerer vi med en skikkelig feiring! Vi starter kvelden med mat på Alfred kl. 18:00. Opprinnelig pris for mat og «noe godt» i glasset: 300 kr for medlemmer og 400 kr for ikke-medlemmer. Gratis inngang uten mat. Etter hvert trekker vi inn for å feire at Ulvhedner slipper nytt album. Det markerer vi selvfølgelig med en minikonsert full av fjosmetall! Dette blir faktisk aller første gang Ulvhedner spiller live på Alfred. Som seg hør og bør på en sommeravslutning, ligger det også an til at husbandet tar turen oppom scenen i løpet av kvelden."
  },
  {
    "id": "bandslipp-heimfall-2026-08-28",
    "title": "Metallkveld: Bandslipp for Heimfall Metallfestival 2027",
    "date": "2026-08-28",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Heimfall 2026 over to dager ble en suksess, og vi er klare for neste års utgave! Denne kvelden avslører Sigbjørn Johnsen Nordvik hvilke band som kommer til å spille på Heimfall Metallfestival 2027."
  },
  {
    "id": "rioter-konsert-2026-09-18",
    "media": [
    {
        "type": "image",
        "src": "bilde-01.jpg"
    }
],
    "title": "Metallkveld: Konsert med RIOTER",
    "date": "2026-09-18",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Denne kvelden får vi besøk av RIOTER fra Karmøy!",
    "sections": [
      {
        "title": "Bandet med egne ord",
        "text": "Hentet fra thrashens høyborg på Karmøy, leverer RIOTER old school thrash med progressive og tekniske vrier. Tenk Toxik, Forbidden og Annihilator – pakket inn i ungdommelig råskap og teknisk presisjon. Dette er thrash metal slik det skal være – hardtslående, heseblesende og kompromissløst."
      },
      {
        "text": "Tidligere kåret til «Månedens Norske Thrash» i Scream Magazine, og allerede spilt på Karmøygeddon Metal Festival 2026. Med intense liveshow og scenepersonlighet som oser 80-tallsnostalgi – komplett med basketballsko, pannelugg og ellevill riffing – er dette virkelig noe å få med seg. Sjekk ut debutalbumet «Legalized Mind Control»."
      }
    ]
  },
  {
    "id": "ungdomsband-2026-10-30",
    "media": [
    {
        "type": "video",
        "src": "video-01.mp4",
        "caption": "Svartedauden og Haemorrhagia, 30. oktober 2026"
    }
],
    "title": "Metallkveld: Konserter med to ungdomsband!",
    "date": "2026-10-30",
    "time": "19:30",
    "venue": "Alfred",
    "description": "Ungdomsband på scenen! Denne metallkvelden blir det konsert med to ungdomsband: Svartedauden og Haemorrhagia! Svartedauden byr på en miks av tungrock og metall fra ulike hjørner av sjangeren. På kulturskolens konserter har vi hørt Linkin Park, Ozzy Osbourne, Sepultura og Pantera fra denne gjengen, men vi hører at de også lager egen folksvartmetall! Haemorrhagia går hardt til verks med brutal death metal. Fellesnevneren? Sophia Hystad, selvfølgelig! Kom og støtt ungdommen! Åpent for alle, 18-årsgrense fra kl. 22:00."
  }
]);
