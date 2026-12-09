/* ==========================================================================
   TREKO — ΔΕΔΟΜΕΝΑ
   --------------------------------------------------------------------------
   ΕΔΩ αλλάζεις το περιεχόμενο του mockup: προορισμούς, κείμενα, εκδρομές.
   Δεν χρειάζεται τίποτα άλλο — απλώς σώσε το αρχείο και ανανέωσε τη σελίδα.
   ========================================================================== */

/* Λίστες επιλογών για φίλτρα και ερωτηματολόγιο */
var ACTIVITIES = ["Πεζοπορία", "Παραλία", "Ποδηλασία", "Πολιτιστικά"];
var DIFFICULTIES = ["Εύκολη", "Μέτρια", "Δύσκολη"];
var DURATIONS = ["Λίγες ώρες", "Μισή μέρα", "Ολόκληρη μέρα"];

/* --------------------------------------------------------------------------
   ΠΡΟΟΡΙΣΜΟΙ
   Για να προσθέσεις προορισμό, αντίγραψε ένα μπλοκ { ... } και άλλαξέ το.
   Η φωτογραφία μπαίνει στον φάκελο images/ και γράφεις το όνομά της στο image.
   -------------------------------------------------------------------------- */
var DESTINATIONS = [
  {
    id: "vikos",
    name: "Φαράγγι του Βίκου",
    area: "Ζαγόρι, Ήπειρος",
    region: "Ήπειρος",
    landscapes: ["Βουνό", "Δάσος"],
    trails: ["Φαράγγια", "Λίμνες & ποτάμια", "Πέτρινα χωριά"],
    activity: "Πεζοπορία",
    difficulty: "Μέτρια",
    duration: "Ολόκληρη μέρα",
    hours: 6,
    distanceKm: 12.5,
    route: {
      start: "Monodendri Square, Zagori, Greece",
      waypoints: ["Voidomatis Springs, Vikos Gorge, Greece"],
      end: "Vikos village, Zagori, Greece"
    },
    elevation: 850,
    lat: 39.95,
    lon: 20.73,
    image: "images/vikos-gorge.jpg",
    gallery: [
      {
        image: "images/gallery/vikos-gorge.jpg",
        credit: "Skamnelis",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Vikos_Gorge_from_Beloe.jpg"
      }
    ],
    description:
      "Ένα από τα βαθύτερα φαράγγια του κόσμου, με πέτρινα γεφύρια, τις πηγές του Βοϊδομάτη και θέα στους πύργους της Αστράκας.",
    highlights: ["Πηγές Βοϊδομάτη", "Πέτρινα γεφύρια", "Παραδοσιακά χωριά Μονοδένδρι & Πάπιγκο"],
    tip: "Ξεκίνα νωρίς από το Μονοδένδρι και κανόνισε μεταφορά από το Πάπιγκο."
  },
  {
    id: "plastira",
    name: "Λίμνη Πλαστήρα",
    area: "Καρδίτσα, Θεσσαλία",
    region: "Θεσσαλία",
    landscapes: ["Λίμνη", "Δάσος"],
    trails: ["Λίμνες & ποτάμια", "Δασικά μονοπάτια"],
    activity: "Ποδηλασία",
    difficulty: "Εύκολη",
    duration: "Λίγες ώρες",
    hours: 3,
    distanceKm: 14,
    route: {
      start: "Neochori, Lake Plastira, Greece",
      waypoints: ["Kalyvia Pezoulas, Lake Plastira, Greece"],
      end: "Plastiras Dam, Karditsa, Greece"
    },
    elevation: 180,
    lat: 39.24,
    lon: 21.75,
    image: "images/lake-plastira.jpg",
    gallery: [
      {
        image: "images/gallery/lake-plastira.jpg",
        credit: "Αλεξανδρής Αλέξης",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lake_plastira_.jpg"
      }
    ],
    description:
      "Ήρεμη ορεινή λίμνη περιτριγυρισμένη από έλατα, ιδανική για ποδήλατο στην παραλίμνια διαδρομή και καφέ με θέα.",
    highlights: ["Φράγμα Ταυρωπού", "Παραλίμνια διαδρομή", "Βοτανικός κήπος Νεράιδας"],
    tip: "Ενοικίαση ποδηλάτων υπάρχει στο Νεοχώρι — κλείσε από πριν τα Σαββατοκύριακα."
  },
  {
    id: "meteora",
    name: "Μετέωρα",
    area: "Καλαμπάκα, Θεσσαλία",
    region: "Θεσσαλία",
    landscapes: ["Βουνό"],
    trails: ["Κορυφές", "Πέτρινα χωριά"],
    activity: "Πολιτιστικά",
    difficulty: "Εύκολη",
    duration: "Μισή μέρα",
    hours: 4,
    distanceKm: 7,
    route: {
      start: "Kastraki Central Square, Meteora, Greece",
      waypoints: ["Holy Trinity Monastery, Meteora, Greece"],
      end: "Great Meteoron Monastery, Meteora, Greece"
    },
    elevation: 350,
    lat: 39.72,
    lon: 21.63,
    image: "images/meteora.jpg",
    gallery: [
      {
        image: "images/gallery/meteora.jpg",
        credit: "Dido3",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Meteora_Agios_Triadas_IMG_7632.jpg"
      }
    ],
    description:
      "Βυζαντινά μοναστήρια χτισμένα στην κορυφή γιγάντιων βράχων. Παλιά μονοπάτια των μοναχών ενώνουν το Καστράκι με τις μονές.",
    highlights: ["Μονή Μεγάλου Μετεώρου", "Μονοπάτι από Καστράκι", "Ηλιοβασίλεμα στο Σκοπευτήριο"],
    tip: "Οι μονές έχουν διαφορετικές μέρες αργίας — έλεγξε πριν ξεκινήσεις."
  },
  {
    id: "samaria",
    name: "Φαράγγι της Σαμαριάς",
    area: "Χανιά, Κρήτη",
    region: "Κρήτη",
    landscapes: ["Βουνό", "Δάσος", "Θάλασσα"],
    trails: ["Φαράγγια", "Δασικά μονοπάτια"],
    activity: "Πεζοπορία",
    difficulty: "Δύσκολη",
    duration: "Ολόκληρη μέρα",
    hours: 7,
    distanceKm: 16,
    route: {
      start: "Xyloskalo, Samaria Gorge, Crete, Greece",
      waypoints: ["Samaria village, Crete, Greece"],
      end: "Agia Roumeli, Crete, Greece"
    },
    elevation: 1250,
    lat: 35.29,
    lon: 23.96,
    image: "images/samaria.jpg",
    gallery: [
      {
        image: "images/gallery/samaria.jpg",
        credit: "Robert Linsdell",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Samaria_Gorge,_Crete_(150857)_(9450576425).jpg"
      }
    ],
    description:
      "Το πιο διάσημο φαράγγι της Ευρώπης: κατάβαση από το Ξυλόσκαλο ως την Αγία Ρουμέλη και βουτιά στο Λιβυκό.",
    highlights: ["Σιδερόπορτες", "Εγκαταλελειμμένο χωριό Σαμαριά", "Τελική βουτιά στην Αγία Ρουμέλη"],
    tip: "Ανοιχτό Μάιο–Οκτώβριο. Το καράβι της επιστροφής φεύγει απόγευμα."
  },
  {
    id: "balos",
    name: "Λιμνοθάλασσα Μπάλου",
    area: "Κίσσαμος, Κρήτη",
    region: "Κρήτη",
    landscapes: ["Θάλασσα"],
    trails: [],
    activity: "Παραλία",
    difficulty: "Εύκολη",
    duration: "Μισή μέρα",
    hours: 4,
    distanceKm: 2.5,
    route: {
      start: "Balos Lagoon parking area, Crete, Greece",
      waypoints: ["Balos viewpoint, Crete, Greece"],
      end: "Balos Lagoon beach, Crete, Greece"
    },
    elevation: 100,
    lat: 35.58,
    lon: 23.59,
    image: "images/balos.jpg",
    gallery: [
      {
        image: "images/gallery/balos.jpg",
        credit: "dronepicr",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Balos_Lagoon_on_the_island_of_Crete,_Greece.jpg"
      }
    ],
    description:
      "Τυρκουάζ ρηχά νερά και ροζ άμμος στη χερσόνησο της Γραμβούσας, με μικρή κατάβαση από το πάρκινγκ.",
    highlights: ["Θέα από το μονοπάτι", "Νησί Γραμβούσα", "Ρηχά, ζεστά νερά"],
    tip: "Πήγαινε νωρίς το πρωί για ησυχία και πάρε νερό — δεν υπάρχει σκιά."
  },
  {
    id: "monemvasia",
    name: "Μονεμβασιά",
    area: "Λακωνία, Πελοπόννησος",
    region: "Πελοπόννησος",
    landscapes: ["Θάλασσα"],
    trails: ["Πέτρινα χωριά"],
    activity: "Πολιτιστικά",
    difficulty: "Εύκολη",
    duration: "Μισή μέρα",
    hours: 4,
    distanceKm: 4,
    route: {
      start: "Monemvasia Castle Main Gate, Greece",
      waypoints: ["Church of Elkomenos Christos, Monemvasia, Greece"],
      end: "Church of Agia Sofia, Monemvasia, Greece"
    },
    elevation: 200,
    lat: 36.69,
    lon: 23.06,
    image: "images/monemvasia.jpg",
    gallery: [
      {
        image: "images/gallery/monemvasia.jpg",
        credit: "Bgabel",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:GR-monemvasia-felsen.jpg"
      }
    ],
    description:
      "Μεσαιωνική καστροπολιτεία πάνω σε βράχο στη θάλασσα. Περπάτησε στα καλντερίμια και ανέβα στην Άνω Πόλη.",
    highlights: ["Αγία Σοφία", "Καλντερίμια Κάτω Πόλης", "Θέα από την Άνω Πόλη"],
    tip: "Φόρα παπούτσια με καλή πρόσφυση — τα καλντερίμια γλιστρούν."
  },
  {
    id: "sounion",
    name: "Ακρωτήριο Σούνιο – Ναός Ποσειδώνα",
    area: "Ακρωτήριο Σούνιο, Αττική",
    region: "Αττική",
    landscapes: ["Θάλασσα"],
    trails: [],
    activity: "Πολιτιστικά",
    difficulty: "Εύκολη",
    duration: "Λίγες ώρες",
    hours: 2,
    distanceKm: 0.5,
    distanceApproximate: true,
    route: {
      start: "Sounion Archaeological Site entrance, Greece",
      waypoints: [],
      end: "Temple of Poseidon, Sounion, Greece"
    },
    elevation: null,
    lat: 37.650316,
    lon: 24.024585,
    image: "images/sounion.jpg",
    gallery: [
      {
        image: "images/gallery/sounion.jpg",
        credit: "A.Savin",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Attica_06-13_Sounion_20_Temple_of_Poseidon.jpg"
      }
    ],
    description:
      "Ο αρχαιολογικός χώρος του Σουνίου περιλαμβάνει τον ναό του Ποσειδώνα, σε ακρωτήριο με θέα στο Αιγαίο. Είναι πολιτιστική επίσκεψη με σύντομο περίπατο στον χώρο, όχι σηματοδοτημένη πεζοπορική διαδρομή.",
    highlights: ["Ναός Ποσειδώνα", "Ακρωτήριο Σουνίου", "Θέα στο Αιγαίο"],
    tip: "Το ωράριο λειτουργίας αλλάζει ανά εποχή. Έλεγξε την επίσημη ενημέρωση πριν την επίσκεψη, ειδικά αν σχεδιάζεις να δεις το ηλιοβασίλεμα."
  },
  {
    id: "pelion",
    name: "Μονοπάτια Πηλίου",
    area: "Μακρινίτσα, Θεσσαλία",
    region: "Θεσσαλία",
    landscapes: ["Βουνό", "Δάσος", "Θάλασσα"],
    trails: ["Δασικά μονοπάτια", "Πέτρινα χωριά"],
    activity: "Πεζοπορία",
    difficulty: "Μέτρια",
    duration: "Μισή μέρα",
    hours: 5,
    distanceKm: 10,
    route: {
      start: "Makrinitsa Square, Pelion, Greece",
      waypoints: ["Stagiates, Pelion, Greece"],
      end: "Portaria Square, Pelion, Greece"
    },
    elevation: 600,
    lat: 39.4,
    lon: 22.98,
    image: "images/pelion.jpg",
    imageCredit: "Stathis floros",
    imageLicense: "CC BY-SA 4.0",
    imageLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Waterfall_in_Pelion_2.jpg",
    gallery: [
      {
        image: "images/gallery/pelion.jpg",
        credit: "Athinavaitsi",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Pelion,_View_of_Pagasetic_Gulf.jpg"
      }
    ],
    description:
      "Πλακόστρωτα μονοπάτια μέσα σε καστανιές και πλατάνια, που ενώνουν πέτρινα χωριά με θέα στον Παγασητικό.",
    highlights: ["Καλντερίμι Μακρινίτσας", "Πλατεία Πορταριάς", "Θέα στον Βόλο"],
    tip: "Το φθινόπωρο τα χρώματα του δάσους είναι εντυπωσιακά."
  },
  {
    id: "lousios",
    name: "Φαράγγι του Λούσιου",
    area: "Αρκαδία, Πελοπόννησος",
    region: "Πελοπόννησος",
    landscapes: ["Βουνό", "Δάσος"],
    trails: ["Φαράγγια", "Λίμνες & ποτάμια", "Δασικά μονοπάτια"],
    activity: "Πεζοπορία",
    difficulty: "Μέτρια",
    duration: "Μισή μέρα",
    hours: 5,
    distanceKm: 13,
    route: {
      start: "Dimitsana Square, Greece",
      waypoints: ["Prodromos Monastery, Lousios Gorge, Greece"],
      end: "Stemnitsa Square, Greece"
    },
    elevation: 500,
    lat: 37.55,
    lon: 22.04,
    image: "images/lousios.jpg",
    gallery: [
      {
        image: "images/gallery/lousios.jpg",
        credit: "Nochoje",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lousios_River.jpg"
      }
    ],
    description:
      "Μέρος του Menalon Trail: ποτάμι, μοναστήρια σκαρφαλωμένα στα βράχια και πυκνή βλάστηση.",
    highlights: ["Μονή Φιλοσόφου", "Μονή Προδρόμου", "Αρχαία Γόρτυνα"],
    tip: "Το μονοπάτι είναι σηματοδοτημένο — ακολούθησε τα σήματα Menalon Trail."
  },
  {
    id: "olympus",
    name: "Όλυμπος – Καταφύγιο Α",
    area: "Πιερία, Μακεδονία",
    region: "Μακεδονία",
    landscapes: ["Βουνό", "Δάσος"],
    trails: ["Κορυφές", "Δασικά μονοπάτια"],
    activity: "Πεζοπορία",
    difficulty: "Δύσκολη",
    duration: "Ολόκληρη μέρα",
    hours: 8,
    distanceKm: 9,
    route: {
      start: "Prionia parking lot, Mount Olympus, Greece",
      waypoints: [],
      end: "Spilios Agapitos Refuge, Mount Olympus, Greece"
    },
    elevation: 1050,
    lat: 40.08,
    lon: 22.38,
    image: "images/olympus.jpg",
    gallery: [
      {
        image: "images/gallery/olympus.jpg",
        credit: "Giorgos Kollias",
        license: "Public domain",
        licenseUrl: "",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mountain_Olympus_snowy.JPG"
      }
    ],
    description:
      "Ανάβαση από τα Πριόνια στο καταφύγιο Σπήλιος Αγαπητός μέσα σε δάσος από μαύρη πεύκη, στο βουνό των θεών.",
    highlights: ["Πηγή Πριονίων", "Καταφύγιο Σπήλιος Αγαπητός", "Θέα στις κορυφές"],
    tip: "Ο καιρός αλλάζει γρήγορα στο βουνό — πάρε αντιανεμικό ακόμα και το καλοκαίρι."
  },
  {
    id: "sarakiniko",
    name: "Σαρακήνικο",
    area: "Μήλος, Κυκλάδες",
    region: "Κυκλάδες",
    landscapes: ["Θάλασσα", "Νησί"],
    trails: [],
    activity: "Παραλία",
    difficulty: "Εύκολη",
    duration: "Λίγες ώρες",
    hours: 3,
    distanceKm: 1,
    route: {
      start: "Sarakiniko parking area, Milos, Greece",
      waypoints: [],
      end: "Sarakiniko Sea Caves, Milos, Greece"
    },
    elevation: 20,
    lat: 36.75,
    lon: 24.44,
    image: "images/sarakiniko.jpg",
    gallery: [
      {
        image: "images/gallery/sarakiniko.jpg",
        credit: "Zde",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Sarakiniko_beach,_Milos,_15M6409.jpg"
      }
    ],
    description:
      "Σεληνιακό τοπίο από λευκά ηφαιστειακά πετρώματα και καταγάλανα νερά στη βόρεια ακτή της Μήλου.",
    highlights: ["Λευκοί βράχοι", "Θαλάσσιες σπηλιές", "Ναυάγιο Αλίκη"],
    tip: "Με βοριά η θάλασσα έχει κύμα — προτίμησε μέρα με νηνεμία."
  }
];

