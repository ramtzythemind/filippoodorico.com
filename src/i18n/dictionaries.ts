import type { Lang } from "./config";

/**
 * Traduzioni del sito, scritte a mano (niente traduzione automatica).
 * L'italiano è la lingua di riferimento: il suo shape definisce il tipo Dict.
 */

const it = {
  nav: {
    home: "Home",
    about: "Chi sono",
    portfolio: "Portfolio",
    availability: "Disponibilità",
    contact: "Contatti",
  },
  home: {
    role: "Sound Engineer & Light Designer",
    heroLine:
      "Fonico freelance per eventi live — dal club al grande palco — e light designer in continua evoluzione.",
    ctaContact: "Contattami",
    ctaPortfolio: "Guarda gli eventi",
    strip1Title: "Audio, prima di tutto.",
    strip1Text:
      "Il mixer è casa mia: lavoro da anni come fonico su eventi di ogni dimensione, con una padronanza completa della linea Midas — dalle X Air compatte alle M32 da tour.",
    strip1Link: "Le mie competenze",
    strip2Title: "Libero o in data?",
    strip2Text:
      "Disponibile per date singole, tour e residenze. Controlla il calendario aggiornato per vedere subito le date libere.",
    strip2Link: "Vedi la disponibilità",
  },
  about: {
    kicker: "Chi sono",
    title: ["Suono solido.", "Luce in crescita."],
    p1: "Sono un fonico freelance e lavoro su eventi live di ogni dimensione: dai live club alle grandi produzioni, passando per festival, tour e residenze.",
    p2: "L'audio è la mia specialità: anni di palchi, soundcheck e mix mi hanno dato metodo, orecchio e la calma che serve quando le cose vanno veloci. Sulla linea Midas mi muovo a occhi chiusi, dalle console compatte a quelle da tour.",
    p3: "Sulle luci sono un profilo in evoluzione: opero con sicurezza su console Lampy (LSC) e sto investendo nella formazione su grandMA2 e grandMA3. Preferisco dirlo chiaramente: sull'audio porto esperienza consolidata, sulle luci porto entusiasmo, studio e una crescita costante.",
    audioTitle: "Audio",
    audioTag: "Specialità principale",
    audioText:
      "Fonico FOH e di palco con esperienza consolidata su eventi di ogni scala. Padronanza completa della linea Midas:",
    lightTitle: "Luci",
    lightTag: "In evoluzione",
    lightText:
      "Light design per live e club, con un percorso di formazione attivo sulle console MA.",
    learning: "in formazione",
    legendNote: "Il bordo tratteggiato indica le competenze in corso di apprendimento.",
    availStrong: "Freelance.",
    availText: "Disponibile per date singole, tour e residenze — ",
    availLink: "controlla il calendario",
  },
  portfolio: {
    kicker: "Portfolio",
    title: "Eventi",
    intro:
      "Una selezione dei palchi su cui ho lavorato — come fonico, alle luci o in entrambi i ruoli.",
    filterAll: "Tutti",
    filterAudio: "Audio",
    filterLights: "Luci",
    roles: {
      audio: "Fonico",
      luci: "Luci",
      "audio+luci": "Fonico + Luci",
    } as Record<string, string>,
    ariaOpen: "Apri",
    ariaClose: "Chiudi",
    ariaPrev: "Precedente",
    ariaNext: "Successiva",
    ariaFilter: "Filtra per ruolo",
  },
  availability: {
    kicker: "Disponibilità",
    title: "Calendario",
    introBefore: "I giorni evidenziati sono già impegnati. Per tutte le altre date sono disponibile: ",
    introLink: "scrivimi",
    introAfter: " per bloccare la tua.",
    busy: "Occupato",
    free: "Libero",
    loading: "Carico le disponibilità…",
    unconfigured: "Calendario non ancora collegato — configura Supabase per vedere le date occupate.",
    error: "Impossibile caricare le disponibilità in questo momento.",
    prevMonth: "Mese precedente",
    nextMonth: "Mese successivo",
  },
  contact: {
    kicker: "Contatti",
    title: "Parliamone.",
    intro: "Raccontami del tuo evento: data, location e di cosa hai bisogno. Rispondo in fretta.",
    labelEmail: "Email",
    labelPhone: "Telefono",
    labelInstagram: "Instagram",
    formName: "Nome",
    formEmail: "Email",
    formMessage: "Messaggio",
    formPlaceholder: "Data, location, tipo di evento…",
    formSend: "Invia",
    formSent: "Si è aperto il tuo client di posta con il messaggio pronto — premi invia da lì.",
    mailSubject: "Richiesta evento",
  },
  langPopup: {
    title: "Scegli la lingua",
    text: "Puoi cambiarla in ogni momento dall'icona in alto.",
  },
  meta: {
    siteTitle: "Filippo Odorico — Sound Engineer & Light Designer",
    siteDesc:
      "Fonico freelance e light designer per eventi live: dai club ai grandi palchi. Console Midas (X Air, MR, M32R, M32), luci Lampy LSC, in formazione su grandMA2/MA3.",
    aboutTitle: "Chi sono",
    aboutDesc:
      "Fonico esperto su tutta la linea Midas (X Air, MR, M32R, M32) e light designer in formazione su grandMA2/MA3. Freelance per date singole, tour e residenze.",
    portfolioTitle: "Portfolio",
    portfolioDesc:
      "Una selezione degli eventi live su cui ho lavorato come fonico e light designer: club, festival, teatri e produzioni.",
    availabilityTitle: "Disponibilità",
    availabilityDesc:
      "Calendario aggiornato delle mie disponibilità: verifica subito le date libere per il tuo evento, tour o residenza.",
    contactTitle: "Contatti",
    contactDesc:
      "Contatta Filippo Odorico, fonico e light designer freelance: email, telefono e social per preventivi e disponibilità.",
  },
};

