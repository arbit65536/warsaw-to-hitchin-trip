/* Warsaw -> London December 2026 Public Transport Dataset (Trains, Coaches & Foot-Passenger Ferries) */
const TRIP_DATA = {
  meta: {
    origin: "Warsaw, Poland",
    destination: "Hitchin, Hertfordshire (UK)",
    targetArrival: "2026-12-22",
    createdOn: "2026-12-12"
  },
  exchangeRates: {
    EUR: { symbol: "€", rate: 1 },
    PLN: { symbol: "zł", rate: 4.28 },
    GBP: { symbol: "£", rate: 0.84 }
  },
  bookingTiers: {
    advance: { label: "Advance Saver (-15%)", multiplier: 0.85 },
    midDec: { label: "Mid-Dec Typical", multiplier: 1.0 },
    lastMinute: { label: "Last-Minute Peak (+30%)", multiplier: 1.3 }
  },
  excludedCities: [
    { name: "Berlin", coords: [52.52, 13.405], note: "Quick train transfer at Berlin Hbf or coach bypass — no overnight stay" },
    { name: "Frankfurt", coords: [50.1109, 8.6821], note: "Well south of northern & central corridors — skipped" },
    { name: "Amsterdam", coords: [52.3676, 4.9041], note: "Bypassed via Rotterdam / Delft — no overnight stay" },
    { name: "Paris", coords: [48.8566, 2.3522], note: "Skipped completely — coastal Channel crossings only" }
  ],
  majorCities: [
    { name: "Warsaw", country: "PL", coords: [52.2297, 21.0122] },
    { name: "Poznań", country: "PL", coords: [52.4064, 16.9252] },
    { name: "Wrocław", country: "PL", coords: [51.1079, 17.0385] },
    { name: "Kraków", country: "PL", coords: [50.0647, 19.9450] },
    { name: "Gdańsk", country: "PL", coords: [54.3520, 18.6466] },
    { name: "Hamburg", country: "DE", coords: [53.5511, 9.9937] },
    { name: "Hannover", country: "DE", coords: [52.3759, 9.7320] },
    { name: "Cologne", country: "DE", coords: [50.9375, 6.9603] },
    { name: "Dresden", country: "DE", coords: [51.0504, 13.7373] },
    { name: "Munich", country: "DE", coords: [48.1351, 11.5820] },
    { name: "Prague", country: "CZ", coords: [50.0755, 14.4378] },
    { name: "Rotterdam", country: "NL", coords: [51.9244, 4.4777] },
    { name: "Utrecht", country: "NL", coords: [52.0907, 5.1214] },
    { name: "Antwerp", country: "BE", coords: [51.2194, 4.4025] },
    { name: "Brussels", country: "BE", coords: [50.8503, 4.3517] },
    { name: "Luxembourg", country: "LU", coords: [49.6116, 6.1319] },
    { name: "Lille", country: "FR", coords: [50.6292, 3.0573] },
    { name: "Calais", country: "FR", coords: [50.9513, 1.8587] },
    { name: "Reims", country: "FR", coords: [49.2583, 4.0317] },
    { name: "Rouen", country: "FR", coords: [49.4432, 1.0999] },
    { name: "London", country: "UK", coords: [51.5074, -0.1278] },
    { name: "Hitchin", country: "UK", coords: [51.9532, -0.2646] },
    { name: "Dover", country: "UK", coords: [51.1279, 1.3134] },
    { name: "Dieppe", country: "FR", coords: [49.922, 1.0775] },
    { name: "Newhaven", country: "UK", coords: [50.7939, 0.0507] },
    { name: "Canterbury", country: "UK", coords: [51.2802, 1.0789] },
    { name: "Bremen", country: "DE", coords: [53.0793, 8.8017] },
    { name: "Münster", country: "DE", coords: [51.9607, 7.6261] },
    { name: "Aachen", country: "DE", coords: [50.7753, 6.0839] },
    { name: "Maastricht", country: "NL", coords: [50.8514, 5.6910] },
    { name: "Erfurt", country: "DE", coords: [50.9848, 11.0299] },
    { name: "Arras", country: "FR", coords: [50.2910, 2.7775] },
    { name: "Brighton", country: "UK", coords: [50.8225, -0.1372] },
    { name: "Oxford", country: "UK", coords: [51.7520, -1.2577] },
    { name: "Cambridge", country: "UK", coords: [52.2053, 0.1218] },
    { name: "Birmingham", country: "UK", coords: [52.4862, -1.8904] },
    { name: "Manchester", country: "UK", coords: [53.4808, -2.2426] },
    { name: "Bristol", country: "UK", coords: [51.4545, -2.5879] },
    { name: "Edinburgh", country: "UK", coords: [55.9533, -3.1883] }
  ],
  routes: [
    {
      id: "dutchflyer-sleeper",
      number: 1,
      tags: ["rail", "sleeper", "budget"],
      name: '"Dutchflyer" Rail & Sail North Sea Sleeper',
      badge: "Best Ferry & Morning Arrival",
      color: "#1D4ED8",
      colorSoft: "rgba(29, 78, 216, 0.12)",
      modesSummary: "PKP/DB Trains • RET Metro B • Stena Ferry • Greater Anglia → Great Northern",
      transfersSummary: "3 rail/metro changes + 1 sea cabin (bypasses London!)",
      daysCount: 2,
      nightsCount: 1,
      recommendedDepDate: "2026-12-21",
      departureStation: "Warszawa Centralna",
      departureTimeLabel: "05:55 CET",
      overnightSummary: "Stena Line Private Cabin + Delft Dinner",
      ferryOperator: "Hook of Holland → Harwich (Stena Line Overnight)",
      ferrySummary: "8h 30m North Sea sleeper ferry",
      transitHours: 14.6,
      ferryHours: 10.2,
      restHours: 4.0,
      totalDoorToDoorHours: 28.8,
      arrivalStation: "Hitchin Station (via Cambridge)",
      arrivalTimeLabel: "~09:55 GMT",
      arrivalDayOffset: 1,
      stenaBaseRailSail: 88,
      stenaCabinCost: 72,
      baseCosts: {
        continental: 95,
        seaFerry: 160,
        ukLocal: 22,
        hotels: 0,
        food: 60
      },
      costRange: [285, 410],
      ratings: { scenic: 4, comfort: 5, budget: 4 },
      summary:
        "Ideal for Hitchin because you bypass London completely! Ride EuroCity/ICE trains to Rotterdam, dine beside Delft's candlelit canals, sleep in a Stena Line cabin across the North Sea, then use your included Dutchflyer ticket to ride Greater Anglia to Cambridge and hop 35 minutes on Great Northern straight into Hitchin by ~09:55 GMT.",
      pros: [
        "Bypasses London completely — Harwich → Cambridge is included in Dutchflyer + just ~€12 to Hitchin",
        "Arrives Hitchin Station at ~09:55 GMT on Dec 22 with the entire day ahead",
        "RET Metro Line B stops directly at Hoek van Holland Haven ferry terminal — zero port taxis needed",
        "Private en-suite cabin eliminates a hotel night (€0 hotel cost)"
      ],
      cons: [
        "Full ~12h 20m daytime train ride from Warsaw to Rotterdam/Delft on Day 1",
        "Stena Line overnight cabins must be booked early — solo/double cabins sell out before Christmas"
      ],
      stops: [
        {
          name: "Warszawa Centralna",
          country: "Poland",
          coords: [52.2288, 21.0033],
          role: "Train Departure",
          note: "05:55 CET EuroCity (EC) departure toward Berlin."
        },
        {
          name: "Berlin Hbf (Transfer)",
          country: "Germany",
          coords: [52.5251, 13.3694],
          role: "Platform Change",
          note: "Quick station-only transfer onto westbound ICE — no overnight stay."
        },
        {
          name: "Delft (Dinner Stroll)",
          country: "Netherlands",
          coords: [52.0067, 4.3563],
          role: "Scenic Stop",
          note: "15 min from Rotterdam by NS train; enjoy candlelit winter canals & Vermeer Square."
        },
        {
          name: "Hoek van Holland Haven",
          country: "Netherlands",
          coords: [51.9746, 4.1292],
          role: "Ferry Terminal",
          note: "Reached directly by RET Metro Line B; Stena Line sails 22:00 CET."
        },
        {
          name: "Harwich International",
          country: "United Kingdom",
          coords: [51.9465, 1.2537],
          role: "UK Rail & Ferry Port",
          note: "Dock 06:30 GMT, clear UK border (Passport + UK Visa), step right onto Greater Anglia train."
        },
        {
          name: "Cambridge (Quick Change)",
          country: "United Kingdom",
          coords: [52.1942, 0.1376],
          role: "UK Rail Hub",
          note: "Included in Dutchflyer via Ipswich; switch to Great Northern train to Hitchin (~€12)."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "Arrive ~09:55 GMT directly in Hitchin without entering London!"
        }
      ],
      railSegments: [
        [
          [52.2288, 21.0033],
          [52.408, 16.912],
          [52.34, 14.55],
          [52.5251, 13.3694],
          [52.3767, 9.741],
          [52.273, 8.061],
          [52.09, 5.11],
          [51.9244, 4.4692],
          [52.0067, 4.3563],
          [51.9244, 4.4692],
          [51.9746, 4.1292]
        ],
        [
          [51.9465, 1.2537],
          [52.051, 1.144],
          [52.1942, 0.1376],
          [51.9532, -0.2646]
        ]
      ],
      coachSegments: [],
      seaSegments: [
        [
          [51.9746, 4.1292],
          [51.97, 2.7],
          [51.9465, 1.2537]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Delft / Rotterdam",
          mode: "rail",
          modeLabel: "PKP EC + DB ICE",
          duration: "12h 20m",
          coords: [
            [52.2288, 21.0033],
            [52.408, 16.912],
            [52.34, 14.55],
            [52.5251, 13.3694],
            [52.3767, 9.741],
            [52.273, 8.061],
            [52.09, 5.11],
            [51.9244, 4.4692],
            [52.0067, 4.3563]
          ]
        },
        {
          from: "Delft",
          to: "Hook of Holland",
          mode: "rail",
          modeLabel: "NS + RET Metro B",
          duration: "45m",
          coords: [
            [52.0067, 4.3563],
            [51.9244, 4.4692],
            [51.9746, 4.1292]
          ]
        },
        {
          from: "Hook of Holland",
          to: "Harwich",
          mode: "sea",
          modeLabel: "Stena Line Cabin",
          duration: "8h 30m",
          coords: [
            [51.9746, 4.1292],
            [51.97, 2.7],
            [51.9465, 1.2537]
          ]
        },
        {
          from: "Harwich",
          to: "Cambridge → Hitchin",
          mode: "rail",
          modeLabel: "Greater Anglia + Great Northern",
          duration: "2h 30m",
          coords: [
            [51.9465, 1.2537],
            [52.051, 1.144],
            [52.1942, 0.1376],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "DB International (Warsaw → Rotterdam/Delft)", note: "EC/ICE Sparpreis Europa", url: "https://int.bahn.de/en" },
        { label: "NS Dutch Rail & RET Metro B", note: "Delft & Hoek van Holland Haven", url: "https://www.ret.nl/en" },
        { label: "Stena Line Dutchflyer (Ferry + Cabin + Cambridge)", note: "Hook of Holland → Harwich → Cambridge", url: "https://www.stenaline.co.uk/rail-and-sail/to-holland" },
        { label: "Great Northern (Cambridge → Hitchin)", note: "35-min direct train (0 booking fee)", url: "https://www.greatnorthernrail.com" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Warsaw → Delft Canal Dinner → Stena Line Sleeper",
          offsetDays: 0,
          transitMeta: "~12h 20m EC/ICE rail + Metro Line B",
          operators: "PKP Intercity EC → DB ICE → NS Sprinter / RET Metro Line B",
          timeline: [
            { time: "05:55 CET", text: "Board EuroCity train at Warszawa Centralna bound for Berlin Hbf (~€95 through-fare via DB Sparpreis)." },
            { time: "11:45 CET", text: "Quick platform change at Berlin Hbf (no stay) onto westbound ICE/IC toward the Netherlands." },
            { time: "18:15 CET", text: "Arrive Rotterdam Centraal; hop a 15-min train to Delft for a cozy canal-side winter dinner." },
            { time: "20:15 CET", text: "Take RET Metro Line B straight to Hoek van Holland Haven; check in for Stena Line with Passport, UK Visa & EU TRC." },
            { time: "22:00 CET", text: "Sail out into the North Sea! Sleep in your private en-suite cabin (€160 total Dutchflyer + cabin)." }
          ],
          highlight: "Budget tip: Replace the Day 1 train with a Sun evening FlixBus Warsaw → Rotterdam (~€55) to cut total cost to ~€285."
        },
        {
          dayTitle: "Day 2: Harwich → Cambridge → Hitchin Station",
          offsetDays: 1,
          transitMeta: "~2h 30m UK Rail via Cambridge (London bypassed!)",
          operators: "Stena Line → Greater Anglia (to Cambridge) → Great Northern",
          timeline: [
            { time: "06:30 GMT", text: "Disembark at Harwich International Port and clear UK Border Force (Passport + UK Visa)." },
            { time: "07:10 GMT", text: "Board Greater Anglia rail from Harwich toward Cambridge (covered by Dutchflyer)." },
            { time: "09:15 → 09:55 GMT", text: "Quick connection at Cambridge onto Great Northern (~€12) straight into Hitchin Station." }
          ],
          highlight: "Because you're heading to Hitchin, Harwich → Cambridge → Hitchin skips central London entirely and saves time!"
        }
      ]
    },
    {
      id: "bruges-foot-ferry",
      number: 2,
      tags: ["coach", "budget"],
      name: "Bruges Winter Glow & White Cliffs Ferry",
      badge: "Best Value Scenic Stopover",
      color: "#B45309",
      colorSoft: "rgba(180, 83, 9, 0.12)",
      modesSummary: "Overnight FlixBus • SNCB/TER Rail • P&O Foot Ferry • HS1 Train",
      transfersSummary: "Bus → Hotel → Rail → Shuttle → Ferry → Bus 66 → HS1",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Zachodnia",
      departureTimeLabel: "18:30 CET",
      overnightSummary: "Coach Night + Bruges Boutique Hotel (BE)",
      ferryOperator: "Calais → Dover (P&O Ferries Foot Passenger)",
      ferrySummary: "1h 30m White Cliffs crossing",
      transitHours: 24.75,
      ferryHours: 3.5,
      restHours: 18.5,
      totalDoorToDoorHours: 46.75,
      arrivalStation: "Hitchin Station (via St Pancras)",
      arrivalTimeLabel: "~16:10 GMT",
      arrivalDayOffset: 2,
      baseCosts: {
        continental: 77,
        seaFerry: 22,
        ukLocal: 47,
        hotels: 105,
        food: 65
      },
      costRange: [270, 385],
      ratings: { scenic: 5, comfort: 3, budget: 5 },
      summary:
        "Pairs a cheap overnight FlixBus straight into medieval Bruges with a full afternoon and evening at Europe's Winter Glow light festival, followed by a relaxed morning train to Calais, the classic P&O foot-passenger Channel ferry past the White Cliffs, and a 66-minute High-Speed train into London St Pancras.",
      pros: [
        "Unbeatable scenic-to-cost ratio (~€300 total including a real hotel night in Bruges!)",
        "18+ hours in Bruges for Winter Glow light installations, canals, and Belgian chocolates",
        "Arrives London St Pancras at 15:21 GMT in afternoon daylight via High-Speed 1"
      ],
      cons: [
        "Includes a 20h 30m overnight FlixBus leg from Warsaw to Bruges",
        "Requires departing Sunday evening Dec 20 to reach London on Tuesday Dec 22"
      ],
      stops: [
        {
          name: "Warszawa Zachodnia",
          country: "Poland",
          coords: [52.2196, 20.9628],
          role: "Coach Departure",
          note: "18:30 CET overnight FlixBus departure toward Belgium (~€55)."
        },
        {
          name: "Bruges (Overnight)",
          country: "Belgium",
          coords: [51.2093, 3.2247],
          role: "Scenic Hotel Stop",
          note: "Arrive ~15:00 CET; enjoy Winter Glow light trail, Minnewater Lake & Grote Markt."
        },
        {
          name: "Calais-Ville & Port",
          country: "France",
          coords: [50.9665, 1.8693],
          role: "Foot-Passenger Ferry",
          note: "FREE Balad'in shuttle (Mon–Sat) from Calais-Ville to P&O Terminal. Check-in closes 90 min prior!"
        },
        {
          name: "Dover Eastern Docks",
          country: "United Kingdom",
          coords: [51.1279, 1.3264],
          role: "UK Ferry Arrival",
          note: "Take Stagecoach Bus 66 (~£3) outside the terminal to Dover Priory station."
        },
        {
          name: "London St Pancras (Transfer)",
          country: "United Kingdom",
          coords: [51.5319, -0.1263],
          role: "Same-Station Transfer",
          note: "Southeastern HS1 arrives 15:21 GMT; walk downstairs to Thameslink platforms (zero Tube needed!)."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "33-minute direct Thameslink train from St Pancras arrives ~16:10 GMT."
        }
      ],
      railSegments: [
        [
          [51.2093, 3.2247],
          [50.829, 3.265],
          [50.636, 3.07],
          [50.74, 2.25],
          [50.951, 1.852],
          [50.9665, 1.8693]
        ],
        [
          [51.1279, 1.3264],
          [51.1255, 1.3055],
          [51.14, 0.875],
          [51.44, 0.32],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      coachSegments: [
        [
          [52.2196, 20.9628],
          [52.39, 16.91],
          [52.33, 13.38],
          [52.37, 9.73],
          [51.51, 7.46],
          [51.44, 5.47],
          [51.22, 4.4],
          [51.05, 3.72],
          [51.2093, 3.2247]
        ]
      ],
      seaSegments: [
        [
          [50.9665, 1.8693],
          [51.04, 1.58],
          [51.1279, 1.3264]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Bruges",
          mode: "coach",
          modeLabel: "Overnight FlixBus",
          duration: "20h 30m",
          coords: [
            [52.2196, 20.9628],
            [52.39, 16.91],
            [52.33, 13.38],
            [52.37, 9.73],
            [51.51, 7.46],
            [51.44, 5.47],
            [51.22, 4.4],
            [51.05, 3.72],
            [51.2093, 3.2247]
          ]
        },
        {
          from: "Bruges",
          to: "Calais Port",
          mode: "rail",
          modeLabel: "SNCB/TER + Balad'in",
          duration: "2h 15m",
          coords: [
            [51.2093, 3.2247],
            [50.829, 3.265],
            [50.636, 3.07],
            [50.74, 2.25],
            [50.951, 1.852],
            [50.9665, 1.8693]
          ]
        },
        {
          from: "Calais",
          to: "Dover",
          mode: "sea",
          modeLabel: "P&O Foot Ferry",
          duration: "1h 30m",
          coords: [
            [50.9665, 1.8693],
            [51.04, 1.58],
            [51.1279, 1.3264]
          ]
        },
        {
          from: "Dover",
          to: "St Pancras → Hitchin",
          mode: "rail",
          modeLabel: "Bus 66 + HS1 + Thameslink",
          duration: "1h 55m",
          coords: [
            [51.1279, 1.3264],
            [51.1255, 1.3055],
            [51.14, 0.875],
            [51.44, 0.32],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "FlixBus (Warsaw → Bruges)", note: "Overnight coach", url: "https://www.flixbus.co.uk/" },
        { label: "SNCB / B-Europe (Bruges → Calais-Ville)", note: "Regional cross-border rail", url: "https://www.b-europe.com/EN" },
        { label: "P&O Ferries (Calais → Dover Foot Passenger)", note: "Online-only booking, 90m cutoff", url: "https://www.poferries.com/en/routes/dover-to-calais" },
        { label: "Southeastern / Thameslink (Dover → Hitchin)", note: "HS1 + 33m Thameslink via St Pancras", url: "https://www.southeasternrailway.co.uk" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Overnight Coach from Warsaw",
          offsetDays: 0,
          transitMeta: "Overnight FlixBus (~€55)",
          operators: "FlixBus (Warszawa Zachodnia → Brugge)",
          timeline: [
            { time: "18:30 CET", text: "Board overnight FlixBus at Warszawa Zachodnia (pack neck pillow, snacks & power bank)." },
            { time: "Night", text: "Cross Poland and northern Germany overnight — bypasses Berlin with no hotel cost." }
          ],
          highlight: "Sleeping on the westbound leg buys you a full golden afternoon in Bruges."
        },
        {
          dayTitle: "Day 2: Arrive Bruges → Winter Glow Light Festival",
          offsetDays: 1,
          transitMeta: "Arrive ~15:00 CET + Hotel Night",
          operators: "FlixBus + Boutique Guesthouse (€105)",
          timeline: [
            { time: "15:00 CET", text: "Arrive at Bruges Station (Koning Albert I-laan); drop bags at your hotel (~€105)." },
            { time: "16:30–22:00 CET", text: "Walk Bruges's Winter Glow light trail, ice-skate on Minnewater Lake, and sip Belgian hot chocolate on the Grote Markt." }
          ],
          highlight: "Bruges in late December feels like a living Flemish painting lit by thousands of canal reflections."
        },
        {
          dayTitle: "Day 3: Bruges → Calais Ferry → St Pancras → Hitchin",
          offsetDays: 2,
          transitMeta: "2h 15m Rail + 1h 30m Ferry + 1h 06m HS1 + 33m Thameslink",
          operators: "SNCB/TER → Balad'in → P&O → Bus 66 → HS1 → Thameslink",
          timeline: [
            { time: "08:30 CET", text: "Morning train Bruges → Kortrijk/Lille → Calais-Ville (€22)." },
            { time: "10:55 CET", text: "Ride the FREE Balad'in shuttle from Calais-Ville to the P&O Ferry Terminal (strict 90-min cutoff before 12:35 sailing!)." },
            { time: "12:35 CET → 13:05 GMT", text: "Sail Calais → Dover with P&O (€22 advance online). Watch the White Cliffs rise over the Channel." },
            { time: "13:45 GMT", text: "Catch Stagecoach Bus 66 (~£3) from the ferry terminal to Dover Priory Station." },
            { time: "14:15 → 16:10 GMT", text: "Southeastern HS1 into London St Pancras (15:21), then walk downstairs for the direct 33-min Thameslink train (+€16) to Hitchin!" }
          ],
          highlight: "St Pancras connects directly to Hitchin via Thameslink inside the exact same station complex — no London Tube needed."
        }
      ]
    },
    {
      id: "all-rail-harz-ghent",
      number: 3,
      tags: ["rail"],
      name: "All-Rail Harz Mountains, Ghent & Channel Ferry",
      badge: "Zero Buses • 100% Rail & Sea",
      color: "#0F766E",
      colorSoft: "rgba(15, 118, 110, 0.12)",
      modesSummary: "PKP EC • DB ICE • NMBS IC • P&O Foot Ferry • Southeastern HS1",
      transfersSummary: "100% Rail + Foot-Passenger Ferry (no coaches)",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Centralna",
      departureTimeLabel: "07:55 CET",
      overnightSummary: "Goslar (DE) & Ghent (BE) Hotels",
      ferryOperator: "Calais → Dover (P&O Ferries Foot Passenger)",
      ferrySummary: "1h 30m White Cliffs crossing",
      transitHours: 21.25,
      ferryHours: 3.5,
      restHours: 33.0,
      totalDoorToDoorHours: 57.75,
      arrivalStation: "Hitchin Station (via St Pancras)",
      arrivalTimeLabel: "~16:40 GMT",
      arrivalDayOffset: 2,
      baseCosts: {
        continental: 150,
        seaFerry: 22,
        ukLocal: 47,
        hotels: 200,
        food: 95
      },
      costRange: [450, 605],
      ratings: { scenic: 5, comfort: 5, budget: 2 },
      summary:
        "Zero overnight buses and maximum rail comfort. Travel purely by EuroCity and ICE trains with two fairytale hotel stops: Goslar's snowy Harz Christmas forest market (Night 1) and medieval Ghent's illuminated canals (Night 2), before crossing the Channel on P&O and arriving at London St Pancras.",
      pros: [
        "100% trains + sea ferry — zero overnight buses, maximum legroom and scenic windows",
        "Two unhurried UNESCO winter towns: Goslar (Germany) and Ghent (Belgium)",
        "Optional Brussels → London Eurostar upgrade available if you want direct 2h rail instead of the ferry"
      ],
      cons: [
        "Highest total cost (~€498) due to 2 hotel nights and multi-country rail fares",
        "Requires Sunday Dec 20 morning departure from Warsaw to arrive Tuesday Dec 22 afternoon"
      ],
      stops: [
        {
          name: "Warszawa Centralna",
          country: "Poland",
          coords: [52.2288, 21.0033],
          role: "Train Departure",
          note: "07:55 CET EuroCity departure; book DB Sparpreis Europa with seat reservation."
        },
        {
          name: "Goslar (Night 1)",
          country: "Germany",
          coords: [51.906, 10.4292],
          role: "Overnight Hotel 1",
          note: "Arrive 16:50 CET; half-timbered UNESCO old town & Weihnachtswald pine market."
        },
        {
          name: "Ghent (Night 2)",
          country: "Belgium",
          coords: [51.0543, 3.7174],
          role: "Overnight Hotel 2",
          note: "Arrive 16:40 CET at Gent-Sint-Pieters; lit Gravensteen Castle & Graslei canals."
        },
        {
          name: "Calais-Ville & Port",
          country: "France",
          coords: [50.9665, 1.8693],
          role: "Foot-Passenger Ferry",
          note: "11:15 CET arrival; FREE Balad'in shuttle to P&O 13:15 sailing (check in 90 min before)."
        },
        {
          name: "Dover Priory",
          country: "United Kingdom",
          coords: [51.1255, 1.3055],
          role: "UK Rail Transfer",
          note: "Bus 66 from Eastern Docks → Southeastern HS1 train."
        },
        {
          name: "London St Pancras (Transfer)",
          country: "United Kingdom",
          coords: [51.5319, -0.1263],
          role: "Same-Station Transfer",
          note: "Arrive 15:51 GMT; walk downstairs to Thameslink for direct 33-min train to Hitchin."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "Direct Thameslink arrives ~16:40 GMT."
        }
      ],
      railSegments: [
        [
          [52.2288, 21.0033],
          [52.408, 16.912],
          [52.34, 14.55],
          [52.5251, 13.3694],
          [52.13, 11.627],
          [51.906, 10.4292],
          [52.3767, 9.741],
          [51.517, 7.459],
          [50.943, 6.958],
          [50.835, 4.336],
          [51.0543, 3.7174],
          [50.636, 3.07],
          [50.951, 1.852],
          [50.9665, 1.8693]
        ],
        [
          [51.1279, 1.3264],
          [51.1255, 1.3055],
          [51.14, 0.875],
          [51.44, 0.32],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      coachSegments: [],
      seaSegments: [
        [
          [50.9665, 1.8693],
          [51.04, 1.58],
          [51.1279, 1.3264]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Goslar",
          mode: "rail",
          modeLabel: "PKP EC + DB Regional",
          duration: "8h 55m",
          coords: [
            [52.2288, 21.0033],
            [52.408, 16.912],
            [52.34, 14.55],
            [52.5251, 13.3694],
            [52.13, 11.627],
            [51.906, 10.4292]
          ]
        },
        {
          from: "Goslar",
          to: "Ghent",
          mode: "rail",
          modeLabel: "DB ICE + NMBS IC",
          duration: "7h 35m",
          coords: [
            [51.906, 10.4292],
            [52.3767, 9.741],
            [51.517, 7.459],
            [50.943, 6.958],
            [50.835, 4.336],
            [51.0543, 3.7174]
          ]
        },
        {
          from: "Ghent",
          to: "Calais Port",
          mode: "rail",
          modeLabel: "SNCB/TER + Balad'in",
          duration: "2h 35m",
          coords: [
            [51.0543, 3.7174],
            [50.636, 3.07],
            [50.951, 1.852],
            [50.9665, 1.8693]
          ]
        },
        {
          from: "Calais",
          to: "Dover",
          mode: "sea",
          modeLabel: "P&O Foot Ferry",
          duration: "1h 30m",
          coords: [
            [50.9665, 1.8693],
            [51.04, 1.58],
            [51.1279, 1.3264]
          ]
        },
        {
          from: "Dover",
          to: "St Pancras → Hitchin",
          mode: "rail",
          modeLabel: "Bus 66 + HS1 + Thameslink",
          duration: "1h 55m",
          coords: [
            [51.1279, 1.3264],
            [51.1255, 1.3055],
            [51.14, 0.875],
            [51.44, 0.32],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "DB International (Warsaw → Goslar → Ghent)", note: "EC + ICE Sparpreis Europa", url: "https://int.bahn.de/en" },
        { label: "SNCB / B-Europe (Ghent → Calais-Ville)", note: "Also sells Brussels Eurostar", url: "https://www.b-europe.com/EN" },
        { label: "P&O Ferries (Calais → Dover Foot Passenger)", note: "Online-only booking, 90m cutoff", url: "https://www.poferries.com/en/routes/dover-to-calais" },
        { label: "Southeastern / Thameslink (Dover → Hitchin)", note: "HS1 + 33m Thameslink via St Pancras", url: "https://www.southeasternrailway.co.uk" },
        { label: "Eurostar (Optional Channel Tunnel Backup)", note: "Brussels → St Pancras", url: "https://www.eurostar.com" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Warsaw → Goslar (Harz Mountains)",
          offsetDays: 0,
          transitMeta: "~8h 55m EC + Regional Rail (€58)",
          operators: "PKP EuroCity → DB RE/IC",
          timeline: [
            { time: "07:55 CET", text: "Depart Warszawa Centralna on EuroCity; enjoy dining car breakfast across western Poland." },
            { time: "13:35 CET", text: "Quick platform connection via Berlin/Magdeburg (no overnight stay)." },
            { time: "16:50 CET", text: "Arrive Goslar Station; check into Old Town hotel (€95) and stroll the Weihnachtswald market." }
          ],
          highlight: "Goslar's pine-scented Christmas forest inside the medieval square stays open right through Dec 30."
        },
        {
          dayTitle: "Day 2: Goslar → Cologne → Ghent",
          offsetDays: 1,
          transitMeta: "~7h 35m ICE + NMBS Rail (€68)",
          operators: "DB Regional → DB ICE → NMBS IC",
          timeline: [
            { time: "09:05 CET", text: "Morning train from Goslar to Hannover, connecting onto high-speed ICE via Cologne and Brussels-Midi." },
            { time: "16:40 CET", text: "Arrive Gent-Sint-Pieters; check into hotel (€105) and take tram 1 into the medieval center." },
            { time: "Evening", text: "Dine along the illuminated Graslei waterfront overlooking floodlit guildhalls and Gravensteen Castle." }
          ],
          highlight: "Ghent offers all of Bruges's Flemish canal magic with a lively university-town winter vibe."
        },
        {
          dayTitle: "Day 3: Ghent → Calais Ferry → St Pancras → Hitchin",
          offsetDays: 2,
          transitMeta: "2h 35m Rail + 1h 30m Ferry + 1h 06m HS1 + 33m Thameslink",
          operators: "SNCB/TER → Balad'in → P&O → Bus 66 → HS1 → Thameslink",
          timeline: [
            { time: "08:40 CET", text: "Train Ghent → Lille Flandres → Calais-Ville (€24), arriving 11:15 CET." },
            { time: "11:25 CET", text: "Free Balad'in shuttle to Calais Port for P&O foot-passenger check-in (closes 90 min before 13:15 boat)." },
            { time: "13:15 CET → 13:45 GMT", text: "Cross the English Channel (€22); grab lunch onboard as Dover's cliffs appear." },
            { time: "14:45 → 16:40 GMT", text: "Bus 66 to Dover Priory + Southeastern HS1 to St Pancras (15:51) → direct 33-min Thameslink (+€16) to Hitchin." }
          ],
          highlight: "Want a direct 2-hour Channel Tunnel option instead of the ferry? Swap Day 3 for Eurostar Brussels → St Pancras, then walk downstairs to Hitchin."
        }
      ]
    },
    {
      id: "direct-coach-ferry",
      number: 4,
      tags: ["coach", "budget"],
      name: "Direct Coach-on-Ferry Express",
      badge: "Lowest Total Budget (€170)",
      color: "#9F1239",
      colorSoft: "rgba(159, 18, 57, 0.12)",
      modesSummary: "Direct Sindbad / FlixBus Coach (Ferry) • Tube • Thameslink",
      transfersSummary: "Coach door-to-Victoria → Tube → St Pancras → Hitchin",
      daysCount: 2,
      nightsCount: 1,
      recommendedDepDate: "2026-12-21",
      departureStation: "Warszawa Zachodnia",
      departureTimeLabel: "10:00 CET",
      overnightSummary: "Overnight Reclining Coach (No Hotel)",
      ferryOperator: "Calais → Dover (Coach Boards P&O / DFDS Ferry)",
      ferrySummary: "1h 30m Channel crossing included",
      transitHours: 28.5,
      ferryHours: 3.5,
      restHours: 0,
      totalDoorToDoorHours: 32.0,
      arrivalStation: "Hitchin Station (via Victoria)",
      arrivalTimeLabel: "~17:00 GMT",
      arrivalDayOffset: 1,
      baseCosts: {
        continental: 110,
        seaFerry: 0,
        ukLocal: 28,
        hotels: 0,
        food: 32
      },
      costRange: [135, 220],
      ratings: { scenic: 2, comfort: 2, budget: 5 },
      summary:
        "The simplest and cheapest public-transport option by far: one single ticket on Sindbad or FlixBus from Warszawa Zachodnia all the way to London Victoria Coach Station. Your coach drives directly onto the Calais–Dover ferry so you still get 90 minutes on deck overlooking the English Channel.",
      pros: [
        "Cheapest door-to-door option (~€150 total, no hotels and ferry is included in ticket)",
        "Zero missed-connection risk and zero luggage hauling between stations",
        "Still experiences the classic Calais–Dover sea ferry crossing with fresh sea air"
      ],
      cons: [
        "Long ~30-hour coach journey with limited legroom and no scenic town stopover",
        "Border queues at Calais can shift London arrival by 1–2 hours in busy pre-Christmas week"
      ],
      stops: [
        {
          name: "Warszawa Zachodnia",
          country: "Poland",
          coords: [52.2196, 20.9628],
          role: "Coach Departure",
          note: "10:00 CET departure; Sindbad & FlixBus run frequent Warsaw–London coaches."
        },
        {
          name: "Calais Port (Coach Border)",
          country: "France",
          coords: [50.9665, 1.8693],
          role: "Border & Boarding",
          note: "All passengers exit briefly with Passport, UK Visa & EU TRC for juxtaposed UK checks before ferry boarding."
        },
        {
          name: "Port of Dover",
          country: "United Kingdom",
          coords: [51.1279, 1.3264],
          role: "UK Arrival",
          note: "Re-board your coach on the car deck after the 90-minute Channel crossing."
        },
        {
          name: "London Victoria Coach Stn",
          country: "United Kingdom",
          coords: [51.4926, -0.1489],
          role: "Coach Terminal",
          note: "Arrive ~16:00 GMT; hop on Victoria Line Tube (10 min) to King's Cross St Pancras."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "33-min direct Thameslink / Great Northern train from King's Cross St Pancras (~17:00 GMT)."
        }
      ],
      railSegments: [
        [
          [51.4926, -0.1489],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      coachSegments: [
        [
          [52.2196, 20.9628],
          [52.39, 16.91],
          [52.33, 13.38],
          [52.27, 9.73],
          [51.51, 7.46],
          [51.23, 6.77],
          [51.05, 3.72],
          [50.9665, 1.8693]
        ],
        [
          [51.1279, 1.3264],
          [51.27, 0.52],
          [51.45, 0.1],
          [51.4926, -0.1489]
        ]
      ],
      seaSegments: [
        [
          [50.9665, 1.8693],
          [51.04, 1.58],
          [51.1279, 1.3264]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Calais Port",
          mode: "coach",
          modeLabel: "Direct Sindbad / FlixBus",
          duration: "24h 30m",
          coords: [
            [52.2196, 20.9628],
            [52.39, 16.91],
            [52.33, 13.38],
            [52.27, 9.73],
            [51.51, 7.46],
            [51.23, 6.77],
            [51.05, 3.72],
            [50.9665, 1.8693]
          ]
        },
        {
          from: "Calais",
          to: "Dover",
          mode: "sea",
          modeLabel: "Coach onboard Ferry",
          duration: "1h 30m",
          coords: [
            [50.9665, 1.8693],
            [51.04, 1.58],
            [51.1279, 1.3264]
          ]
        },
        {
          from: "Dover",
          to: "London Victoria",
          mode: "coach",
          modeLabel: "Direct Coach",
          duration: "2h 45m",
          coords: [
            [51.1279, 1.3264],
            [51.27, 0.52],
            [51.45, 0.1],
            [51.4926, -0.1489]
          ]
        },
        {
          from: "Victoria",
          to: "St Pancras → Hitchin",
          mode: "rail",
          modeLabel: "Victoria Line + Thameslink",
          duration: "1h 00m",
          coords: [
            [51.4926, -0.1489],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "Sindbad (Warsaw → London Victoria Coach)", note: "Includes Calais–Dover ferry", url: "https://www.sindbad.pl/en" },
        { label: "FlixBus (Warsaw → London Victoria Coach)", note: "Includes Calais–Dover ferry", url: "https://www.flixbus.co.uk/" },
        { label: "Thameslink / Great Northern (St Pancras → Hitchin)", note: "33-min train after Tube", url: "https://www.thameslinkrailway.com" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Warsaw → Overnight Westbound Motorway",
          offsetDays: 0,
          transitMeta: "Direct Sindbad / FlixBus (~€110 incl. ferry)",
          operators: "Sindbad or FlixBus",
          timeline: [
            { time: "10:00 CET", text: "Depart Warszawa Zachodnia; settle in with neck pillow, water, and offline entertainment." },
            { time: "Afternoon–Night", text: "Driver rotations across Poland, Germany (bypassing Berlin), and Belgium." }
          ],
          highlight: "Pro tip: Reserve an extra adjacent empty seat on FlixBus if available (~€35–€50) for near-sleeper comfort."
        },
        {
          dayTitle: "Day 2: Calais–Dover Ferry → Victoria → Hitchin",
          offsetDays: 1,
          transitMeta: "1h 30m Channel Ferry + Tube + 33m Rail to Hitchin",
          operators: "Coach onboard Ferry → Victoria Line → Thameslink / Great Northern",
          timeline: [
            { time: "10:30 CET", text: "Arrive Calais Port; exit briefly with Passport, UK Visa & EU TRC for French exit + UK immigration." },
            { time: "12:15 CET → 12:45 GMT", text: "Coach boards the ferry. Stretch your legs upstairs, eat lunch, and see the White Cliffs of Dover." },
            { time: "~16:00 GMT", text: "Arrive London Victoria Coach Station; take Victoria Line Tube (10 min) to King's Cross St Pancras." },
            { time: "~17:00 GMT", text: "33-min direct train from King's Cross / St Pancras to Hitchin Station (+€20 Tube & UK rail)." }
          ],
          highlight: "Still the cheapest possible way from Warsaw all the way to Hitchin (~€170 total)."
        }
      ]
    },
    {
      id: "lille-christmas-ferry",
      number: 5,
      tags: ["coach", "budget"],
      name: "Vieux-Lille Christmas Market & Channel Ferry",
      badge: "French Flanders + Eurostar Backup",
      color: "#7C3AED",
      colorSoft: "rgba(124, 58, 237, 0.12)",
      modesSummary: "Overnight FlixBus • Direct TER Rail • P&O Foot Ferry • HS1 Train",
      transfersSummary: "Bus → Vieux-Lille Hotel → TER → Shuttle → Ferry → HS1",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Zachodnia",
      departureTimeLabel: "17:30 CET",
      overnightSummary: "Coach Night + Vieux-Lille Hotel (FR)",
      ferryOperator: "Calais → Dover (P&O Ferry; or 1h 22m Eurostar backup)",
      ferrySummary: "1h 30m Ferry (or 1h 22m Eurostar)",
      transitHours: 24.75,
      ferryHours: 3.5,
      restHours: 19.0,
      totalDoorToDoorHours: 47.25,
      arrivalStation: "Hitchin Station (via St Pancras)",
      arrivalTimeLabel: "~16:10 GMT",
      arrivalDayOffset: 2,
      baseCosts: {
        continental: 93,
        seaFerry: 22,
        ukLocal: 47,
        hotels: 95,
        food: 65
      },
      costRange: [275, 395],
      ratings: { scenic: 5, comfort: 4, budget: 4 },
      summary:
        "Totally valid with your EU TRC (France is Schengen, no extra French visa needed). Ride an overnight FlixBus straight into Lille for the Marché de Noël (open through Dec 30) and cobbled Vieux-Lille, then hop a direct 1h 15m TER train to Calais for the P&O White Cliffs ferry — with the unique perk of a 1h 22m direct Eurostar from Lille Europe if Channel weather turns rough.",
      pros: [
        "100% EU TRC friendly (France is Schengen) and usually €10–€25/night cheaper hotels than Bruges",
        "Marché de Noël de Lille (Place Rihour) & Grand Place Ferris wheel are open Nov 18 – Dec 30",
        "Direct 1h 15m TER train from Lille Flandres to Calais-Ville (no Belgian border transfer needed)",
        "Built-in weather-proof backup: direct Eurostar Lille Europe → London St Pancras in 1h 22m"
      ],
      cons: [
        "Day 1 uses a ~21.5h overnight FlixBus (or swap for ~14.5h daytime EC/ICE/TGV trains for +€55–€85)",
        "Last-minute Eurostar backup fares in late December can exceed €150+ if you skip the ferry"
      ],
      stops: [
        {
          name: "Warszawa Zachodnia",
          country: "Poland",
          coords: [52.2196, 20.9628],
          role: "Coach Departure",
          note: "17:30 CET overnight FlixBus toward Brussels & Lille (~€75 mid-Dec)."
        },
        {
          name: "Lille (Overnight)",
          country: "France",
          coords: [50.6365, 3.0706],
          role: "Scenic Hotel Stop",
          note: "Vieux-Lille old town, Marché de Noël (Place Rihour) & Grand Place Ferris wheel; hotel ~€95."
        },
        {
          name: "Calais-Ville & Port",
          country: "France",
          coords: [50.9665, 1.8693],
          role: "Foot-Passenger Ferry",
          note: "1h 15m direct TER from Lille Flandres + FREE Balad'in shuttle to P&O (90-min cutoff)."
        },
        {
          name: "Dover Eastern Docks",
          country: "United Kingdom",
          coords: [51.1279, 1.3264],
          role: "UK Ferry Arrival",
          note: "Stagecoach Bus 66 (~£3) outside terminal to Dover Priory Station."
        },
        {
          name: "London St Pancras (Transfer)",
          country: "United Kingdom",
          coords: [51.5319, -0.1263],
          role: "Same-Station Transfer",
          note: "Arrive 15:21 GMT via HS1 (or direct Eurostar from Lille Europe); walk downstairs to Thameslink."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "33-min direct Thameslink train arrives ~16:10 GMT."
        }
      ],
      coachSegments: [
        [
          [52.2196, 20.9628],
          [52.39, 16.91],
          [52.33, 13.38],
          [52.37, 9.73],
          [51.51, 7.46],
          [51.23, 6.77],
          [50.835, 4.336],
          [50.6365, 3.0706]
        ]
      ],
      railSegments: [
        [
          [50.6365, 3.0706],
          [50.724, 2.538],
          [50.751, 2.261],
          [50.951, 1.852],
          [50.9665, 1.8693]
        ],
        [
          [51.1279, 1.3264],
          [51.1255, 1.3055],
          [51.14, 0.875],
          [51.44, 0.32],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      seaSegments: [
        [
          [50.9665, 1.8693],
          [51.04, 1.58],
          [51.1279, 1.3264]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Lille",
          mode: "coach",
          modeLabel: "Overnight FlixBus",
          duration: "21h 30m",
          coords: [
            [52.2196, 20.9628],
            [52.39, 16.91],
            [52.33, 13.38],
            [52.37, 9.73],
            [51.51, 7.46],
            [51.23, 6.77],
            [50.835, 4.336],
            [50.6365, 3.0706]
          ]
        },
        {
          from: "Lille",
          to: "Calais Port",
          mode: "rail",
          modeLabel: "Direct SNCF TER + Balad'in",
          duration: "1h 15m",
          coords: [
            [50.6365, 3.0706],
            [50.724, 2.538],
            [50.751, 2.261],
            [50.951, 1.852],
            [50.9665, 1.8693]
          ]
        },
        {
          from: "Calais",
          to: "Dover",
          mode: "sea",
          modeLabel: "P&O Foot Ferry",
          duration: "1h 30m",
          coords: [
            [50.9665, 1.8693],
            [51.04, 1.58],
            [51.1279, 1.3264]
          ]
        },
        {
          from: "Dover",
          to: "St Pancras → Hitchin",
          mode: "rail",
          modeLabel: "Bus 66 + HS1 + Thameslink",
          duration: "1h 55m",
          coords: [
            [51.1279, 1.3264],
            [51.1255, 1.3055],
            [51.14, 0.875],
            [51.44, 0.32],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "FlixBus (Warsaw → Lille)", note: "Overnight coach to Blvd de Turin", url: "https://www.flixbus.co.uk/" },
        { label: "SNCF Connect (Lille Flandres → Calais-Ville)", note: "Direct 1h 15m TER train", url: "https://www.sncf-connect.com/en-en" },
        { label: "P&O Ferries (Calais → Dover Foot Passenger)", note: "Online-only booking, 90m cutoff", url: "https://www.poferries.com/en/routes/dover-to-calais" },
        { label: "Eurostar (Lille Europe → St Pancras Backup)", note: "1h 22m weather-proof rail", url: "https://www.eurostar.com" },
        { label: "Southeastern / Thameslink (Dover → Hitchin)", note: "HS1 + 33m Thameslink", url: "https://www.southeasternrailway.co.uk" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Overnight Coach from Warsaw",
          offsetDays: 0,
          transitMeta: "Overnight FlixBus (~€75)",
          operators: "FlixBus (Warszawa Zachodnia → Lille Boulevard de Turin)",
          timeline: [
            { time: "17:30 CET", text: "Board westbound FlixBus at Warszawa Zachodnia (or opt for daytime EC/ICE trains via Berlin & Brussels)." },
            { time: "Night", text: "Ride overnight across Germany and Belgium — bypasses Berlin and Amsterdam completely." }
          ],
          highlight: "Lille Boulevard de Turin bus hub sits right beside Lille Europe & Lille Flandres stations."
        },
        {
          dayTitle: "Day 2: Vieux-Lille & Marché de Noël",
          offsetDays: 1,
          transitMeta: "Arrive ~15:00 CET + Hotel Night",
          operators: "FlixBus + Vieux-Lille Boutique Hotel (€95)",
          timeline: [
            { time: "15:00 CET", text: "Arrive in Lille; drop luggage at a central hotel near Grand Place or cobbled Vieux-Lille (~€95)." },
            { time: "16:30–22:00 CET", text: "Browse Place Rihour's Marché de Noël chalets, ride the Grand Place Ferris wheel, and dine at a cozy Flemish estaminet." }
          ],
          highlight: "Grand Place, the Vieille Bourse courtyard, and Flemish brick gables glow beautifully in mid-December."
        },
        {
          dayTitle: "Day 3: Lille → Calais Ferry (or Eurostar) → Hitchin",
          offsetDays: 2,
          transitMeta: "1h 15m TER + 1h 30m Ferry + 1h 06m HS1 + 33m Thameslink",
          operators: "SNCF TER → Balad'in → P&O → Bus 66 → HS1 → Thameslink",
          timeline: [
            { time: "09:15 CET", text: "Direct TER train from Lille Flandres to Calais-Ville (1h 15m, ~€18)." },
            { time: "10:45 CET", text: "Ride the FREE Balad'in shuttle to Calais Port; complete P&O check-in (90-min cutoff)." },
            { time: "12:35 CET → 13:05 GMT", text: "Cross the English Channel with P&O (€22 advance online) with White Cliffs views." },
            { time: "14:15 → 16:10 GMT", text: "Bus 66 to Dover Priory + HS1 into St Pancras (15:21), then direct 33-min Thameslink (+€16) to Hitchin." }
          ],
          highlight: "Storm-proof perk: Lille Europe runs direct 1h 22m Eurostar trains straight into St Pancras, right above the Hitchin Thameslink platforms!"
        }
      ]
    },
    {
      id: "bremen-utrecht-sleeper",
      number: 6,
      tags: ["rail", "sleeper"],
      name: "Bremen, Utrecht Canals & North Sea Sleeper",
      badge: "Hanseatic + Dutch Canals",
      color: "#0284C7",
      colorSoft: "rgba(2, 132, 199, 0.12)",
      modesSummary: "PKP/DB Trains • NS • RET Metro B • Stena Cabin • Greater Anglia → Great Northern",
      transfersSummary: "3 rail/metro changes + 1 sea cabin (bypasses London!)",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Centralna",
      departureTimeLabel: "07:55 CET",
      overnightSummary: "Bremen Hotel (DE) + Stena Line Cabin",
      ferryOperator: "Hook of Holland → Harwich (Stena Line Overnight)",
      ferrySummary: "8h 30m North Sea sleeper ferry",
      transitHours: 16.3,
      ferryHours: 10.2,
      restHours: 23.3,
      totalDoorToDoorHours: 49.8,
      arrivalStation: "Hitchin Station (via Cambridge)",
      arrivalTimeLabel: "~09:55 GMT",
      arrivalDayOffset: 2,
      stenaBaseRailSail: 88,
      stenaCabinCost: 72,
      baseCosts: {
        continental: 100,
        seaFerry: 160,
        ukLocal: 26,
        hotels: 90,
        food: 85
      },
      costRange: [395, 545],
      ratings: { scenic: 5, comfort: 5, budget: 3 },
      summary:
        "A relaxed 100% rail-and-ferry split across northern Germany and canal-side Utrecht (avoiding Amsterdam), then bypassing London completely via Cambridge! Enjoy Bremen's Schnoor & Schlachte-Zauber market (N1), Utrecht's sunken canals (Day 2), a Stena Line cabin, and Greater Anglia → Great Northern into Hitchin by ~09:55 GMT.",
      pros: [
        "Bypasses London completely — Harwich → Cambridge is included in Dutchflyer + ~€12 to Hitchin",
        "Breaks the long Germany crossing in fairytale Bremen before a gentle 4h ride to Utrecht",
        "Morning ~09:55 GMT arrival directly at Hitchin Station"
      ],
      cons: [
        "Requires departing Sunday morning Dec 20 to reach London by Tuesday Dec 22 morning",
        "Must book Stena Line overnight cabin early for pre-Christmas sailings"
      ],
      stops: [
        {
          name: "Warszawa Centralna",
          country: "Poland",
          coords: [52.2288, 21.0033],
          role: "Train Departure",
          note: "Morning EuroCity toward Berlin Hbf & Hannover."
        },
        {
          name: "Bremen (Night 1)",
          country: "Germany",
          coords: [53.083, 8.8135],
          role: "Overnight Hotel 1",
          note: "UNESCO Town Hall, medieval Schnoor quarter & Schlachte-Zauber market (through Dec 23); hotel ~€90."
        },
        {
          name: "Utrecht (Canal Afternoon)",
          country: "Netherlands",
          coords: [52.0894, 5.11],
          role: "Scenic Stop",
          note: "Oudegracht sunken canal wharves & Dom Tower (or 40-min hop to Leiden); skips Amsterdam."
        },
        {
          name: "Hoek van Holland Haven",
          country: "Netherlands",
          coords: [51.9746, 4.1292],
          role: "Sleeper Ferry",
          note: "RET Metro Line B from Rotterdam stops right at the terminal; sails 22:00 CET."
        },
        {
          name: "Cambridge (Quick Change)",
          country: "United Kingdom",
          coords: [52.1942, 0.1376],
          role: "UK Rail Hub",
          note: "Included in Dutchflyer via Ipswich; switch to Great Northern to Hitchin (~€12)."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "Arrive ~09:55 GMT directly in Hitchin without entering London!"
        }
      ],
      railSegments: [
        [
          [52.2288, 21.0033],
          [52.408, 16.912],
          [52.5251, 13.3694],
          [52.3767, 9.741],
          [53.083, 8.8135],
          [52.273, 8.061],
          [52.0894, 5.11],
          [51.9244, 4.4692],
          [51.9746, 4.1292]
        ],
        [
          [51.9465, 1.2537],
          [52.051, 1.144],
          [52.1942, 0.1376],
          [51.9532, -0.2646]
        ]
      ],
      coachSegments: [],
      seaSegments: [
        [
          [51.9746, 4.1292],
          [51.97, 2.7],
          [51.9465, 1.2537]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Bremen",
          mode: "rail",
          modeLabel: "PKP EC + DB ICE",
          duration: "9h 30m",
          coords: [
            [52.2288, 21.0033],
            [52.408, 16.912],
            [52.5251, 13.3694],
            [52.3767, 9.741],
            [53.083, 8.8135]
          ]
        },
        {
          from: "Bremen",
          to: "Utrecht",
          mode: "rail",
          modeLabel: "DB IC + NS Intercity",
          duration: "4h 00m",
          coords: [
            [53.083, 8.8135],
            [52.273, 8.061],
            [52.0894, 5.11]
          ]
        },
        {
          from: "Utrecht",
          to: "Hook of Holland",
          mode: "rail",
          modeLabel: "NS + RET Metro B",
          duration: "1h 20m",
          coords: [
            [52.0894, 5.11],
            [51.9244, 4.4692],
            [51.9746, 4.1292]
          ]
        },
        {
          from: "Hook of Holland",
          to: "Harwich",
          mode: "sea",
          modeLabel: "Stena Line Cabin",
          duration: "8h 30m",
          coords: [
            [51.9746, 4.1292],
            [51.97, 2.7],
            [51.9465, 1.2537]
          ]
        },
        {
          from: "Harwich",
          to: "Cambridge → Hitchin",
          mode: "rail",
          modeLabel: "Greater Anglia + Great Northern",
          duration: "2h 30m",
          coords: [
            [51.9465, 1.2537],
            [52.051, 1.144],
            [52.1942, 0.1376],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "DB International (Warsaw → Bremen → Utrecht)", note: "EC + ICE Sparpreis Europa", url: "https://int.bahn.de/en" },
        { label: "RET Metro Line B (Rotterdam → Hoek van Holland)", note: "Or tap contactless bank card", url: "https://www.ret.nl/en" },
        { label: "Stena Line Dutchflyer (Ferry + Cabin + Cambridge)", note: "Hook of Holland → Harwich → Cambridge", url: "https://www.stenaline.co.uk/rail-and-sail/to-holland" },
        { label: "Great Northern (Cambridge → Hitchin)", note: "35-min direct train (0 booking fee)", url: "https://www.greatnorthernrail.com" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Warsaw → Bremen (Schnoor & Schlachte-Zauber)",
          offsetDays: 0,
          transitMeta: "~9h 30m EC + DB ICE (€62)",
          operators: "PKP EuroCity → DB ICE / IC",
          timeline: [
            { time: "07:55 CET", text: "Depart Warszawa Centralna on EuroCity with quick platform transfer at Berlin/Hannover." },
            { time: "17:25 CET", text: "Arrive Bremen Hbf; walk 10 min into the medieval Schnoor quarter & Weser riverfront market." }
          ],
          highlight: "Bremen's medieval Schnoor lanes and illuminated Weser embankment feel remarkably unspoiled."
        },
        {
          dayTitle: "Day 2: Bremen → Utrecht Canals → Stena Line Sleeper",
          offsetDays: 1,
          transitMeta: "~4h Rail + Metro Line B (€38 + €14)",
          operators: "DB IC → NS Intercity → RET Metro Line B",
          timeline: [
            { time: "09:15 CET", text: "Comfortable morning train west into the Netherlands, arriving Utrecht Centraal ~13:15 CET." },
            { time: "13:30–18:30 CET", text: "Store bags in Utrecht station lockers; stroll the Oudegracht canal cafés & Dom Tower." },
            { time: "20:00 CET", text: "Train to Rotterdam + RET Metro Line B to Hoek van Holland Haven; board 22:00 CET Stena Line cabin." }
          ],
          highlight: "Gives you authentic Dutch canal architecture without staying anywhere near Amsterdam."
        },
        {
          dayTitle: "Day 3: Harwich → Cambridge → Hitchin Station",
          offsetDays: 2,
          transitMeta: "~2h 30m UK Rail via Cambridge (London bypassed!)",
          operators: "Stena Line → Greater Anglia (to Cambridge) → Great Northern",
          timeline: [
            { time: "06:30 GMT", text: "Clear UK Border Force at Harwich with Passport + UK Visa." },
            { time: "07:10 GMT", text: "Board Greater Anglia port train toward Cambridge (included in Dutchflyer)." },
            { time: "09:15 → 09:55 GMT", text: "35-min Great Northern train from Cambridge (~€12) directly into Hitchin Station." }
          ],
          highlight: "Wake up refreshed and arrive in Hitchin before 10 AM without setting foot in London."
        }
      ]
    },
    {
      id: "munster-antwerp-ferry",
      number: 7,
      tags: ["rail"],
      name: "Münster Arcades, Antwerp & Channel Ferry",
      badge: "Architectural Gems (100% Rail)",
      color: "#0D9488",
      colorSoft: "rgba(13, 148, 136, 0.12)",
      modesSummary: "PKP/DB Trains • NS/NMBS • TER • P&O Foot Ferry • HS1",
      transfersSummary: "100% Rail + Foot-Passenger Ferry (no coaches)",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Centralna",
      departureTimeLabel: "07:55 CET",
      overnightSummary: "Münster (DE) & Antwerp (BE) Hotels",
      ferryOperator: "Calais → Dover (P&O Ferries Foot Passenger)",
      ferrySummary: "1h 30m White Cliffs crossing",
      transitHours: 19.25,
      ferryHours: 3.5,
      restHours: 35.0,
      totalDoorToDoorHours: 57.75,
      arrivalStation: "Hitchin Station (via St Pancras)",
      arrivalTimeLabel: "~16:40 GMT",
      arrivalDayOffset: 2,
      baseCosts: {
        continental: 136,
        seaFerry: 22,
        ukLocal: 47,
        hotels: 200,
        food: 95
      },
      costRange: [435, 590],
      ratings: { scenic: 5, comfort: 5, budget: 2 },
      summary:
        "A refined all-rail architectural journey: Night 1 in bicycle-friendly Münster with its gabled stone Prinzipalmarkt arcades and five intimate Christmas markets, Night 2 in Antwerp after arriving into Europe's grandest 'Railway Cathedral' station, then a crisp morning hop to Calais and Dover.",
      pros: [
        "100% train comfort with two walkable, uncrowded historic centers",
        "Arriving into Antwerpen-Centraal station is a bucket-list architectural experience",
        "Five cozy Münster Christmas markets open through Dec 23"
      ],
      cons: [
        "Higher 2-hotel cost (~€484 total)",
        "Day 3 connects through Ghent/Lille to reach Calais-Ville before the 90-min P&O cutoff"
      ],
      stops: [
        {
          name: "Warszawa Centralna",
          country: "Poland",
          coords: [52.2288, 21.0033],
          role: "Train Departure",
          note: "EuroCity westbound via Berlin Hbf (platform transfer only)."
        },
        {
          name: "Münster (Night 1)",
          country: "Germany",
          coords: [51.9566, 7.6357],
          role: "Overnight Hotel 1",
          note: "Prinzipalmarkt medieval arcades & 5 Christmas markets (through Dec 23); hotel ~€95."
        },
        {
          name: "Antwerp (Night 2)",
          country: "Belgium",
          coords: [51.2172, 4.4211],
          role: "Overnight Hotel 2",
          note: "Arrive at Antwerpen-Centraal; walk to Grote Markt ice rink & Rubens Quarter; hotel ~€105."
        },
        {
          name: "Calais-Ville & Port",
          country: "France",
          coords: [50.9665, 1.8693],
          role: "Foot-Passenger Ferry",
          note: "FREE Balad'in shuttle to P&O 13:15 sailing (check in 90 min prior)."
        },
        {
          name: "London St Pancras (Transfer)",
          country: "United Kingdom",
          coords: [51.5319, -0.1263],
          role: "Same-Station Transfer",
          note: "Bus 66 + Southeastern HS1 arrives 15:51 GMT; walk downstairs to Thameslink."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "33-min direct Thameslink train arrives ~16:40 GMT."
        }
      ],
      railSegments: [
        [
          [52.2288, 21.0033],
          [52.408, 16.912],
          [52.5251, 13.3694],
          [52.3767, 9.741],
          [51.9566, 7.6357],
          [51.517, 7.459],
          [51.434, 6.775],
          [51.441, 5.479],
          [51.2172, 4.4211],
          [51.036, 3.711],
          [50.636, 3.07],
          [50.951, 1.852],
          [50.9665, 1.8693]
        ],
        [
          [51.1279, 1.3264],
          [51.1255, 1.3055],
          [51.14, 0.875],
          [51.44, 0.32],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      coachSegments: [],
      seaSegments: [
        [
          [50.9665, 1.8693],
          [51.04, 1.58],
          [51.1279, 1.3264]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Münster",
          mode: "rail",
          modeLabel: "PKP EC + DB IC",
          duration: "9h 40m",
          coords: [
            [52.2288, 21.0033],
            [52.408, 16.912],
            [52.5251, 13.3694],
            [52.3767, 9.741],
            [51.9566, 7.6357]
          ]
        },
        {
          from: "Münster",
          to: "Antwerp",
          mode: "rail",
          modeLabel: "DB + NS/NMBS",
          duration: "4h 30m",
          coords: [
            [51.9566, 7.6357],
            [51.517, 7.459],
            [51.434, 6.775],
            [51.441, 5.479],
            [51.2172, 4.4211]
          ]
        },
        {
          from: "Antwerp",
          to: "Calais Port",
          mode: "rail",
          modeLabel: "NMBS + TER + Balad'in",
          duration: "2h 50m",
          coords: [
            [51.2172, 4.4211],
            [51.036, 3.711],
            [50.636, 3.07],
            [50.951, 1.852],
            [50.9665, 1.8693]
          ]
        },
        {
          from: "Calais",
          to: "Dover",
          mode: "sea",
          modeLabel: "P&O Foot Ferry",
          duration: "1h 30m",
          coords: [
            [50.9665, 1.8693],
            [51.04, 1.58],
            [51.1279, 1.3264]
          ]
        },
        {
          from: "Dover",
          to: "St Pancras → Hitchin",
          mode: "rail",
          modeLabel: "Bus 66 + HS1 + Thameslink",
          duration: "1h 55m",
          coords: [
            [51.1279, 1.3264],
            [51.1255, 1.3055],
            [51.14, 0.875],
            [51.44, 0.32],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "DB International (Warsaw → Münster → Antwerp)", note: "EC + ICE + EuroCity Direct", url: "https://int.bahn.de/en" },
        { label: "SNCB / B-Europe (Antwerp → Calais-Ville)", note: "Cross-border Belgian/French rail", url: "https://www.b-europe.com/EN" },
        { label: "P&O Ferries (Calais → Dover Foot Passenger)", note: "Online-only booking, 90m cutoff", url: "https://www.poferries.com/en/routes/dover-to-calais" },
        { label: "Southeastern / Thameslink (Dover → Hitchin)", note: "HS1 + 33m Thameslink via St Pancras", url: "https://www.southeasternrailway.co.uk" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Warsaw → Münster",
          offsetDays: 0,
          transitMeta: "~9h 40m EC + DB IC (€62)",
          operators: "PKP EuroCity → DB IC / Regional",
          timeline: [
            { time: "07:55 CET", text: "Depart Warszawa Centralna via Berlin/Hannover toward Westphalia." },
            { time: "17:35 CET", text: "Arrive Münster Hbf; spend evening under the warm Christmas lights of Prinzipalmarkt." }
          ],
          highlight: "Münster's pedestrian old town has 5 walkable winter markets within 10 minutes of the station."
        },
        {
          dayTitle: "Day 2: Münster → Antwerp",
          offsetDays: 1,
          transitMeta: "~4h 30m DB + NS/NMBS (€46)",
          operators: "DB Regional → NS Intercity → EuroCity Direct",
          timeline: [
            { time: "10:00 CET", text: "Short, easy daytime rail hop across the Dutch-Belgian border." },
            { time: "14:30 CET", text: "Step into Antwerpen-Centraal's domed hall; walk to the Cathedral & Scheldt riverfront." }
          ],
          highlight: "Compact Baroque streets, Belgian fries, and dramatic diamond-district lights."
        },
        {
          dayTitle: "Day 3: Antwerp → Calais Ferry → St Pancras → Hitchin",
          offsetDays: 2,
          transitMeta: "2h 50m Rail + 1h 30m Ferry + 1h 06m HS1 + 33m Thameslink",
          operators: "NMBS → TER → Balad'in → P&O → Bus 66 → HS1 → Thameslink",
          timeline: [
            { time: "08:25 CET", text: "Train Antwerp → Ghent/Lille → Calais-Ville (€28), arriving 11:15 CET." },
            { time: "13:15 CET → 16:40 GMT", text: "P&O ferry (€22) → Bus 66 + HS1 to St Pancras (15:51) → 33-min Thameslink (+€16) to Hitchin." }
          ],
          highlight: "Zero coach legs from Warsaw all the way to Hitchin."
        }
      ]
    },
    {
      id: "aachen-maastricht-ferry",
      number: 8,
      tags: ["rail"],
      name: "Aachen Cathedral, Maastricht & Channel Ferry",
      badge: "Tri-Border Heritage (100% Rail)",
      color: "#EA580C",
      colorSoft: "rgba(234, 88, 12, 0.12)",
      modesSummary: "PKP/DB ICE • Arriva RE18 • NMBS/TER • P&O Ferry • HS1",
      transfersSummary: "100% Rail + Foot-Passenger Ferry",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Centralna",
      departureTimeLabel: "07:55 CET",
      overnightSummary: "Aachen (DE) & Maastricht (NL) Hotels",
      ferryOperator: "Calais → Dover (P&O Ferries Foot Passenger)",
      ferrySummary: "1h 30m White Cliffs crossing",
      transitHours: 18.25,
      ferryHours: 3.5,
      restHours: 37.0,
      totalDoorToDoorHours: 58.75,
      arrivalStation: "Hitchin Station (via St Pancras)",
      arrivalTimeLabel: "~17:40 GMT",
      arrivalDayOffset: 2,
      baseCosts: {
        continental: 121,
        seaFerry: 22,
        ukLocal: 47,
        hotels: 200,
        food: 95
      },
      costRange: [420, 575],
      ratings: { scenic: 5, comfort: 5, budget: 3 },
      summary:
        "Two deeply historic, super-walkable border cities just 50 minutes apart: Charlemagne's UNESCO Aachen Cathedral & gingerbread Printen market (Night 1), followed by Roman-era cobblestone Maastricht and its Magical Maastricht festival on Vrijthof square (Night 2).",
      pros: [
        "Only 50 minutes of travel on Day 2 between Aachen and Maastricht — maximum sightseeing time",
        "Magical Maastricht (Vrijthof) stays open through Dec 29",
        "100% high-speed & regional trains — zero overnight buses"
      ],
      cons: [
        "Day 1 from Warsaw to Aachen is ~11h 15m on trains (two easy transfers)",
        "2 hotel nights keep total budget around €469"
      ],
      stops: [
        {
          name: "Warszawa Centralna",
          country: "Poland",
          coords: [52.2288, 21.0033],
          role: "Train Departure",
          note: "Early EuroCity + ICE via Berlin & Cologne."
        },
        {
          name: "Aachen (Night 1)",
          country: "Germany",
          coords: [50.7678, 6.0914],
          role: "Overnight Hotel 1",
          note: "UNESCO Cathedral, thermal history & Printen Christmas market (through Dec 23); hotel ~€90."
        },
        {
          name: "Maastricht (Night 2)",
          country: "Netherlands",
          coords: [50.8502, 5.7056],
          role: "Overnight Hotel 2",
          note: "Just 50 min from Aachen! Dominicanen bookstore church & Magical Maastricht; hotel ~€110."
        },
        {
          name: "Calais-Ville & Port",
          country: "France",
          coords: [50.9665, 1.8693],
          role: "Foot-Passenger Ferry",
          note: "Morning train via Liège & Lille → FREE Balad'in → P&O 14:15 CET sailing."
        },
        {
          name: "London St Pancras (Transfer)",
          country: "United Kingdom",
          coords: [51.5319, -0.1263],
          role: "Same-Station Transfer",
          note: "Bus 66 + Southeastern HS1 arrives 16:51 GMT; walk downstairs to Thameslink."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "33-min direct Thameslink train arrives ~17:40 GMT."
        }
      ],
      railSegments: [
        [
          [52.2288, 21.0033],
          [52.408, 16.912],
          [52.5251, 13.3694],
          [52.3767, 9.741],
          [50.943, 6.958],
          [50.7678, 6.0914],
          [50.8502, 5.7056],
          [50.624, 5.566],
          [50.835, 4.336],
          [50.636, 3.07],
          [50.951, 1.852],
          [50.9665, 1.8693]
        ],
        [
          [51.1279, 1.3264],
          [51.1255, 1.3055],
          [51.14, 0.875],
          [51.44, 0.32],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      coachSegments: [],
      seaSegments: [
        [
          [50.9665, 1.8693],
          [51.04, 1.58],
          [51.1279, 1.3264]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Aachen",
          mode: "rail",
          modeLabel: "PKP EC + DB ICE",
          duration: "11h 15m",
          coords: [
            [52.2288, 21.0033],
            [52.408, 16.912],
            [52.5251, 13.3694],
            [52.3767, 9.741],
            [50.943, 6.958],
            [50.7678, 6.0914]
          ]
        },
        {
          from: "Aachen",
          to: "Maastricht",
          mode: "rail",
          modeLabel: "Arriva RE18 Direct",
          duration: "50m",
          coords: [
            [50.7678, 6.0914],
            [50.8502, 5.7056]
          ]
        },
        {
          from: "Maastricht",
          to: "Calais Port",
          mode: "rail",
          modeLabel: "NMBS + TER + Balad'in",
          duration: "3h 30m",
          coords: [
            [50.8502, 5.7056],
            [50.624, 5.566],
            [50.835, 4.336],
            [50.636, 3.07],
            [50.951, 1.852],
            [50.9665, 1.8693]
          ]
        },
        {
          from: "Calais",
          to: "Dover",
          mode: "sea",
          modeLabel: "P&O Foot Ferry",
          duration: "1h 30m",
          coords: [
            [50.9665, 1.8693],
            [51.04, 1.58],
            [51.1279, 1.3264]
          ]
        },
        {
          from: "Dover",
          to: "St Pancras → Hitchin",
          mode: "rail",
          modeLabel: "Bus 66 + HS1 + Thameslink",
          duration: "1h 55m",
          coords: [
            [51.1279, 1.3264],
            [51.1255, 1.3055],
            [51.14, 0.875],
            [51.44, 0.32],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "DB International (Warsaw → Aachen)", note: "EC + ICE Sparpreis Europa", url: "https://int.bahn.de/en" },
        { label: "SNCB / B-Europe (Aachen → Maastricht → Calais)", note: "RE18 + Belgian/French rail", url: "https://www.b-europe.com/EN" },
        { label: "P&O Ferries (Calais → Dover Foot Passenger)", note: "Online-only booking, 90m cutoff", url: "https://www.poferries.com/en/routes/dover-to-calais" },
        { label: "Southeastern / Thameslink (Dover → Hitchin)", note: "HS1 + 33m Thameslink via St Pancras", url: "https://www.southeasternrailway.co.uk" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Warsaw → Cologne → Aachen",
          offsetDays: 0,
          transitMeta: "~11h 15m EC + ICE (€74)",
          operators: "PKP EC → DB ICE → Regional Express",
          timeline: [
            { time: "07:55 CET", text: "Depart Warszawa Centralna; transfer via Berlin and Cologne Hbf." },
            { time: "19:10 CET", text: "Arrive Aachen Hbf; walk to the illuminated Rathaus & Cathedral Christmas market." }
          ],
          highlight: "Warm spiced Printen biscuits and Charlemagne's octagonal Palatine Chapel."
        },
        {
          dayTitle: "Day 2: Aachen → Maastricht (50-Min Hop)",
          offsetDays: 1,
          transitMeta: "50 min Direct Regional (€9)",
          operators: "Arriva RE18 Three-Country Train",
          timeline: [
            { time: "10:30 CET", text: "Take the scenic RE18 regional train straight across the Dutch hills to Maastricht." },
            { time: "Afternoon–Night", text: "Visit Boekhandel Dominicanen (a 13th-century church turned bookstore), Meuse bridges & Magical Maastricht." }
          ],
          highlight: "Practically a rest day with two distinct countries inside one afternoon."
        },
        {
          dayTitle: "Day 3: Maastricht → Calais Ferry → St Pancras → Hitchin",
          offsetDays: 2,
          transitMeta: "3h 30m Rail + 1h 30m Ferry + 1h 06m HS1 + 33m Thameslink",
          operators: "NMBS → TER → Balad'in → P&O → Bus 66 → HS1 → Thameslink",
          timeline: [
            { time: "08:40 CET", text: "Train Maastricht → Liège → Brussels/Lille → Calais-Ville (€38), arriving ~12:15 CET." },
            { time: "14:15 CET → 17:40 GMT", text: "P&O ferry (€22) → Bus 66 + HS1 to St Pancras (16:51) → 33-min Thameslink (+€16) to Hitchin." }
          ],
          highlight: "Scenic Meuse valley morning and seamless St Pancras transfer straight to Hitchin."
        }
      ]
    },
    {
      id: "erfurt-arras-ferry",
      number: 9,
      tags: ["rail"],
      name: "Erfurt Medieval Bridge, Arras & Channel Ferry",
      badge: "Southern Corridor • Skips Berlin",
      color: "#DB2777",
      colorSoft: "rgba(219, 39, 119, 0.12)",
      modesSummary: "PKP IC (Wrocław) • DB ICE • TGV/TER • P&O Ferry • HS1",
      transfersSummary: "100% Rail (via Wrocław) + Foot-Passenger Ferry",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Centralna",
      departureTimeLabel: "07:15 CET",
      overnightSummary: "Erfurt (DE) & Arras (FR) Hotels",
      ferryOperator: "Calais → Dover (P&O Ferries Foot Passenger)",
      ferrySummary: "1h 30m White Cliffs crossing",
      transitHours: 20.25,
      ferryHours: 3.5,
      restHours: 34.0,
      totalDoorToDoorHours: 57.75,
      arrivalStation: "Hitchin Station (via St Pancras)",
      arrivalTimeLabel: "~16:10 GMT",
      arrivalDayOffset: 2,
      baseCosts: {
        continental: 157,
        seaFerry: 22,
        ukLocal: 47,
        hotels: 185,
        food: 95
      },
      costRange: [440, 600],
      ratings: { scenic: 5, comfort: 5, budget: 2 },
      summary:
        "Takes the southern Polish rail line via Wrocław so you don't even pass through Berlin. Night 1 is in Erfurt (home to the inhabited medieval Krämerbrücke bridge), and Night 2 is in Arras — an architectural gem in northern France with two Flemish-Baroque squares and a market open through Dec 30.",
      pros: [
        "Routes via Wrocław & Dresden — skips Berlin, Frankfurt, Amsterdam, and Paris entirely",
        "Arras's Grand'Place & Place des Héros are among Europe's prettiest hidden winter squares",
        "Direct 1h 20m morning TER train straight from Arras to Calais-Ville"
      ],
      cons: [
        "Most expensive rail itinerary (~€490) due to multi-border ICE/TGV connections",
        "Day 2 across central Germany & Belgium takes ~7h 30m by train"
      ],
      stops: [
        {
          name: "Warszawa Centralna",
          country: "Poland",
          coords: [52.2288, 21.0033],
          role: "Train Departure",
          note: "Take PKP Intercity southwest via Wrocław instead of Berlin."
        },
        {
          name: "Erfurt (Night 1)",
          country: "Germany",
          coords: [50.9725, 11.0378],
          role: "Overnight Hotel 1",
          note: "Famous Krämerbrücke medieval bridge & Cathedral Square market (through Dec 22); hotel ~€90."
        },
        {
          name: "Arras (Night 2)",
          country: "France",
          coords: [50.287, 2.781],
          role: "Overnight Hotel 2",
          note: "Flemish-Baroque squares & Ville de Noël market (through Dec 30); hotel ~€95."
        },
        {
          name: "Calais-Ville & Port",
          country: "France",
          coords: [50.9665, 1.8693],
          role: "Foot-Passenger Ferry",
          note: "Direct 1h 20m TER from Arras + FREE Balad'in shuttle to P&O."
        },
        {
          name: "London St Pancras (Transfer)",
          country: "United Kingdom",
          coords: [51.5319, -0.1263],
          role: "Same-Station Transfer",
          note: "Arrives 15:21 GMT via HS1; walk downstairs to Thameslink."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "33-min direct Thameslink train arrives ~16:10 GMT."
        }
      ],
      railSegments: [
        [
          [52.2288, 21.0033],
          [51.098, 17.036],
          [51.04, 13.732],
          [50.9725, 11.0378],
          [50.8, 9.75],
          [50.943, 6.958],
          [50.835, 4.336],
          [50.636, 3.07],
          [50.287, 2.781],
          [50.525, 2.63],
          [50.751, 2.261],
          [50.951, 1.852],
          [50.9665, 1.8693]
        ],
        [
          [51.1279, 1.3264],
          [51.1255, 1.3055],
          [51.14, 0.875],
          [51.44, 0.32],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      coachSegments: [],
      seaSegments: [
        [
          [50.9665, 1.8693],
          [51.04, 1.58],
          [51.1279, 1.3264]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Erfurt",
          mode: "rail",
          modeLabel: "PKP IC (Wrocław) + DB",
          duration: "9h 30m",
          coords: [
            [52.2288, 21.0033],
            [51.098, 17.036],
            [51.04, 13.732],
            [50.9725, 11.0378]
          ]
        },
        {
          from: "Erfurt",
          to: "Arras",
          mode: "rail",
          modeLabel: "DB ICE + TGV/TER",
          duration: "7h 30m",
          coords: [
            [50.9725, 11.0378],
            [50.8, 9.75],
            [50.943, 6.958],
            [50.835, 4.336],
            [50.636, 3.07],
            [50.287, 2.781]
          ]
        },
        {
          from: "Arras",
          to: "Calais Port",
          mode: "rail",
          modeLabel: "Direct SNCF TER + Balad'in",
          duration: "1h 20m",
          coords: [
            [50.287, 2.781],
            [50.525, 2.63],
            [50.751, 2.261],
            [50.951, 1.852],
            [50.9665, 1.8693]
          ]
        },
        {
          from: "Calais",
          to: "Dover",
          mode: "sea",
          modeLabel: "P&O Foot Ferry",
          duration: "1h 30m",
          coords: [
            [50.9665, 1.8693],
            [51.04, 1.58],
            [51.1279, 1.3264]
          ]
        },
        {
          from: "Dover",
          to: "St Pancras → Hitchin",
          mode: "rail",
          modeLabel: "Bus 66 + HS1 + Thameslink",
          duration: "1h 55m",
          coords: [
            [51.1279, 1.3264],
            [51.1255, 1.3055],
            [51.14, 0.875],
            [51.44, 0.32],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "PKP Intercity (Warsaw → Wrocław)", note: "Southern corridor (skips Berlin)", url: "https://www.intercity.pl/en/" },
        { label: "DB International (Wrocław/Dresden → Erfurt → Arras)", note: "ICE + cross-border rail", url: "https://int.bahn.de/en" },
        { label: "SNCF Connect (Arras → Calais-Ville)", note: "Direct 1h 20m TER train", url: "https://www.sncf-connect.com/en-en" },
        { label: "P&O Ferries (Calais → Dover Foot Passenger)", note: "Online-only booking, 90m cutoff", url: "https://www.poferries.com/en/routes/dover-to-calais" },
        { label: "Southeastern / Thameslink (Dover → Hitchin)", note: "HS1 + 33m Thameslink via St Pancras", url: "https://www.southeasternrailway.co.uk" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Warsaw → Wrocław → Dresden → Erfurt",
          offsetDays: 0,
          transitMeta: "~9h 30m PKP IC + DB (€60)",
          operators: "PKP Intercity → Trilex/DB RE → DB ICE",
          timeline: [
            { time: "07:15 CET", text: "Depart Warsaw southwest through Wrocław and Saxony (completely avoiding Berlin)." },
            { time: "16:45 CET", text: "Arrive Erfurt Hbf; explore the candlelit Krämerbrücke shop-bridge & Cathedral steps." }
          ],
          highlight: "One of Germany's best-preserved medieval towns, glowing right before Christmas."
        },
        {
          dayTitle: "Day 2: Erfurt → Brussels → Arras",
          offsetDays: 1,
          transitMeta: "~7h 30m ICE + TGV/TER (€78)",
          operators: "DB ICE → NMBS/TGV → SNCF TER",
          timeline: [
            { time: "08:55 CET", text: "Board ICE west via Kassel/Cologne (bypassing Frankfurt) and Brussels/Lille to Arras." },
            { time: "16:30 CET", text: "Arrive Arras; admire the illuminated Baroque gables of Place des Héros." }
          ],
          highlight: "Feels like a quieter, French-Flemish miniature Bruges."
        },
        {
          dayTitle: "Day 3: Arras → Calais Ferry → St Pancras → Hitchin",
          offsetDays: 2,
          transitMeta: "1h 20m TER + 1h 30m Ferry + 1h 06m HS1 + 33m Thameslink",
          operators: "SNCF TER → Balad'in → P&O → Bus 66 → HS1 → Thameslink",
          timeline: [
            { time: "09:10 CET", text: "Direct morning TER Arras → Calais-Ville (€19), arriving 10:30 CET." },
            { time: "12:35 CET → 16:10 GMT", text: "P&O ferry (€22) → Bus 66 + HS1 into St Pancras (15:21) → 33-min Thameslink (+€16) to Hitchin." }
          ],
          highlight: "Zero transfers on the French regional leg to Calais, and same-station transfer at St Pancras."
        }
      ]
    },
    {
      id: "rouen-dieppe-ferry",
      number: 10,
      tags: ["coach", "budget"],
      name: "Normandy Rouen & Dieppe–Newhaven Ferry",
      badge: "Normandy + 4h Classic Ferry",
      color: "#4F46E5",
      colorSoft: "rgba(79, 70, 229, 0.12)",
      modesSummary: "Overnight FlixBus • TER • DFDS 4h Ferry • Southern • Thameslink",
      transfersSummary: "Bus → Rouen → TER → DFDS → Southern → Tube → Thameslink",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Zachodnia",
      departureTimeLabel: "16:30 CET",
      overnightSummary: "Coach Night + Rouen Hotel (FR)",
      ferryOperator: "Dieppe → Newhaven (DFDS 4h Foot Ferry)",
      ferrySummary: "4h Normandy–Sussex sea crossing",
      transitHours: 26.0,
      ferryHours: 5.5,
      restHours: 18.0,
      totalDoorToDoorHours: 49.5,
      arrivalStation: "Hitchin Station (via Victoria)",
      arrivalTimeLabel: "~18:35 GMT",
      arrivalDayOffset: 2,
      baseCosts: {
        continental: 90,
        seaFerry: 45,
        ukLocal: 42,
        hotels: 95,
        food: 68
      },
      costRange: [290, 415],
      ratings: { scenic: 5, comfort: 3, budget: 4 },
      summary:
        "Experience a completely different English Channel crossing via historic Normandy! Ride an overnight coach via Brussels/Lille into half-timbered Rouen (Monet's Gothic Cathedral & Christmas market through Dec 24), then take a 45-minute train to Dieppe for DFDS's classic 4-hour foot-passenger ferry to Sussex and onward rail to London Victoria.",
      pros: [
        "True 4-hour ocean ferry voyage on the Alabaster Coast (20% DFDS discount for students / under-26!)",
        "Rouen's half-timbered lanes & Gothic Cathedral look magical at Christmas",
        "Newhaven Harbour train station sits directly at the ferry exit — zero port buses needed in the UK"
      ],
      cons: [
        "Dieppe–Newhaven only runs ~2–3 sailings per day — check winter timetable carefully",
        "Dieppe station to ferry terminal is a ~20-minute flat riverside walk (or quick €8 taxi)"
      ],
      stops: [
        {
          name: "Warszawa Zachodnia",
          country: "Poland",
          coords: [52.2196, 20.9628],
          role: "Coach Departure",
          note: "Overnight FlixBus via Brussels/Lille into Normandy (~€78)."
        },
        {
          name: "Rouen (Overnight)",
          country: "France",
          coords: [49.4488, 1.0939],
          role: "Scenic Hotel Stop",
          note: "Half-timbered Old Town, Monet's Cathedral & Christmas market (through Dec 24); hotel ~€95."
        },
        {
          name: "Dieppe Ferry Terminal",
          country: "France",
          coords: [49.9278, 1.0846],
          role: "DFDS Sea Port",
          note: "45-min TER from Rouen; DFDS 4h foot-passenger ferry (~€45, 20% off for students/under-26)."
        },
        {
          name: "Newhaven Harbour",
          country: "United Kingdom",
          coords: [50.7897, 0.0566],
          role: "UK Rail & Port",
          note: "Clear UK border; board Southern train right beside the terminal."
        },
        {
          name: "London Victoria (Transfer)",
          country: "United Kingdom",
          coords: [51.4952, -0.1439],
          role: "Tube Transfer",
          note: "Southern rail arrives ~17:35 GMT; hop on Victoria Line Tube (10 min) to King's Cross St Pancras."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "33-min direct Thameslink / Great Northern train arrives ~18:35 GMT."
        }
      ],
      coachSegments: [
        [
          [52.2196, 20.9628],
          [52.39, 16.91],
          [52.33, 13.38],
          [52.37, 9.73],
          [51.51, 7.46],
          [50.835, 4.336],
          [50.6365, 3.0706],
          [49.894, 2.295],
          [49.4488, 1.0939]
        ]
      ],
      railSegments: [
        [
          [49.4488, 1.0939],
          [49.68, 1.12],
          [49.922, 1.0775],
          [49.9278, 1.0846]
        ],
        [
          [50.7897, 0.0566],
          [50.874, 0.011],
          [51.0, -0.105],
          [51.4952, -0.1439],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      seaSegments: [
        [
          [49.9278, 1.0846],
          [50.35, 0.56],
          [50.7897, 0.0566]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Rouen",
          mode: "coach",
          modeLabel: "Overnight FlixBus",
          duration: "23h 00m",
          coords: [
            [52.2196, 20.9628],
            [52.39, 16.91],
            [52.33, 13.38],
            [52.37, 9.73],
            [51.51, 7.46],
            [50.835, 4.336],
            [50.6365, 3.0706],
            [49.894, 2.295],
            [49.4488, 1.0939]
          ]
        },
        {
          from: "Rouen",
          to: "Dieppe Port",
          mode: "rail",
          modeLabel: "Direct SNCF TER",
          duration: "45m",
          coords: [
            [49.4488, 1.0939],
            [49.68, 1.12],
            [49.922, 1.0775],
            [49.9278, 1.0846]
          ]
        },
        {
          from: "Dieppe",
          to: "Newhaven",
          mode: "sea",
          modeLabel: "DFDS 4h Foot Ferry",
          duration: "4h 00m",
          coords: [
            [49.9278, 1.0846],
            [50.35, 0.56],
            [50.7897, 0.0566]
          ]
        },
        {
          from: "Newhaven",
          to: "Victoria → Hitchin",
          mode: "rail",
          modeLabel: "Southern + Tube + Thameslink",
          duration: "2h 30m",
          coords: [
            [50.7897, 0.0566],
            [50.874, 0.011],
            [51.0, -0.105],
            [51.4952, -0.1439],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "FlixBus (Warsaw → Rouen)", note: "Overnight coach via Belgium", url: "https://www.flixbus.co.uk/" },
        { label: "SNCF Connect (Rouen → Dieppe)", note: "Direct 45-min TER train", url: "https://www.sncf-connect.com/en-en" },
        { label: "DFDS Seaways (Dieppe → Newhaven Foot Ferry)", note: "4h ferry (20% student/U26 discount)", url: "https://www.dfds.com/en-gb/passenger-ferries/ferry-crossings/ferries-to-uk/dieppe-newhaven" },
        { label: "Southern Railway (Newhaven → Victoria → Hitchin)", note: "Through-ticket incl. London Tube", url: "https://www.southernrailway.com" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Overnight Coach from Warsaw",
          offsetDays: 0,
          transitMeta: "Overnight FlixBus (~€78)",
          operators: "FlixBus (Warszawa Zachodnia → Rouen)",
          timeline: [
            { time: "16:30 CET", text: "Depart Warszawa Zachodnia westbound via Germany and Belgium (skips Paris)." },
            { time: "Night", text: "Overnight coach ride toward Normandy." }
          ],
          highlight: "Avoids Paris completely while reaching northern France's prettiest medieval city."
        },
        {
          dayTitle: "Day 2: Rouen Half-Timbered Old Town",
          offsetDays: 1,
          transitMeta: "Arrive Afternoon + Hotel (€95)",
          operators: "FlixBus + Boutique Hotel Rouen",
          timeline: [
            { time: "15:30 CET", text: "Arrive Rouen; check into historic center hotel near Gros-Horloge." },
            { time: "Evening", text: "Walk Rue du Gros-Horloge, Notre-Dame Cathedral & Place du Vieux-Marché winter chalets." }
          ],
          highlight: "Over 2,000 half-timbered houses and famous Norman cider & pastries."
        },
        {
          dayTitle: "Day 3: Rouen → Dieppe 4h Ferry → Victoria → Hitchin",
          offsetDays: 2,
          transitMeta: "45m TER + 4h DFDS Ferry + Southern + Tube + 33m Hitchin Rail",
          operators: "SNCF TER → DFDS Seaways → Southern → Victoria Line → Thameslink",
          timeline: [
            { time: "09:40 CET", text: "Direct TER Rouen → Dieppe (45 min, €12); walk/taxi to Gare Maritime ferry terminal." },
            { time: "12:30 CET → 15:30 GMT", text: "DFDS 4-hour sea crossing Dieppe → Newhaven (~€45; 20% off with student/under-26 ID)." },
            { time: "16:05 → 18:35 GMT", text: "Southern train to London Victoria (17:35) → 10m Victoria Line Tube → St Pancras → 33m train to Hitchin (+€42 UK rail)." }
          ],
          highlight: "Tip: Buying a single through-ticket 'Newhaven Harbour → Hitchin' on Trainline/National Rail covers the Tube transfer automatically."
        }
      ]
    },
    {
      id: "canterbury-uk-overnight",
      number: 11,
      tags: ["coach", "budget"],
      name: "UK-Side Overnight in Medieval Canterbury",
      badge: "Stress-Free Dec 22 Morning",
      color: "#059669",
      colorSoft: "rgba(5, 150, 105, 0.12)",
      modesSummary: "Overnight FlixBus • TER • P&O Evening Ferry • HS1 Train",
      transfersSummary: "Bus → TER → Evening Ferry → Canterbury Hotel → HS1",
      daysCount: 3,
      nightsCount: 2,
      recommendedDepDate: "2026-12-20",
      departureStation: "Warszawa Zachodnia",
      departureTimeLabel: "17:30 CET",
      overnightSummary: "Coach Night + Canterbury Hotel (UK)",
      ferryOperator: "Calais → Dover (P&O Evening Foot Ferry)",
      ferrySummary: "1h 30m evening ferry (sleep in UK!)",
      transitHours: 25.25,
      ferryHours: 3.5,
      restHours: 13.5,
      totalDoorToDoorHours: 42.25,
      arrivalStation: "Hitchin Station (via St Pancras)",
      arrivalTimeLabel: "~10:40 GMT",
      arrivalDayOffset: 2,
      baseCosts: {
        continental: 93,
        seaFerry: 22,
        ukLocal: 50,
        hotels: 100,
        food: 70
      },
      costRange: [285, 410],
      ratings: { scenic: 5, comfort: 4, budget: 4 },
      summary:
        "Clear the English Channel a full day early! Cross France and the Dover Strait on Day 2 afternoon, then sleep inside the ancient walls of Canterbury — famous for its UNESCO Cathedral, cobbled lanes, and cozy English pubs — before a calm morning HS1 + Thameslink connection reaching Hitchin by ~10:40 GMT.",
      pros: [
        "Zero ferry or border risk on Dec 22 — you are already in England the night before",
        "Waking up in cobbled Canterbury with a traditional English breakfast and calm ride to Hitchin",
        "Arrives Hitchin Station at ~10:40 GMT"
      ],
      cons: [
        "Day 2 moves briskly from Lille/Calais onto the afternoon ferry to reach Canterbury by dinner",
        "Winter evening Channel crossings have twilight/night views instead of bright midday cliffs"
      ],
      stops: [
        {
          name: "Warszawa Zachodnia",
          country: "Poland",
          coords: [52.2196, 20.9628],
          role: "Coach Departure",
          note: "17:30 CET overnight FlixBus to Lille (~€75)."
        },
        {
          name: "Calais-Ville & Port",
          country: "France",
          coords: [50.9665, 1.8693],
          role: "Afternoon Ferry",
          note: "TER from Lille → FREE Balad'in shuttle → P&O 16:55 CET ferry."
        },
        {
          name: "Canterbury (Overnight)",
          country: "United Kingdom",
          coords: [51.2802, 1.0789],
          role: "UK Cathedral Hotel",
          note: "20 min by train from Dover Priory; UNESCO Cathedral walls & festive lights; hotel ~€100."
        },
        {
          name: "London St Pancras (Transfer)",
          country: "United Kingdom",
          coords: [51.5319, -0.1263],
          role: "Same-Station Transfer",
          note: "55-min HS1 arrives 09:51 GMT; walk downstairs to Thameslink."
        },
        {
          name: "Hitchin Station (Finish)",
          country: "United Kingdom",
          coords: [51.9532, -0.2646],
          role: "Final Destination",
          note: "33-min direct Thameslink train arrives ~10:40 GMT."
        }
      ],
      coachSegments: [
        [
          [52.2196, 20.9628],
          [52.39, 16.91],
          [52.33, 13.38],
          [52.37, 9.73],
          [51.51, 7.46],
          [50.835, 4.336],
          [50.6365, 3.0706]
        ]
      ],
      railSegments: [
        [
          [50.6365, 3.0706],
          [50.751, 2.261],
          [50.951, 1.852],
          [50.9665, 1.8693]
        ],
        [
          [51.1279, 1.3264],
          [51.1255, 1.3055],
          [51.2802, 1.0789],
          [51.44, 0.32],
          [51.5319, -0.1263],
          [51.9018, -0.207],
          [51.9532, -0.2646]
        ]
      ],
      seaSegments: [
        [
          [50.9665, 1.8693],
          [51.04, 1.58],
          [51.1279, 1.3264]
        ]
      ],
      legs: [
        {
          from: "Warsaw",
          to: "Lille",
          mode: "coach",
          modeLabel: "Overnight FlixBus",
          duration: "21h 30m",
          coords: [
            [52.2196, 20.9628],
            [52.39, 16.91],
            [52.33, 13.38],
            [52.37, 9.73],
            [51.51, 7.46],
            [50.835, 4.336],
            [50.6365, 3.0706]
          ]
        },
        {
          from: "Lille",
          to: "Calais Port",
          mode: "rail",
          modeLabel: "Direct SNCF TER + Balad'in",
          duration: "1h 15m",
          coords: [
            [50.6365, 3.0706],
            [50.751, 2.261],
            [50.951, 1.852],
            [50.9665, 1.8693]
          ]
        },
        {
          from: "Calais",
          to: "Dover",
          mode: "sea",
          modeLabel: "P&O Evening Foot Ferry",
          duration: "1h 30m",
          coords: [
            [50.9665, 1.8693],
            [51.04, 1.58],
            [51.1279, 1.3264]
          ]
        },
        {
          from: "Dover",
          to: "Canterbury",
          mode: "rail",
          modeLabel: "Bus 66 + Southeastern",
          duration: "35m",
          coords: [
            [51.1279, 1.3264],
            [51.1255, 1.3055],
            [51.2802, 1.0789]
          ]
        },
        {
          from: "Canterbury",
          to: "St Pancras → Hitchin",
          mode: "rail",
          modeLabel: "HS1 + Thameslink",
          duration: "1h 40m",
          coords: [
            [51.2802, 1.0789],
            [51.44, 0.32],
            [51.5319, -0.1263],
            [51.9018, -0.207],
            [51.9532, -0.2646]
          ]
        }
      ],
      bookingLinks: [
        { label: "FlixBus (Warsaw → Lille)", note: "Overnight westbound coach", url: "https://www.flixbus.co.uk/" },
        { label: "SNCF Connect (Lille → Calais-Ville)", note: "Direct 1h 15m TER train", url: "https://www.sncf-connect.com/en-en" },
        { label: "P&O Ferries (Calais → Dover Evening Ferry)", note: "Online-only booking, 90m cutoff", url: "https://www.poferries.com/en/routes/dover-to-calais" },
        { label: "Southeastern / Thameslink (Dover → Canterbury → Hitchin)", note: "HS1 + 33m Thameslink via St Pancras", url: "https://www.southeasternrailway.co.uk" }
      ],
      itinerary: [
        {
          dayTitle: "Day 1: Overnight Coach from Warsaw",
          offsetDays: 0,
          transitMeta: "Overnight FlixBus (~€75)",
          operators: "FlixBus (Warszawa Zachodnia → Lille)",
          timeline: [
            { time: "17:30 CET", text: "Board westbound overnight FlixBus from Warszawa Zachodnia." },
            { time: "Night", text: "Sleep across northern Germany & Belgium." }
          ],
          highlight: "Gets you all the way to the French border before Day 2 afternoon."
        },
        {
          dayTitle: "Day 2: Lille → Calais Ferry → Canterbury Cathedral Night",
          offsetDays: 1,
          transitMeta: "1h 15m TER + 1h 30m Ferry + 20m UK Train",
          operators: "SNCF TER → P&O Ferries → Bus 66 → Southeastern",
          timeline: [
            { time: "13:50 CET", text: "Direct TER Lille Flandres → Calais-Ville (€18); Balad'in shuttle to P&O." },
            { time: "16:55 CET → 17:25 GMT", text: "Cross the Channel on P&O (€22) and clear UK border on Day 2." },
            { time: "18:45 GMT", text: "Short 20-min train Dover Priory → Canterbury East/West; enjoy festive pubs & Cathedral lights (€100)." }
          ],
          highlight: "Removes every bit of cross-border time pressure on your arrival morning."
        },
        {
          dayTitle: "Day 3: Canterbury → St Pancras → Hitchin",
          offsetDays: 2,
          transitMeta: "55m HS1 + 33m Thameslink (€40 total UK rail)",
          operators: "Southeastern HS1 → Thameslink",
          timeline: [
            { time: "08:56 GMT", text: "Relaxed breakfast in Canterbury, then board the direct Southeastern HS1 train from Canterbury West." },
            { time: "09:51 → 10:40 GMT", text: "Arrive St Pancras (09:51) and step straight onto a 33-min Thameslink train to Hitchin Station." }
          ],
          highlight: "The calmest possible final morning all the way to Hitchin."
        }
      ]
    }
  ],
  checklistItems: [
    {
      id: "trc-uk-visa",
      tag: "Docs — Ready",
      urgent: false,
      title: "Passport + UK Visa + EU Temporary Residence Card (TRC)",
      detail: "With a valid UK Visa, you do NOT need a UK ETA (£20 saved). Keep your passport, UK Visa (or eVisa share code printout), and valid EU TRC in your hand luggage for juxtaposed border checks at Calais/Harwich and Schengen return."
    },
    {
      id: "po-foot-rules",
      tag: "Urgent — Ferry Rules",
      urgent: true,
      title: "Book Foot-Passenger Ferry Tickets Online (90-Min Cutoff)",
      detail: "For Options 2, 3, 5, 7, 8, 9 & 11, P&O is the ONLY Calais–Dover operator taking foot passengers (not sold at port, strict 90-min check-in). For Option 10 (Dieppe–Newhaven), DFDS offers 20% off for students/under-26."
    },
    {
      id: "stena-cabin",
      tag: "Urgent — Option 1",
      urgent: true,
      title: "Reserve Stena Line Overnight Cabin Early (Dutchflyer)",
      detail: "For Option 1, an en-suite cabin is mandatory on the 22:00 Hook of Holland → Harwich sailing. Standard inside cabins sell out fastest in the week before Christmas."
    },
    {
      id: "port-shuttles",
      tag: "Port Links",
      urgent: false,
      title: "Save Port-to-Station Shuttle Details Offline",
      detail: "Calais-Ville ↔ Port: FREE Balad'in shuttle (Mon–Sat 08:00–19:00). Dover Port ↔ Dover Priory: Stagecoach Bus 66 (~£3). Rotterdam ↔ Hook of Holland Port: RET Metro Line B (~€4.50, stops right at the terminal)."
    },
    {
      id: "transit-apps",
      tag: "Booking Apps",
      urgent: false,
      title: "Install DB Navigator, PKP/Bilkom, SNCB, FlixBus & Trainline",
      detail: "Download mobile QR tickets ahead of time and keep PDFs offline in case mobile data drops during Channel crossings or border checks."
    },
    {
      id: "luggage-plugs",
      tag: "Packing",
      urgent: false,
      title: "Daypack + UK Type-G Adapter + Power Bank",
      detail: "Pack an overnight cube in a small backpack for Stena Line (Option 1) or coaches (Options 2 & 4) so your main suitcase stays tucked away, plus a UK 3-pin adapter and EU/UK roaming check."
    }
  ]
};

/* Local Verified Photo Library (Wikimedia Commons CC-BY-SA / Public Domain cached in images/) */
TRIP_DATA.photos = {
  warsaw: {
    src: "images/warsaw.jpg",
    title: "Warsaw — Starting Point",
    caption: "Warsaw skyline around Warszawa Centralna & Palace of Culture before your westbound journey.",
    credit: "Wikimedia Commons"
  },
  hitchin: {
    src: "images/hitchin.jpg",
    title: "Hitchin — Final Destination",
    caption: "Hitchin Market Place & St Mary's Church in Hertfordshire — a short walk from Hitchin Station.",
    credit: "Wikimedia Commons"
  },
  cambridge: {
    src: "images/cambridge.jpg",
    title: "Cambridge — East Anglia Rail Hub",
    caption: "Options 1 & 6 connect straight via Cambridge (bypassing London completely) before a 35-min hop to Hitchin.",
    credit: "Wikimedia Commons"
  },
  stpancras: {
    src: "images/stpancras.jpg",
    title: "London St Pancras International",
    caption: "HS1 trains from Dover arrive directly upstairs; Thameslink direct trains to Hitchin depart downstairs (33 min).",
    credit: "Wikimedia Commons"
  },
  dover_cliffs: {
    src: "images/dover_cliffs.jpg",
    title: "White Cliffs of Dover from the Sea",
    caption: "The iconic view greeting foot passengers standing on the upper deck approaching Dover Eastern Docks.",
    credit: "Wikimedia Commons"
  },
  stena_exterior: {
    src: "images/stena_exterior.jpg",
    title: "Stena Hollandica — North Sea Superferry",
    caption: "Exterior view of Stena Line's massive superferry operating Hook of Holland ↔ Harwich International.",
    credit: "Wikimedia Commons"
  },
  stena_cabin: {
    src: "images/stena_cabin.jpg",
    title: "Stena Britannica — Private En-Suite Cabin",
    caption: "Inside an actual Stena Line cabin on the Hook of Holland ↔ Harwich sister vessel (bed, desk & private shower).",
    credit: "Wikimedia Commons"
  },
  po_exterior: {
    src: "images/po_exterior.jpg",
    title: "MS P&O Pioneer — Calais ↔ Dover Superferry",
    caption: "P&O's new double-ended hybrid ferry operating the 90-minute English Channel foot-passenger route.",
    credit: "Wikimedia Commons"
  },
  dfds_exterior: {
    src: "images/dfds_exterior.jpg",
    title: "MS Côte d'Albâtre — Dieppe ↔ Newhaven Ferry",
    caption: "DFDS's classic Normandy ferry operating the scenic 4-hour Dieppe ↔ Newhaven Channel crossing.",
    credit: "Wikimedia Commons"
  },
  ferry_top_deck: {
    src: "images/ferry_top_deck.jpg",
    title: "Ferry Exterior — Open Top Sun Deck",
    caption: "What the outside top deck of a cross-Channel ferry looks like for sea-air walks & cliff photography.",
    credit: "Wikimedia Commons"
  },
  ferry_lounge: {
    src: "images/ferry_lounge.jpg",
    title: "Ferry Interior — Panorama Lounge & Seats",
    caption: "Typical cushioned lounge armchairs and panoramic windows inside modern English Channel ferries.",
    credit: "Wikimedia Commons"
  },
  ferry_cafe: {
    src: "images/ferry_cafe.jpg",
    title: "Ferry Interior — Café & Dining Deck",
    caption: "Relaxed café tables and hot-meal dining space onboard cross-Channel passenger ferries.",
    credit: "Wikimedia Commons"
  },
  flixbus: {
    src: "images/flixbus.jpg",
    title: "Long-Distance Double-Decker Coach",
    caption: "Modern European intercity coach (reclining seats, Wi-Fi, power outlets) used on overnight legs.",
    credit: "Wikimedia Commons"
  },
  ice_train: {
    src: "images/ice_train.jpg",
    title: "DB ICE High-Speed Train",
    caption: "Quiet, spacious EuroCity & ICE intercity trains linking Warsaw across Germany, Benelux & France.",
    credit: "Wikimedia Commons"
  },
  delft: {
    src: "images/delft.jpg",
    title: "Delft, Netherlands — Canal Dinner Stop",
    caption: "Historic brick spires & tree-lined canals 15 min from Rotterdam — authentic Holland without Amsterdam crowds.",
    credit: "Wikimedia Commons"
  },
  bruges: {
    src: "images/bruges.jpg",
    title: "Bruges, Belgium — Winter Glow Canals",
    caption: "UNESCO medieval rooftops, canals, and the Belfry hosting Europe's Winter Glow light festival.",
    credit: "Wikimedia Commons"
  },
  goslar: {
    src: "images/goslar.jpg",
    title: "Goslar, Harz Mountains (Germany)",
    caption: "UNESCO timber-framed town & Imperial Palace hosting the pine-forest Weihnachtswald Christmas market.",
    credit: "Wikimedia Commons"
  },
  ghent: {
    src: "images/ghent.jpg",
    title: "Ghent, Belgium — Graslei Waterfront",
    caption: "Illuminated medieval guildhalls along the Leie riverfront during Gentse Winterfeesten.",
    credit: "Wikimedia Commons"
  },
  lille: {
    src: "images/lille.jpg",
    title: "Lille, France — Vieille Bourse & Vieux-Lille",
    caption: "Ornate Flemish-Baroque architecture beside Place Rihour's Marché de Noël (open through Dec 30).",
    credit: "Wikimedia Commons"
  },
  bremen: {
    src: "images/bremen.jpg",
    title: "Bremen, Germany — Blue-Hour Market Square",
    caption: "UNESCO Town Hall, Cathedral & medieval Schnoor lanes glowing during Schlachte-Zauber.",
    credit: "Wikimedia Commons"
  },
  utrecht: {
    src: "images/utrecht.jpg",
    title: "Utrecht, Netherlands — Oudegracht Canals",
    caption: "Unique two-level sunken canal wharves & historic cafés — 40 min from Rotterdam, skipping Amsterdam.",
    credit: "Wikimedia Commons"
  },
  munster: {
    src: "images/munster.jpg",
    title: "Münster, Germany — Historic Center",
    caption: "Pedestrian-friendly old town with medieval Prinzipalmarkt arcades and five cozy Christmas markets.",
    credit: "Wikimedia Commons"
  },
  antwerp: {
    src: "images/antwerp.jpg",
    title: "Antwerpen-Centraal — The Railway Cathedral",
    caption: "Walk straight out of Europe's most breathtaking railway station into Antwerp's Baroque old town.",
    credit: "Wikimedia Commons"
  },
  aachen: {
    src: "images/aachen.jpg",
    title: "Aachen, Germany — Charlemagne's Cathedral",
    caption: "UNESCO Imperial Cathedral surrounded by Aachen's famous Printen gingerbread Christmas market.",
    credit: "Wikimedia Commons"
  },
  maastricht: {
    src: "images/maastricht.jpg",
    title: "Maastricht, Netherlands — Meuse River Sunset",
    caption: "Cobblestone Roman heritage & Magical Maastricht festival on Vrijthof square (open through Dec 29).",
    credit: "Wikimedia Commons"
  },
  erfurt: {
    src: "images/erfurt.jpg",
    title: "Erfurt, Germany — Krämerbrücke Bridge",
    caption: "Europe's longest bridge lined with inhabited medieval timber-framed houses & artisan shops.",
    credit: "Wikimedia Commons"
  },
  arras: {
    src: "images/arras.jpg",
    title: "Arras, France — Flemish-Baroque Squares",
    caption: "Grand'Place & Belfry hosting Arras's Ville de Noël Christmas market (open through Dec 30).",
    credit: "Wikimedia Commons"
  },
  rouen: {
    src: "images/rouen.jpg",
    title: "Rouen, Normandy — Half-Timbered Old Town",
    caption: "Monet's Gothic Cathedral, medieval wooden façades & festive Norman markets (45 min from Dieppe ferry).",
    credit: "Wikimedia Commons"
  },
  canterbury: {
    src: "images/canterbury.jpg",
    title: "Canterbury, England — Cathedral City",
    caption: "Cobbled medieval city walls and UNESCO Cathedral just 20 min from Dover — calm start to Dec 22.",
    credit: "Wikimedia Commons"
  }
};

/* Attach curated 6-photo visual galleries and clear-cut per-stretch choices to all 11 routes */
(function enrichRoutesWithVisualsAndChoices() {
  const URLS = {
    db: "https://int.bahn.de/en",
    pkp: "https://www.intercity.pl/en/",
    flix: "https://www.flixbus.co.uk/",
    sindbad: "https://www.sindbad.pl/en",
    stena: "https://www.stenaline.co.uk/rail-and-sail/to-holland",
    ret: "https://www.ret.nl/en",
    po: "https://www.poferries.com/en/routes/dover-to-calais",
    dfds: "https://www.dfds.com/en-gb/passenger-ferries/ferry-crossings/ferries-to-uk/dieppe-newhaven",
    beurope: "https://www.b-europe.com/EN",
    sncf: "https://www.sncf-connect.com/en-en",
    eurostar: "https://www.eurostar.com",
    gn: "https://www.greatnorthernrail.com",
    se: "https://www.southeasternrailway.co.uk",
    tl: "https://www.thameslinkrailway.com",
    southern: "https://www.southernrailway.com"
  };

  const routeGalleries = {
    "dutchflyer-sleeper": ["warsaw", "delft", "stena_exterior", "stena_cabin", "cambridge", "hitchin"],
    "bruges-foot-ferry": ["warsaw", "bruges", "po_exterior", "dover_cliffs", "ferry_lounge", "hitchin"],
    "all-rail-harz-ghent": ["goslar", "ghent", "po_exterior", "ferry_top_deck", "ferry_cafe", "hitchin"],
    "direct-coach-ferry": ["warsaw", "flixbus", "po_exterior", "ferry_top_deck", "ferry_lounge", "hitchin"],
    "lille-christmas-ferry": ["warsaw", "lille", "po_exterior", "dover_cliffs", "ferry_lounge", "hitchin"],
    "bremen-utrecht-sleeper": ["bremen", "utrecht", "stena_exterior", "stena_cabin", "cambridge", "hitchin"],
    "munster-antwerp-ferry": ["munster", "antwerp", "po_exterior", "ferry_top_deck", "stpancras", "hitchin"],
    "aachen-maastricht-ferry": ["aachen", "maastricht", "po_exterior", "dover_cliffs", "ferry_lounge", "hitchin"],
    "erfurt-arras-ferry": ["erfurt", "arras", "po_exterior", "ferry_top_deck", "stpancras", "hitchin"],
    "rouen-dieppe-ferry": ["warsaw", "rouen", "dfds_exterior", "ferry_top_deck", "ferry_lounge", "hitchin"],
    "canterbury-uk-overnight": ["lille", "po_exterior", "ferry_lounge", "canterbury", "stpancras", "hitchin"]
  };

  function stenaSeaChoices() {
    return [
      {
        badge: "Included in Plan",
        isPrimary: true,
        title: "Stena Line Overnight Inside 2-Berth Cabin (Dutchflyer)",
        duration: "8h 30m (22:00 CET → 06:30 GMT)",
        priceNote: "~€160 (incl. UK rail to Cambridge)",
        detail: "Mandatory private cabin on overnight sailings: fresh sheets, en-suite shower, Wi-Fi & quiet sleep.",
        url: URLS.stena
      },
      {
        badge: "Comfort Upgrade",
        isPrimary: false,
        title: "Outside Sea-View Cabin or Comfort Class",
        duration: "8h 30m overnight",
        priceNote: "+€20 – €45 over inside cabin",
        detail: "Adds a North Sea window view, extra floor space, and optional Stena Plus lounge access.",
        url: URLS.stena
      },
      {
        badge: "Budget Swap",
        isPrimary: false,
        title: "Daytime Sailing Lounge (No Mandatory Cabin)",
        duration: "6h 30m (14:15 CET → 19:45 GMT)",
        priceNote: "~€88 total (saves ~€72 cabin fee)",
        detail: "Relax in free panoramic lounges & top sun deck; requires arriving Hook of Holland by 13:15 CET.",
        url: URLS.stena
      }
    ];
  }

  function poSeaChoices(showEurostarNote) {
    const arr = [
      {
        badge: "Included in Plan",
        isPrimary: true,
        title: "P&O Foot Passenger — Standard Lounges & Top Deck",
        duration: "1h 30m (+90m strict check-in)",
        priceNote: "~€22 online only",
        detail: "Access to open top deck for White Cliffs photos, Food Market café, bar & panoramic seating.",
        url: URLS.po
      },
      {
        badge: "Comfort Upgrade",
        isPrimary: false,
        title: "P&O Club Lounge Upgrade",
        duration: "1h 30m crossing",
        priceNote: "+€16 – €20 onboard/online",
        detail: "Quieter forward-facing panorama armchairs with complimentary hot drinks, wine & pastries.",
        url: URLS.po
      }
    ];
    if (showEurostarNote) {
      arr.push({
        badge: "Weather Backup",
        isPrimary: false,
        title: "Eurostar Direct Channel Tunnel (Skip Ferry)",
        duration: "1h 22m (Lille) / 2h 00m (Brussels)",
        priceNote: "~€110 – €220 late Dec",
        detail: "Fastest storm-proof option straight into St Pancras, right above Hitchin Thameslink platforms.",
        url: URLS.eurostar
      });
    }
    return arr;
  }

  function harwichToHitchinChoices() {
    return [
      {
        badge: "Included in Plan",
        isPrimary: true,
        title: "Harwich → Cambridge (Dutchflyer) → Great Northern to Hitchin",
        duration: "2h 30m (arrives ~09:55 GMT)",
        priceNote: "~€12 extra (Harwich–Cambridge included!)",
        detail: "Skips London completely! Ride across East Anglia to Cambridge, then 35 min direct to Hitchin.",
        url: URLS.gn
      },
      {
        badge: "Alternative",
        isPrimary: false,
        title: "Harwich → London Liverpool St → Tube → King's Cross → Hitchin",
        duration: "~2h 50m",
        priceNote: "~€22 extra (Tube + Thameslink)",
        detail: "Pick only if you want to drop into central London before continuing north to Hitchin.",
        url: URLS.tl
      }
    ];
  }

  function doverToHitchinChoices() {
    return [
      {
        badge: "Included in Plan",
        isPrimary: true,
        title: "Bus 66 → Southeastern HS1 → St Pancras → Direct Thameslink",
        duration: "1h 55m total",
        priceNote: "~€47 combined (~£3 Bus + €28 HS1 + €16 TL)",
        detail: "Same-station change inside St Pancras (walk downstairs to Thameslink Platforms A/B — zero Tube!).",
        url: URLS.se
      },
      {
        badge: "Faster Transfer",
        isPrimary: false,
        title: "Port Taxi to Dover Priory + King's Cross Fast Great Northern",
        duration: "1h 40m total",
        priceNote: "+€10 – €14 vs Bus 66",
        detail: "5-min taxi rank right outside Dover terminal (£12–£15) if carrying heavy bags, then 28-min fast train.",
        url: URLS.gn
      }
    ];
  }

  function legPhotoKey(routeId, leg) {
    const dest = (leg.to || "").toLowerCase();
    if (leg.mode === "sea") {
      if (dest.includes("harwich")) return "stena_exterior";
      if (dest.includes("newhaven")) return "dfds_exterior";
      return "po_exterior";
    }
    if (dest.includes("delft")) return "delft";
    if (dest.includes("bruges")) return "bruges";
    if (dest.includes("goslar")) return "goslar";
    if (dest.includes("ghent")) return "ghent";
    if (dest.includes("lille")) return "lille";
    if (dest.includes("bremen")) return "bremen";
    if (dest.includes("utrecht")) return "utrecht";
    if (dest.includes("münster")) return "munster";
    if (dest.includes("antwerp")) return "antwerp";
    if (dest.includes("aachen")) return "aachen";
    if (dest.includes("maastricht")) return "maastricht";
    if (dest.includes("erfurt")) return "erfurt";
    if (dest.includes("arras")) return "arras";
    if (dest.includes("rouen")) return "rouen";
    if (dest.includes("canterbury")) return "canterbury";
    if (dest.includes("cambridge")) return "cambridge";
    if (dest.includes("hitchin")) return "hitchin";
    if (dest.includes("victoria")) return "flixbus";
    if (dest.includes("dieppe")) return "dfds_exterior";
    if (dest.includes("hook")) return "stena_exterior";
    if (dest.includes("calais")) return "dover_cliffs";
    return leg.mode === "coach" ? "flixbus" : "ice_train";
  }

  function buildLegChoices(route, leg, idx) {
    const dest = (leg.to || "").toLowerCase();

    // 1. Ferry stretches
    if (leg.mode === "sea") {
      if (dest.includes("harwich")) return stenaSeaChoices();
      if (dest.includes("newhaven")) {
        return [
          {
            badge: "Included in Plan",
            isPrimary: true,
            title: "DFDS Standard Observation Lounge & Top Sun Deck",
            duration: "4h 00m (12:30 CET → 15:30 GMT)",
            priceNote: "~€45 (20% off student / under-26!)",
            detail: "Reclining seats, panoramic bar, duty-free shop, and open Alabaster Coast sea decks.",
            url: URLS.dfds
          },
          {
            badge: "Comfort Upgrade",
            isPrimary: false,
            title: "DFDS Private 4-Hour Day Cabin",
            duration: "4h 00m crossing",
            priceNote: "+€25 – €40 cabin add-on",
            detail: "Private en-suite bed & shower for a full midday nap after the overnight coach.",
            url: URLS.dfds
          }
        ];
      }
      if (route.id === "direct-coach-ferry") {
        return [
          {
            badge: "Included in Plan",
            isPrimary: true,
            title: "Coach-on-Ferry Passenger Deck (Included in Ticket)",
            duration: "1h 30m Channel crossing",
            priceNote: "€0 extra (bundled in coach fare)",
            detail: "Exit the coach after boarding and enjoy 90 min in the ferry lounges, café & open top deck.",
            url: URLS.sindbad
          },
          {
            badge: "Comfort Tip",
            isPrimary: false,
            title: "Grab a Hot Meal or Club Lounge Seat Onboard",
            duration: "1h 30m crossing",
            priceNote: "~€12 – €20 onboard",
            detail: "Best stretch to walk around, charge devices, and eat a warm meal between long road legs.",
            url: URLS.po
          }
        ];
      }
      return poSeaChoices(route.id === "lille-christmas-ferry" || route.id === "all-rail-harz-ghent");
    }

    // 2. Final UK stretches into Hitchin
    if (dest.includes("hitchin")) {
      if (dest.includes("cambridge")) return harwichToHitchinChoices();
      if (dest.includes("victoria") || leg.from.toLowerCase().includes("victoria")) {
        return [
          {
            badge: "Included in Plan",
            isPrimary: true,
            title: "Victoria Line Tube (10m) → King's Cross St Pancras → Hitchin",
            duration: leg.duration,
            priceNote: route.id === "rouen-dieppe-ferry" ? "~€42 through-ticket" : "~€20 Tube + Train",
            detail: "Fastest London cross-town link (4 stops on light-blue Victoria Line) then 33m direct to Hitchin.",
            url: route.id === "rouen-dieppe-ferry" ? URLS.southern : URLS.tl
          },
          {
            badge: "Heavy Luggage Option",
            isPrimary: false,
            title: "Taxi / Uber Victoria → King's Cross + Great Northern Fast",
            duration: leg.duration,
            priceNote: "+€15 vs Tube",
            detail: "Avoids stairs with big suitcases at Victoria Underground; trains to Hitchin run every 15–20 min.",
            url: URLS.gn
          }
        ];
      }
      if (leg.from.toLowerCase().includes("canterbury")) {
        return [
          {
            badge: "Included in Plan",
            isPrimary: true,
            title: "Canterbury West HS1 (55m) → St Pancras → Thameslink (33m)",
            duration: "1h 40m total (arrives ~10:40 GMT)",
            priceNote: "~€40 combined",
            detail: "Book a single through-ticket 'Canterbury West → Hitchin' on Southeastern for smooth transfers.",
            url: URLS.se
          },
          {
            badge: "Budget Alternative",
            isPrimary: false,
            title: "Slower Southeastern Mainline via London Bridge + Thameslink",
            duration: "~2h 15m",
            priceNote: "Saves ~€8 – €12 off-peak",
            detail: "Cheaper non-HS1 train from Canterbury East into London Victoria or London Bridge.",
            url: URLS.tl
          }
        ];
      }
      return doverToHitchinChoices();
    }

    // 3. First westbound continental leg from Warsaw
    if (idx === 0) {
      if (route.id === "direct-coach-ferry") {
        return [
          {
            badge: "Included in Plan",
            isPrimary: true,
            title: "Sindbad Direct Coach (Warszawa Zachodnia → London)",
            duration: "24h 30m to Calais Port",
            priceNote: "~€110 all-in (incl. ferry)",
            detail: "Polish specialist operator with high frequency, luggage included & direct London Victoria arrival.",
            url: URLS.sindbad
          },
          {
            badge: "Alternative",
            isPrimary: false,
            title: "FlixBus Direct (+ Optional Neighbor-Free Seat)",
            duration: "~25h to Calais Port",
            priceNote: "~€85 – €130 (+€35 empty seat)",
            detail: "Often slightly cheaper if booked early; reserving an empty adjacent seat makes sleeping far easier.",
            url: URLS.flix
          }
        ];
      }
      if (leg.mode === "coach") {
        return [
          {
            badge: "Included in Plan",
            isPrimary: true,
            title: `Overnight FlixBus (Warszawa Zachodnia → ${leg.to})`,
            duration: leg.duration,
            priceNote: `~€${route.id === "bruges-foot-ferry" ? "55" : route.id === "rouen-dieppe-ferry" ? "78" : "75"}`,
            detail: "Saves a hotel night and drops you directly into town by mid-afternoon for winter sightseeing.",
            url: URLS.flix
          },
          {
            badge: "All-Rail Upgrade",
            isPrimary: false,
            title: `Daytime EuroCity + DB ICE Trains to ${leg.to}`,
            duration: "~14h 30m – 16h 00m",
            priceNote: "+€55 – €90 over coach",
            detail: "Zero overnight bus; spacious tables, dining car & panoramic windows via Berlin/Cologne/Brussels.",
            url: URLS.db
          }
        ];
      }
      // Rail Day 1 from Warsaw
      return [
        {
          badge: "Included in Plan",
          isPrimary: true,
          title: `PKP EuroCity + DB Intercity/ICE (Warsaw → ${leg.to})`,
          duration: leg.duration,
          priceNote: "DB Sparpreis Europa (book as 1 through-ticket)",
          detail: "Booking end-to-end on int.bahn.de protects your connections under EU rail passenger rights.",
          url: route.id === "erfurt-arras-ferry" ? URLS.pkp : URLS.db
        },
        {
          badge: "Budget Swap",
          isPrimary: false,
          title: `Overnight FlixBus (Warsaw → ${leg.to})`,
          duration: "~13h – 18h overnight",
          priceNote: "Saves ~€30 – €50",
          detail: "Cheaper alternative if mid-December DB Sparpreis fares spike close to departure.",
          url: URLS.flix
        }
      ];
    }

    // 4. Short port-approach / regional stretches
    if (dest.includes("hook of holland")) {
      return [
        {
          badge: "Included in Plan",
          isPrimary: true,
          title: "NS Train + RET Metro Line B → Hoek van Holland Haven",
          duration: leg.duration,
          priceNote: "~€5 – €10 (tap contactless card!)",
          detail: "Metro Line B stops literally steps from the Stena Line terminal entrance — no ticket app required.",
          url: URLS.ret
        },
        {
          badge: "Alternative",
          isPrimary: false,
          title: "Taxi / Uber directly from Delft or Rotterdam to Port",
          duration: "25 min",
          priceNote: "~€40 – €55 (splits well for 2–4)",
          detail: "Door-to-terminal convenience if carrying multiple large bags in winter rain.",
          url: URLS.ret
        }
      ];
    }

    if (dest.includes("calais")) {
      return [
        {
          badge: "Included in Plan",
          isPrimary: true,
          title: `${leg.modeLabel} (${leg.from} → Calais-Ville) + FREE Balad'in`,
          duration: leg.duration,
          priceNote: "~€18 – €38 (Balad'in shuttle €0)",
          detail: "Balad'in shuttle runs Mon–Sat 08:00–19:00 every 15–22 min from Calais-Ville right to P&O check-in.",
          url: leg.from === "Lille" || leg.from === "Arras" ? URLS.sncf : URLS.beurope
        },
        {
          badge: "Sunday / Late Backup",
          isPrimary: false,
          title: "Taxi from Calais-Ville Station to Ferry Terminal",
          duration: "8 min",
          priceNote: "~€12 – €15",
          detail: "Use if arriving on a Sunday (when Balad'in doesn't run) or cutting it close to the 90-min cutoff.",
          url: URLS.sncf
        }
      ];
    }

    if (dest.includes("dieppe")) {
      return [
        {
          badge: "Included in Plan",
          isPrimary: true,
          title: "Direct SNCF TER (Rouen-Rive-Droite → Dieppe) + Walk",
          duration: "45m train + 20m flat walk",
          priceNote: "~€12",
          detail: "Frequent direct regional train to Dieppe harbor; flat 1.5 km riverside walk to Gare Maritime.",
          url: URLS.sncf
        },
        {
          badge: "Heavy Luggage Option",
          isPrimary: false,
          title: "Local Taxi from Dieppe Station to Ferry Terminal",
          duration: "5 min",
          priceNote: "~€8 – €10",
          detail: "Quick hop across the harbor bridge straight to DFDS check-in.",
          url: URLS.dfds
        }
      ];
    }

    if (dest.includes("canterbury")) {
      return [
        {
          badge: "Included in Plan",
          isPrimary: true,
          title: "Stagecoach Bus 66 + Southeastern Train (Dover → Canterbury)",
          duration: "35m total",
          priceNote: "~€10 combined",
          detail: "Direct 20-min train from Dover Priory straight into Canterbury East.",
          url: URLS.se
        },
        {
          badge: "Alternative",
          isPrimary: false,
          title: "Direct Taxi Dover Port → Canterbury Hotel",
          duration: "25 min",
          priceNote: "~£40 – £50",
          detail: "Zero transfers if arriving tired after the evening ferry.",
          url: URLS.se
        }
      ];
    }

    if (dest.includes("victoria")) {
      return [
        {
          badge: "Included in Plan",
          isPrimary: true,
          title: "Stay on Your Direct Coach (Dover → London Victoria)",
          duration: leg.duration,
          priceNote: "Included in Warsaw–London ticket",
          detail: "Re-board on the ship car deck after docking and relax straight into Victoria Coach Station.",
          url: URLS.sindbad
        },
        {
          badge: "Info",
          isPrimary: false,
          title: "Watch UK Arrival Traffic",
          duration: "2h 30m – 3h 00m",
          priceNote: "M20 / A2 corridor",
          detail: "Pre-Christmas motorway traffic can add 20–30 min; leave buffer before booking fixed Hitchin trains.",
          url: URLS.flix
        }
      ];
    }

    // 5. Mid-trip continental rail leg (Goslar->Ghent, Bremen->Utrecht, Munster->Antwerp, Aachen->Maastricht, Erfurt->Arras)
    return [
      {
        badge: "Included in Plan",
        isPrimary: true,
        title: `${leg.modeLabel} (${leg.from} → ${leg.to})`,
        duration: leg.duration,
        priceNote: "Standard / Sparpreis Rail",
        detail: "Direct or 1-change intercity rail straight into the historic center with zero airport hassle.",
        url: leg.from === "Aachen" ? URLS.beurope : URLS.db
      },
      {
        badge: "Seat Tip",
        isPrimary: false,
        title: "Add Optional DB Seat Reservation (+€5.50)",
        duration: leg.duration,
        priceNote: "~€5.50 on DB Navigator",
        detail: "Highly recommended for Dec 20–21 pre-Christmas trains across Germany & Belgium.",
        url: URLS.db
      }
    ];
  }

  TRIP_DATA.routes.forEach((route) => {
    route.gallery = routeGalleries[route.id] || ["warsaw", "po_exterior", "ferry_top_deck", "ferry_lounge", "dover_cliffs", "hitchin"];
    (route.legs || []).forEach((leg, idx) => {
      leg.photo = legPhotoKey(route.id, leg);
      if (leg.mode === "sea") {
        if ((leg.to || "").toLowerCase().includes("harwich")) {
          leg.extraPhotos = ["stena_exterior", "stena_cabin", "ferry_top_deck"];
        } else if ((leg.to || "").toLowerCase().includes("newhaven")) {
          leg.extraPhotos = ["dfds_exterior", "ferry_top_deck", "ferry_lounge"];
        } else {
          leg.extraPhotos = ["po_exterior", "ferry_top_deck", "ferry_lounge", "ferry_cafe"];
        }
      }
      leg.choices = buildLegChoices(route, leg, idx);
    });
  });
})();