/* Οι περιοχές βγαίνουν αυτόματα από τους προορισμούς */
var REGIONS = DESTINATIONS.map(function (d) {
  return d.region;
}).filter(function (r, i, all) {
  return all.indexOf(r) === i;
});

function getDestination(id) {
  for (var i = 0; i < DESTINATIONS.length; i++) {
    if (DESTINATIONS[i].id === id) return DESTINATIONS[i];
  }
  return null;
}

/* --------------------------------------------------------------------------
   ΈΤΟΙΜΕΣ ΟΜΑΔΙΚΕΣ ΕΚΔΡΟΜΕΣ (demo)
   Οι ημερομηνίες υπολογίζονται από τη σημερινή μέρα, ώστε το demo να είναι
   πάντα "επερχόμενο".
   -------------------------------------------------------------------------- */
function seedTrips() {
  return [
    {
      id: "t-vikos",
      destinationId: "vikos",
      date: addDays(3),
      time: "08:00",
      meetingPoint: "Πλατεία Μονοδενδρίου",
      organizer: { name: "Νίκος Π.", email: "nikos@treko.gr" },
      participants: [
        { name: "Νίκος Π.", email: "nikos@treko.gr" },
        { name: "Ελένη Δ." },
        { name: "Άρης Κ." },
        { name: "Φωτεινή Μ." },
        { name: "Στέλιος Β." }
      ],
      description: "Διάσχιση από Μονοδένδρι προς Πάπιγκο με στάση στις πηγές του Βοϊδομάτη.",
      messages: [
        {
          id: "m1",
          author: { name: "Νίκος Π.", email: "nikos@treko.gr" },
          text: "Καλησπέρα σε όλους! Θα έχω ένα αυτοκίνητο για τη μεταφορά από το Πάπιγκο.",
          at: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: "m2",
          author: { name: "Ελένη Δ." },
          text: "Τέλεια! Χρειάζονται μπατόν;",
          at: new Date(Date.now() - 80000000).toISOString()
        }
      ]
    },
    {
      id: "t-plastira",
      destinationId: "plastira",
      date: addDays(5),
      time: "10:00",
      meetingPoint: "Φράγμα Ταυρωπού",
      organizer: { name: "Κατερίνα Λ." },
      participants: [{ name: "Κατερίνα Λ." }, { name: "Γιάννης Τ." }, { name: "Μαρίνα Σ." }],
      description: "Χαλαρή βόλτα με ποδήλατα γύρω από τη λίμνη και φαγητό στο Νεοχώρι.",
      messages: []
    },
    {
      id: "t-meteora",
      destinationId: "meteora",
      date: addDays(6),
      time: "16:00",
      meetingPoint: "Κεντρική πλατεία Καστρακίου",
      organizer: { name: "Γιώργος Μ." },
      participants: [
        { name: "Γιώργος Μ." },
        { name: "Δανάη Ρ." },
        { name: "Πέτρος Λ." },
        { name: "Ιωάννα Κ." },
        { name: "Μιχάλης Ζ." },
        { name: "Χαρά Π." },
        { name: "Λευτέρης Ν." }
      ],
      description: "Ανάβαση από τα παλιά μονοπάτια των μοναχών και ηλιοβασίλεμα στα Μετέωρα.",
      messages: []
    },
    {
      id: "t-sounion",
      destinationId: "sounion",
      date: addDays(2),
      time: "15:00",
      meetingPoint: "Είσοδος αρχαιολογικού χώρου Σουνίου",
      organizer: { name: "Σοφία Κ." },
      participants: [
        { name: "Σοφία Κ." },
        { name: "Αλέξης Β." },
        { name: "Νεφέλη Χ." },
        { name: "Θοδωρής Ι." },
        { name: "Ρένα Α." },
        { name: "Βασίλης Ε." }
      ],
      description: "Απογευματινή επίσκεψη στον αρχαιολογικό χώρο για τον ναό και τη θέα στο Αιγαίο.",
      messages: []
    },
    {
      id: "t-lousios",
      destinationId: "lousios",
      date: addDays(10),
      time: "09:00",
      meetingPoint: "Δημητσάνα, πλατεία",
      organizer: { name: "Δημήτρης Α." },
      participants: [{ name: "Δημήτρης Α." }, { name: "Ζωή Φ." }],
      description: "Menalon Trail από Δημητσάνα έως Στεμνίτσα με επίσκεψη στα μοναστήρια.",
      messages: []
    },
    {
      id: "t-olympus",
      destinationId: "olympus",
      date: addDays(13),
      time: "07:30",
      meetingPoint: "Πάρκινγκ Πριονίων",
      organizer: { name: "Άννα Γ." },
      participants: [{ name: "Άννα Γ." }, { name: "Κώστας Μ." }, { name: "Λίνα Β." }],
      description: "Ανάβαση στο καταφύγιο Α με διανυκτέρευση. Απαιτείται καλή φυσική κατάσταση.",
      messages: []
    }
  ];
}

/* Προτιμήσεις χρήστη */
var EMPTY_PREFS = { trails: [], difficulty: null, duration: null, company: null };

function normalizePrefs(prefs) {
  prefs = prefs || {};
  return {
    trails: Array.isArray(prefs.trails) ? prefs.trails : [],
    difficulty: prefs.difficulty || null,
    duration: prefs.duration || null,
    company: prefs.company || null
  };
}

var DEFAULT_FILTERS = {
  query: "",
  regions: [],
  activities: [],
  difficulties: [],
  durations: [],
  weather: null,
  groupOnly: false
};