export type Dict = typeof it;

const en: Dict = {
  nav: {
    home: "Home",
    about: "About",
    portfolio: "Portfolio",
    availability: "Availability",
    contact: "Contact",
  },
  home: {
    role: "Sound Engineer & Light Designer",
    heroLine:
      "Freelance sound engineer for live events — from clubs to big stages — and an ever-evolving light designer.",
    ctaContact: "Get in touch",
    ctaPortfolio: "See the events",
    strip1Title: "Audio, first and foremost.",
    strip1Text:
      "The mixing desk is home: I've worked for years as a sound engineer on events of every size, with full command of the Midas range — from the compact X Air consoles to touring M32s.",
    strip1Link: "My skills",
    strip2Title: "Free or booked?",
    strip2Text:
      "Available for single dates, tours and residencies. Check the up-to-date calendar to see my free dates at a glance.",
    strip2Link: "See availability",
  },
  about: {
    kicker: "About",
    title: ["Solid sound.", "Growing light."],
    p1: "I'm a freelance sound engineer working on live events of every size: from club shows to large productions, through festivals, tours and residencies.",
    p2: "Audio is my specialty: years of stages, soundchecks and mixes have given me method, a trained ear and the calm you need when things move fast. I know the Midas range inside out, from compact consoles to touring desks.",
    p3: "On lighting I'm an evolving profile: I work confidently on Lampy (LSC) consoles and I'm investing in training on grandMA2 and grandMA3. I'd rather say it plainly: on audio I bring solid experience, on lights I bring enthusiasm, study and steady growth.",
    audioTitle: "Audio",
    audioTag: "Core specialty",
    audioText:
      "FOH and monitor engineer with consolidated experience on events of every scale. Full command of the Midas range:",
    lightTitle: "Lights",
    lightTag: "Evolving",
    lightText: "Light design for live shows and clubs, with active training on MA consoles.",
    learning: "in training",
    legendNote: "The dashed border marks skills I'm currently learning.",
    availStrong: "Freelance.",
    availText: "Available for single dates, tours and residencies — ",
    availLink: "check the calendar",
  },
  portfolio: {
    kicker: "Portfolio",
    title: "Events",
    intro: "A selection of the stages I've worked on — as sound engineer, on lights, or both.",
    filterAll: "All",
    filterAudio: "Audio",
    filterLights: "Lights",
    roles: {
      audio: "Sound",
      luci: "Lights",
      "audio+luci": "Sound + Lights",
    },
    ariaOpen: "Open",
    ariaClose: "Close",
    ariaPrev: "Previous",
    ariaNext: "Next",
    ariaFilter: "Filter by role",
  },
  availability: {
    kicker: "Availability",
    title: "Calendar",
    introBefore: "Highlighted days are already booked. I'm available on all other dates: ",
    introLink: "drop me a line",
    introAfter: " to lock yours in.",
    busy: "Booked",
    free: "Free",
    loading: "Loading availability…",
    unconfigured: "Calendar not connected yet — configure Supabase to see booked dates.",
    error: "Availability can't be loaded right now.",
    prevMonth: "Previous month",
    nextMonth: "Next month",
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk.",
    intro: "Tell me about your event: date, venue and what you need. I reply fast.",
    labelEmail: "Email",
    labelPhone: "Phone",
    labelInstagram: "Instagram",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formPlaceholder: "Date, venue, type of event…",
    formSend: "Send",
    formSent: "Your email client opened with the message ready — hit send from there.",
    mailSubject: "Event enquiry",
  },
  langPopup: {
    title: "Choose your language",
    text: "You can change it anytime from the switcher above.",
  },
  meta: {
    siteTitle: "Filippo Odorico — Sound Engineer & Light Designer",
    siteDesc:
      "Freelance sound engineer and light designer for live events: from clubs to big stages. Midas consoles (X Air, MR, M32R, M32), Lampy LSC lighting, training on grandMA2/MA3.",
    aboutTitle: "About",
    aboutDesc:
      "Experienced sound engineer across the whole Midas range (X Air, MR, M32R, M32) and light designer training on grandMA2/MA3. Freelance for single dates, tours and residencies.",
    portfolioTitle: "Portfolio",
    portfolioDesc:
      "A selection of the live events I've worked on as sound engineer and light designer: clubs, festivals, theatres and productions.",
    availabilityTitle: "Availability",
    availabilityDesc:
      "My up-to-date availability calendar: instantly check free dates for your event, tour or residency.",
    contactTitle: "Contact",
    contactDesc:
      "Contact Filippo Odorico, freelance sound engineer and light designer: email, phone and social for quotes and availability.",
  },
};

const de: Dict = {
  nav: {
    home: "Home",
    about: "Über mich",
    portfolio: "Portfolio",
    availability: "Verfügbarkeit",
    contact: "Kontakt",
  },
  home: {
    role: "Sound Engineer & Light Designer",
    heroLine:
      "Freiberuflicher Tontechniker für Live-Events — vom Club bis zur großen Bühne — und Lichtdesigner in stetiger Entwicklung.",
    ctaContact: "Kontakt aufnehmen",
    ctaPortfolio: "Events ansehen",
    strip1Title: "Audio, vor allem anderen.",
    strip1Text:
      "Das Mischpult ist mein Zuhause: Seit Jahren arbeite ich als Tontechniker bei Events jeder Größe, mit voller Beherrschung der Midas-Reihe — von den kompakten X Air bis zur tourerprobten M32.",
    strip1Link: "Meine Kompetenzen",
    strip2Title: "Frei oder gebucht?",
    strip2Text:
      "Verfügbar für Einzeltermine, Touren und Residenzen. Ein Blick in den aktuellen Kalender zeigt sofort die freien Termine.",
    strip2Link: "Verfügbarkeit ansehen",
  },
  about: {
    kicker: "Über mich",
    title: ["Solider Sound.", "Wachsendes Licht."],
    p1: "Ich bin freiberuflicher Tontechniker und arbeite bei Live-Events jeder Größe: von Club-Shows bis zu großen Produktionen, über Festivals, Touren und Residenzen.",
    p2: "Audio ist meine Spezialität: Jahre voller Bühnen, Soundchecks und Mixe haben mir Methode, Gehör und die Ruhe gegeben, die man braucht, wenn es schnell gehen muss. Auf der Midas-Reihe bewege ich mich blind — von kompakten Pulten bis zu Tour-Konsolen.",
    p3: "Im Lichtbereich bin ich ein Profil in Entwicklung: Ich arbeite sicher mit Lampy-Konsolen (LSC) und investiere in meine Ausbildung auf grandMA2 und grandMA3. Ich sage es lieber offen: Im Audio bringe ich gefestigte Erfahrung mit, beim Licht Begeisterung, Lernbereitschaft und stetiges Wachstum.",
    audioTitle: "Audio",
    audioTag: "Kernkompetenz",
    audioText:
      "FOH- und Monitor-Techniker mit gefestigter Erfahrung bei Events jeder Größenordnung. Volle Beherrschung der Midas-Reihe:",
    lightTitle: "Licht",
    lightTag: "In Entwicklung",
    lightText:
      "Lichtdesign für Live-Shows und Clubs, mit laufender Weiterbildung auf MA-Konsolen.",
    learning: "in Ausbildung",
    legendNote: "Die gestrichelte Umrandung kennzeichnet Fähigkeiten, die ich gerade erlerne.",
    availStrong: "Freiberuflich.",
    availText: "Verfügbar für Einzeltermine, Touren und Residenzen — ",
    availLink: "Kalender ansehen",
  },
  portfolio: {
    kicker: "Portfolio",
    title: "Events",
    intro:
      "Eine Auswahl der Bühnen, auf denen ich gearbeitet habe — am Pult, am Licht oder in beiden Rollen.",
    filterAll: "Alle",
    filterAudio: "Audio",
    filterLights: "Licht",
    roles: {
      audio: "Ton",
      luci: "Licht",
      "audio+luci": "Ton + Licht",
    },
    ariaOpen: "Öffnen",
    ariaClose: "Schließen",
    ariaPrev: "Zurück",
    ariaNext: "Weiter",
    ariaFilter: "Nach Rolle filtern",
  },
  availability: {
    kicker: "Verfügbarkeit",
    title: "Kalender",
    introBefore: "Die markierten Tage sind bereits vergeben. An allen anderen Terminen bin ich verfügbar: ",
    introLink: "Schreiben Sie mir",
    introAfter: ", um Ihren Termin zu sichern.",
    busy: "Belegt",
    free: "Frei",
    loading: "Verfügbarkeit wird geladen…",
    unconfigured: "Kalender noch nicht verbunden — Supabase konfigurieren, um belegte Termine zu sehen.",
    error: "Die Verfügbarkeit kann gerade nicht geladen werden.",
    prevMonth: "Vorheriger Monat",
    nextMonth: "Nächster Monat",
  },
  contact: {
    kicker: "Kontakt",
    title: "Sprechen wir.",
    intro: "Erzählen Sie mir von Ihrem Event: Termin, Location und was Sie brauchen. Ich antworte schnell.",
    labelEmail: "E-Mail",
    labelPhone: "Telefon",
    labelInstagram: "Instagram",
    formName: "Name",
    formEmail: "E-Mail",
    formMessage: "Nachricht",
    formPlaceholder: "Termin, Location, Art des Events…",
    formSend: "Senden",
    formSent: "Ihr E-Mail-Programm hat sich mit der fertigen Nachricht geöffnet — senden Sie sie von dort ab.",
    mailSubject: "Eventanfrage",
  },
  langPopup: {
    title: "Sprache wählen",
    text: "Sie können sie jederzeit oben über den Umschalter ändern.",
  },
  meta: {
    siteTitle: "Filippo Odorico — Sound Engineer & Light Designer",
    siteDesc:
      "Freiberuflicher Tontechniker und Lichtdesigner für Live-Events: vom Club bis zur großen Bühne. Midas-Konsolen (X Air, MR, M32R, M32), Lampy-LSC-Licht, Ausbildung auf grandMA2/MA3.",
    aboutTitle: "Über mich",
    aboutDesc:
      "Erfahrener Tontechniker auf der gesamten Midas-Reihe (X Air, MR, M32R, M32) und Lichtdesigner in Ausbildung auf grandMA2/MA3. Freiberuflich für Einzeltermine, Touren und Residenzen.",
    portfolioTitle: "Portfolio",
    portfolioDesc:
      "Eine Auswahl der Live-Events, bei denen ich als Tontechniker und Lichtdesigner gearbeitet habe: Clubs, Festivals, Theater und Produktionen.",
    availabilityTitle: "Verfügbarkeit",
    availabilityDesc:
      "Mein aktueller Verfügbarkeitskalender: Prüfen Sie sofort die freien Termine für Ihr Event, Ihre Tour oder Residenz.",
    contactTitle: "Kontakt",
    contactDesc:
      "Kontaktieren Sie Filippo Odorico, freiberuflicher Tontechniker und Lichtdesigner: E-Mail, Telefon und Social Media für Angebote und Verfügbarkeit.",
  },
};

const nl: Dict = {
  nav: {
    home: "Home",
    about: "Over mij",
    portfolio: "Portfolio",
    availability: "Beschikbaarheid",
    contact: "Contact",
  },
  home: {
    role: "Sound Engineer & Light Designer",
    heroLine:
      "Freelance geluidstechnicus voor live-evenementen — van club tot groot podium — en lichtontwerper in volle ontwikkeling.",
    ctaContact: "Neem contact op",
    ctaPortfolio: "Bekijk de evenementen",
    strip1Title: "Audio, boven alles.",
    strip1Text:
      "De mengtafel is mijn thuis: ik werk al jaren als geluidstechnicus op evenementen van elk formaat, met volledige beheersing van de Midas-lijn — van de compacte X Air tot de M32 voor tours.",
    strip1Link: "Mijn vaardigheden",
    strip2Title: "Vrij of geboekt?",
    strip2Text:
      "Beschikbaar voor losse data, tours en residenties. Bekijk de actuele kalender om direct de vrije data te zien.",
    strip2Link: "Bekijk beschikbaarheid",
  },
  about: {
    kicker: "Over mij",
    title: ["Solide geluid.", "Groeiend licht."],
    p1: "Ik ben freelance geluidstechnicus en werk aan live-evenementen van elk formaat: van clubshows tot grote producties, via festivals, tours en residenties.",
    p2: "Audio is mijn specialiteit: jaren van podia, soundchecks en mixen gaven me methode, een getraind oor en de rust die nodig is wanneer het snel moet gaan. Op de Midas-lijn beweeg ik me blindelings, van compacte mengtafels tot tourconsoles.",
    p3: "Op lichtgebied ben ik een profiel in ontwikkeling: ik werk met vertrouwen op Lampy-consoles (LSC) en investeer in mijn opleiding op grandMA2 en grandMA3. Ik zeg het liever eerlijk: op audio breng ik gedegen ervaring mee, op licht enthousiasme, studie en gestage groei.",
    audioTitle: "Audio",
    audioTag: "Hoofdspecialiteit",
    audioText:
      "FOH- en monitortechnicus met ruime ervaring op evenementen van elke schaal. Volledige beheersing van de Midas-lijn:",
    lightTitle: "Licht",
    lightTag: "In ontwikkeling",
    lightText: "Lichtontwerp voor liveshows en clubs, met actieve training op MA-consoles.",
    learning: "in opleiding",
    legendNote: "De gestippelde rand markeert vaardigheden die ik momenteel leer.",
    availStrong: "Freelance.",
    availText: "Beschikbaar voor losse data, tours en residenties — ",
    availLink: "bekijk de kalender",
  },
  portfolio: {
    kicker: "Portfolio",
    title: "Evenementen",
    intro:
      "Een selectie van de podia waar ik heb gewerkt — als geluidstechnicus, aan het licht of in beide rollen.",
    filterAll: "Alle",
    filterAudio: "Audio",
    filterLights: "Licht",
    roles: {
      audio: "Geluid",
      luci: "Licht",
      "audio+luci": "Geluid + Licht",
    },
    ariaOpen: "Openen",
    ariaClose: "Sluiten",
    ariaPrev: "Vorige",
    ariaNext: "Volgende",
    ariaFilter: "Filter op rol",
  },
  availability: {
    kicker: "Beschikbaarheid",
    title: "Kalender",
    introBefore: "De gemarkeerde dagen zijn al bezet. Op alle andere data ben ik beschikbaar: ",
    introLink: "stuur me een bericht",
    introAfter: " om jouw datum vast te leggen.",
    busy: "Bezet",
    free: "Vrij",
    loading: "Beschikbaarheid laden…",
    unconfigured: "Kalender nog niet gekoppeld — configureer Supabase om bezette data te zien.",
    error: "De beschikbaarheid kan nu niet worden geladen.",
    prevMonth: "Vorige maand",
    nextMonth: "Volgende maand",
  },
  contact: {
    kicker: "Contact",
    title: "Laten we praten.",
    intro: "Vertel me over je evenement: datum, locatie en wat je nodig hebt. Ik reageer snel.",
    labelEmail: "E-mail",
    labelPhone: "Telefoon",
    labelInstagram: "Instagram",
    formName: "Naam",
    formEmail: "E-mail",
    formMessage: "Bericht",
    formPlaceholder: "Datum, locatie, soort evenement…",
    formSend: "Versturen",
    formSent: "Je e-mailprogramma is geopend met het bericht klaar — verstuur het vandaaruit.",
    mailSubject: "Aanvraag evenement",
  },
  langPopup: {
    title: "Kies je taal",
    text: "Je kunt die altijd wijzigen via de knop bovenaan.",
  },
  meta: {
    siteTitle: "Filippo Odorico — Sound Engineer & Light Designer",
    siteDesc:
      "Freelance geluidstechnicus en lichtontwerper voor live-evenementen: van club tot groot podium. Midas-consoles (X Air, MR, M32R, M32), Lampy LSC-licht, in opleiding op grandMA2/MA3.",
    aboutTitle: "Over mij",
    aboutDesc:
      "Ervaren geluidstechnicus op de volledige Midas-lijn (X Air, MR, M32R, M32) en lichtontwerper in opleiding op grandMA2/MA3. Freelance voor losse data, tours en residenties.",
    portfolioTitle: "Portfolio",
    portfolioDesc:
      "Een selectie van de live-evenementen waaraan ik heb gewerkt als geluidstechnicus en lichtontwerper: clubs, festivals, theaters en producties.",
    availabilityTitle: "Beschikbaarheid",
    availabilityDesc:
      "Mijn actuele beschikbaarheidskalender: bekijk direct de vrije data voor jouw evenement, tour of residentie.",
    contactTitle: "Contact",
    contactDesc:
      "Neem contact op met Filippo Odorico, freelance geluidstechnicus en lichtontwerper: e-mail, telefoon en social media voor offertes en beschikbaarheid.",
  },
};

const dicts: Record<Lang, Dict> = { it, en, de, nl };

export function getDict(lang: string): Dict {
  return dicts[lang as Lang] ?? dicts.it;
}
