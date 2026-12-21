/* Active Plan: Vienna & Austria -> London Luton / Stansted -> Hitchin (Dec 22–24, 2026) */
const VIENNA_DATA = {
  confirmedTrain: {
    trainName: "PKP Intercity EC 103 Polonia",
    status: "BOOKED ✓",
    departDate: "Tue, Dec 22, 2026",
    departTime: "05:33 CET",
    departStation: "Warszawa Centralna (Plat. 4, Track 8)",
    arriveTime: "13:49 CET",
    arriveStation: "Wien Hbf (Vienna Central Station)",
    duration: "8h 16m · Direct (0 transfers)",
    paidEstimateEur: 75
  },
  exchangeRates: {
    EUR: { symbol: "€", rate: 1 },
    GBP: { symbol: "£", rate: 0.84 },
    PLN: { symbol: "zł", rate: 4.28 }
  },
  photos: {
    vienna_prunksaal: {
      src: "images/vienna_prunksaal.jpg",
      title: "Austrian National Library — State Hall (Prunksaal)",
      caption: "Imperial Baroque library hall with 200,000 historic volumes & frescoed dome — OPEN 09:00–18:00 Dec 22 & 23!",
      credit: "Wikimedia Commons"
    },
    karlskirche: {
      src: "images/karlskirche.jpg",
      title: "Karlskirche (St. Charles's Church), Vienna",
      caption: "Iconic green Baroque dome & interior panorama lift up into the frescoes — OPEN 09:00–18:00 Dec 22 & 23!",
      credit: "Wikimedia Commons"
    },
    melk_abbey: {
      src: "images/melk_abbey.jpg",
      title: "Melk Abbey (Stift Melk) — Wachau Danube Valley",
      caption: "Cliff-top golden Baroque monastery & world-famous historic library just ~55 min west of Wien Hbf (OPEN 10:00–16:30).",
      credit: "Wikimedia Commons"
    },
    semmering: {
      src: "images/semmering.jpg",
      title: "Semmering UNESCO Alpine Railway & Mountain Pass",
      caption: "1h 20m direct south of Vienna — evergreen Alpine forests, stone viaducts & ~50–60 cm snow up the Hirschenkogel gondola!",
      credit: "Wikimedia Commons"
    },
    salzburg: {
      src: "images/salzburg.jpg",
      title: "Hohensalzburg Fortress & Salzburg Alps",
      caption: "2h 25m direct Railjet from Wien Hbf — green valleys framed against snowy Alpine peaks, abbey & cathedral.",
      credit: "Wikimedia Commons"
    },
    bratislava: {
      src: "images/bratislava.jpg",
      title: "Bratislava Castle & Old Town (1h from Vienna)",
      caption: "Only ~60–75 min from Vienna by bus — gateway to £42 Wizz Air direct flights to London Luton & £26 Ryanair to Stansted!",
      credit: "Wikimedia Commons"
    }
  },
  stayOptions: [
    {
      id: "two-nights-bts-luton",
      recommended: true,
      badge: "RECOMMENDED • Best Value & Unrushed",
      title: "Option A: 2 Nights (Tue & Wed) → Thu Dec 24 Direct to London Luton (£42!)",
      nightsLabel: "2 Nights (Tue Dec 22 + Wed Dec 23)",
      flightSummary: "Wizz Air 09:15 → 10:45 GMT · Bratislava (BTS) → London Luton (LTN)",
      flightPriceGbp: 42,
      altFlightSummary: "Or Ryanair 11:40 → 13:00 GMT · BTS → Stansted (STN) for £26 (no early wake-up!)",
      hitchinArrival: "Thu, Dec 24 · ~12:00 PM GMT (via Luton — 25 min to Hitchin!)",
      estAddedCostEur: 265,
      breakdown: {
        hotelsEur: 185,
        flightEur: 50,
        transfersEur: 30
      },
      whyPick: [
        "Flying from Bratislava (£42 to Luton / £26 to Stansted) saves £55–£115 vs Vienna Airport — which basically pays for your 2nd hotel night!",
        "Gives you a full, relaxed Wed Dec 23 for a scenic Austrian day trip (Melk Abbey Baroque library, Semmering Alps, or Salzburg).",
        "Lands directly at London Luton at 10:45 AM Christmas Eve — 25 min bus/taxi straight into Hitchin by midday (8+ hours before UK holiday closures!).",
        "Pro move: Sleep Night 2 (Wed) in Bratislava (~€65–€85 hotel) after a 1h evening hop from Vienna so your Thu morning airport ride is just 15 minutes!"
      ],
      watchOut: [
        "Check Wizz Air / Ryanair carry-on cabin bag allowance when booking (£42 / £26 is base fare with small personal item)."
      ]
    },
    {
      id: "one-night-vie-stansted",
      recommended: false,
      badge: "FASTEST HOME • Reach Hitchin Wed Night",
      title: "Option B: 1 Night in Vienna (Tue) → Wed Dec 23 Direct to Stansted (£96)",
      nightsLabel: "1 Night (Tue Dec 22 only)",
      flightSummary: "Ryanair 16:55 → 18:15 GMT · Vienna (VIE) → London Stansted (STN)",
      flightPriceGbp: 96,
      altFlightSummary: "Or Wed 09:15 Wizz Air BTS → LTN (£42) if you only want Tue afternoon/evening in Vienna",
      hitchinArrival: "Wed, Dec 23 · ~20:00 GMT (Stansted → Cambridge → Hitchin)",
      estAddedCostEur: 255,
      breakdown: {
        hotelsEur: 110,
        flightEur: 115,
        transfersEur: 30
      },
      whyPick: [
        "Reaches Hitchin on Wed Dec 23 evening — full normal UK trains, zero Christmas Eve travel at all!",
        "Zero cross-border bus to Bratislava: quick 16-min S7 / Railjet from Wien Hbf straight to Vienna Airport (VIE).",
        "Still gives you Tue 14:00–22:00 AND Wed 09:00–14:00 in Vienna (enough for Prunksaal, Karlskirche, Stephansdom, Belvedere & markets!).",
        "Stansted → Cambridge (30m) → Hitchin (35m) skips London completely."
      ],
      watchOut: [
        "Costs nearly the same (~€255) as Option A's 2-night trip (~€265) because VIE flights are £96–£115 vs £26–£42 from BTS, and leaves no time for Melk/Semmering/Salzburg."
      ]
    }
  ],
  tuesdayTimeline: [
    {
      time: "13:49 CET",
      title: "Arrive Wien Hbf on EC 103 Polonia",
      mode: "Arrival · Wien Hbf",
      detail: "Step off your direct Warsaw train at Vienna Central Station. Buy a 24h (€8) or 48h (€14.10) Wiener Linien transit pass at the red ticket machines (covers all U-Bahn, trams & buses)."
    },
    {
      time: "14:00 – 14:35",
      title: "Drop Bags at Hotel (Near Wien Hbf / Karlsplatz)",
      mode: "U1 Red Line (2 stops, 4 min)",
      detail: "Stay near Wien Hbf (easy for EC 103 arrival, Wed Austrian day-trip trains & Bratislava bus!) or around Karlsplatz/Stephansplatz. Drop your bags and travel light."
    },
    {
      time: "14:45 – 15:45",
      title: "Karlskirche (St. Charles's Church)",
      mode: "OPEN till 18:00 · Walk / U1 to Karlsplatz",
      detail: "Vienna's grandest Baroque church with towering Roman-style columns and an interior panorama lift/terrace rising right up into the ceiling frescoes (~€9.50). Outside: Karlsplatz artisan Christmas market!"
    },
    {
      time: "16:00 – 17:20",
      title: "Austrian National Library — State Hall (Prunksaal) ★",
      mode: "OPEN till 18:00 · 12-min walk from Karlskirche",
      detail: "DON'T MISS THIS! Arrive by 16:00 (last entry ~17:30) to soak in the 80-meter gilded Baroque hall lined with 200,000 antique volumes, Venetian globes & frescoed dome (~€11)."
    },
    {
      time: "17:35 – 18:45",
      title: "Augustinerkirche, Peterskirche & Stephansdom",
      mode: "Historic Old Town Walk (10 min)",
      detail: "Stroll past the Hofburg into hidden golden Baroque Peterskirche (free, often has evening organ music!) and towering Gothic St. Stephen's Cathedral lit up at dusk."
    },
    {
      time: "19:00 – 21:30",
      title: "Rathausplatz & Spittelberg Christmas Markets + Café Dinner",
      mode: "Finale Eve (Markets close Dec 23!)",
      detail: "Walk through glowing City Hall Square (Rathausplatz) and the atmospheric narrow cobblestone alleys of Spittelberg Christmas Market for warm punsch, Wiener Schnitzel or strudel."
    }
  ],
  wednesdayDayTrips: [
    {
      id: "melk-abbey",
      number: 1,
      name: "Melk Abbey & Wachau Danube Valley",
      badge: "TOP PICK FOR LIBRARIES & CHURCHES • ~55m Train",
      color: "#B45309",
      colorSoft: "rgba(180, 83, 9, 0.12)",
      coords: [48.2281, 15.3342],
      routeCoords: [
        [48.1851, 16.3765],
        [48.198, 16.12],
        [48.208, 15.623],
        [48.2281, 15.3342]
      ],
      trainOperator: "ÖBB Railjet / REX 51 (from Wien Hbf or Wien Westbahnhof)",
      trainTimeOneWay: "48 – 60 min (hourly; direct or easy St. Pölten change)",
      returnCostEur: 34,
      openHours: "OPEN Wed Dec 23 · 10:00 – 16:30 (last entry 15:30)",
      weatherNote: "5–7°C, occasional sunny breaks, snow-free crisp valley walk.",
      photo: "melk_abbey",
      summary:
        "If you love historic libraries and churches, Melk Abbey is pure magic. Perched on a rocky cliff above the Danube River just ~55 minutes west of Vienna, this massive golden Benedictine abbey houses one of Europe's most celebrated Baroque libraries (100,000 volumes, spiral staircase, frescoed ceiling) and a dazzling gold-and-marble abbey church.",
      schedule: [
        { time: "09:20 CET", text: "Depart Wien Hbf on ÖBB Railjet/REX west toward St. Pölten → Melk (~55 min, ~€15–€22 each way)." },
        { time: "10:25 CET", text: "Walk 10 min through medieval Melk old town up to Stift Melk (Melk Abbey)." },
        { time: "10:45 – 13:30", text: "Tour the Imperial Rooms, Marble Hall, panoramic Danube balcony, Baroque Library & Golden Abbey Church." },
        { time: "13:45 – 15:00", text: "Warm lunch in Melk Old Town + riverside Wachau viewpoint stroll." },
        { time: "15:30 → 16:30", text: "Train back to Wien Hbf (plenty of time for an evening hop to Bratislava or a 2nd Vienna evening!)." }
      ],
      bookingLinks: [
        { label: "ÖBB Tickets (Wien Hbf ↔ Melk)", url: "https://shop.oebbtickets.at/en/ticket" },
        { label: "Melk Abbey Official Visitor Info", url: "https://www.stiftmelk.at/en/" }
      ]
    },
    {
      id: "semmering-alps",
      number: 2,
      name: "Semmering UNESCO Alpine Railway & Gondola",
      badge: "BEST GREEN ALPS + SNOW VIEWS • 1h 20m Direct",
      color: "#0F766E",
      colorSoft: "rgba(15, 118, 110, 0.12)",
      coords: [47.6383, 15.8264],
      routeCoords: [
        [48.1851, 16.3765],
        [47.813, 16.233],
        [47.694, 15.94],
        [47.6383, 15.8264]
      ],
      trainOperator: "ÖBB Railjet / REX direct from Wien Hbf",
      trainTimeOneWay: "1h 20m – 1h 35m direct (every 1–2h)",
      returnCostEur: 44,
      openHours: "Outdoor alpine pass & Hirschenkogel gondola open Wed Dec 23!",
      weatherNote: "-1°C to 2°C, PARTLY SUNNY Wed Dec 23! Evergreen forests + ~50–60 cm snow up top!",
      photo: "semmering",
      summary:
        "Want evergreen Austrian mountain valleys PLUS real Alpine snow without a long ride or heavy trekking? Ride the world's first mountain railway (UNESCO Semmeringbahn) across dramatic multi-tier stone viaducts (sit on the LEFT heading south!), then ride the Hirschenkogel gondola straight up into snowy panoramas.",
      schedule: [
        { time: "08:58 or 09:58 CET", text: "Board ÖBB Railjet/REX direct from Wien Hbf to Semmering (~1h 25m, sit on the LEFT side for dramatic viaduct & mountain views!)." },
        { time: "10:30 – 13:30", text: "Walk to the famous '20-Schilling-Blick' viewpoint (gentle trail) or ride the Zauberberg Hirschenkogel gondola straight up into real snow & panoramic watchtower!" },
        { time: "13:45 – 15:00", text: "Hot Alpine lunch (Kaiserschmarrn or goulash soup) at a mountain lodge." },
        { time: "15:30 → 17:00", text: "Scenic direct train back to Wien Hbf." }
      ],
      bookingLinks: [
        { label: "ÖBB Tickets (Wien Hbf ↔ Semmering)", url: "https://shop.oebbtickets.at/en/ticket" },
        { label: "Semmering Hirschenkogel Gondola Info", url: "https://semmering.com/en/" }
      ]
    },
    {
      id: "salzburg-daytrip",
      number: 3,
      name: "Salzburg — Alpine Fortress, Abbey & Cathedral",
      badge: "CLASSIC SNOWY ALPS POSTCARD • 2h 25m Direct",
      color: "#1D4ED8",
      colorSoft: "rgba(29, 78, 216, 0.12)",
      coords: [47.8095, 13.055],
      routeCoords: [
        [48.1851, 16.3765],
        [48.208, 15.623],
        [48.29, 14.29],
        [47.8095, 13.055]
      ],
      trainOperator: "ÖBB Railjet xpress (Wien Hbf) or Westbahn (Wien Westbahnhof)",
      trainTimeOneWay: "2h 25m – 2h 45m direct (every 30 min!)",
      returnCostEur: 90,
      openHours: "Salzburg Cathedral, St. Peter's Abbey, Fortress & Christkindlmarkt ALL OPEN Wed Dec 23!",
      weatherNote: "3°C, green valley meadows below snowy Untersberg Alpine peaks.",
      photo: "salzburg",
      summary:
        "A longer train day (~5h round-trip), but pure Austrian postcard perfection: take the 2h 25m high-speed Railjet west to Mozart's Alpine city, ride the funicular up to Hohensalzburg Fortress (zero climbing!), explore St. Peter's Abbey & Salzburg Cathedral, and enjoy the famous Christkindlmarkt. BONUS: You can even fly straight out of Salzburg (`SZG → STN` Wed 21:35 for £72) instead of returning to Vienna!",
      schedule: [
        { time: "07:28 or 08:28 CET", text: "Fast ÖBB Railjet xpress direct Wien Hbf → Salzburg Hbf (2h 25m; check Westbahn too for cheaper last-minute fares!)." },
        { time: "10:30 – 13:00", text: "Funicular up to Hohensalzburg Fortress for sweeping snowy Alpine views, then Salzburg Cathedral & historic St. Peter's Abbey + catacombs." },
        { time: "13:00 – 16:30", text: "Getreidegasse old town, riverside walk & Salzburger Christkindlmarkt at Domplatz/Residenzplatz." },
        { time: "17:00 → 19:30", text: "Direct Railjet back to Vienna (OR fly Ryanair SZG → STN Wed 21:35 for £72 if you pack light!)." }
      ],
      bookingLinks: [
        { label: "ÖBB Railjet (Wien Hbf ↔ Salzburg)", url: "https://shop.oebbtickets.at/en/ticket" },
        { label: "Westbahn Trains (Wien ↔ Salzburg)", url: "https://westbahn.at/en/" }
      ]
    },
    {
      id: "vienna-plus-bratislava",
      number: 4,
      name: "Vienna Slow Day 2 + Evening Hop to Bratislava (Stress-Free Airport Night!)",
      badge: "MOST RELAXED • Easiest Thu 09:15 Luton Flight!",
      color: "#7C3AED",
      colorSoft: "rgba(124, 58, 237, 0.12)",
      coords: [48.1486, 17.1077],
      routeCoords: [
        [48.1851, 16.3765],
        [48.1486, 17.1077],
        [48.1702, 17.2127]
      ],
      trainOperator: "ÖBB REX 8 (Wien Hbf → Bratislava hl.st., 1h 06m) or Slovak Lines / FlixBus (~1h)",
      trainTimeOneWay: "1h 00m – 1h 10m direct (hourly, ~€10–€14)",
      returnCostEur: 14,
      openHours: "Belvedere, Kunsthistorisches Museum & Bratislava Old Town Market ALL OPEN Wed Dec 23!",
      weatherNote: "7°C mild, decreasing clouds — ideal leisurely city walking.",
      photo: "bratislava",
      summary:
        "Want zero rushing and the easiest Christmas Eve morning? Spend Wed Dec 23 morning & afternoon diving deeper into Vienna (Belvedere Palace, Imperial Crypt, Jesuitenkirche, historic coffeehouses), then take an effortless 1-hour train/bus to Bratislava around 17:00. Enjoy a cheaper hotel + cute medieval Old Town Christmas market, and wake up just 15 minutes from Bratislava Airport (`BTS`) for your £42 Wizz Air flight direct to London Luton!",
      schedule: [
        { time: "09:30 – 15:30", text: "Unhurried Vienna Day 2: Belvedere Palace (Klimt's 'The Kiss'), Jesuitenkirche (stunning Baroque ceiling), or Kunsthistorisches Museum + Café Central / Demel." },
        { time: "16:30 → 17:40", text: "Direct ÖBB train or FlixBus/Slovak Lines from Wien Hbf straight into Bratislava (~€10–€14)." },
        { time: "18:00 – 21:00", text: "Check into affordable Bratislava hotel (€60–€85), stroll illuminated Bratislava Castle hill & Old Town Christmas market!" },
        { time: "Thu 07:15 AM", text: "Easy 15-min city Bus 61 (~€1.10) or €10 Bolt/Uber straight to BTS terminal for your 09:15 Wizz Air flight direct to London Luton!" }
      ],
      bookingLinks: [
        { label: "Slovak Lines (Vienna ↔ Bratislava / BTS)", url: "https://www.slovaklines.sk/en/" },
        { label: "FlixBus (Vienna ↔ Bratislava / BTS)", url: "https://www.flixbus.co.uk/" },
        { label: "ÖBB Trains (Wien Hbf → Bratislava)", url: "https://shop.oebbtickets.at/en/ticket" }
      ]
    }
  ],
  airportTransfers: {
    bratislava: {
      title: "How Convenient Is Vienna → Bratislava Airport (BTS)?",
      verdict: "VERY CONVENIENT — Direct 1h 10m–1h 25m bus, €6–€15, zero transfers!",
      details: [
        "Direct coaches run by Slovak Lines and FlixBus depart from Wien Hbf (Südtiroler Platz) and Wien Erdberg (VIB) and drop you right outside Bratislava Airport (BTS) terminal.",
        "IMPORTANT CHRISTMAS EVE (DEC 24) RULE: Morning buses run on a reduced holiday timetable. For the 09:15 Wizz Air flight to Luton (£42), sleeping Wed night in Bratislava (Option 4 above) is stress-free because BTS is only 15 min away by Bus 61 or €10 Bolt!",
        "If you prefer sleeping BOTH nights in Vienna, either book an early ~06:00 direct bus to BTS for the 09:15 Luton flight, OR take a relaxed ~08:30 bus for Ryanair's 11:40 → 13:00 GMT flight to Stansted (£26)!"
      ]
    },
    ukFinalLeg: [
      {
        airport: "London Luton (LTN) → Hitchin",
        bestFor: "Thu Dec 24 Wizz Air 09:15 → 10:45 GMT (£42)",
        options: [
          "Arriva Bus 100 / 101: Direct from Luton Airport bays to Hitchin (~45–50 min, ~£3–£4). Runs Christmas Eve daytime until ~19:00!",
          "Pre-booked Local Taxi / Uber: Only 15–20 minutes (9.5 miles via A505, ~£32–£45 pre-booked — book ahead for Dec 24!)."
        ]
      },
      {
        airport: "London Stansted (STN) → Hitchin",
        bestFor: "Wed Dec 23 Ryanair VIE→STN 16:55 (£96) or Thu Dec 24 BTS→STN 11:40 (£26)",
        options: [
          "Rail (Skips London!): Greater Anglia / CrossCountry train Stansted Airport → Cambridge (30 min), then direct Great Northern Cambridge → Hitchin (35 min). Arrives Hitchin ~20:00 Wed or ~15:00 Thu!",
          "Direct Taxi / Uber: ~45 minutes straight across Hertfordshire to Hitchin."
        ]
      }
    ]
  },
  mapLandmarks: [
    { name: "Wien Hbf (Arrival Hub)", coords: [48.1851, 16.3765], role: "EC 103 Arrives 13:49 Tue" },
    { name: "Karlskirche", coords: [48.1983, 16.3719], role: "Tue 14:45 (Open till 18:00)" },
    { name: "Austrian National Library (Prunksaal)", coords: [48.2063, 16.3665], role: "Tue 16:00 (Open till 18:00)" },
    { name: "Stephansdom & Peterskirche", coords: [48.2085, 16.3731], role: "Tue 17:45 Old Town Walk" },
    { name: "Rathausplatz Market", coords: [48.2108, 16.3575], role: "Tue 19:00 Christmas Market" },
    { name: "Vienna Airport (VIE)", coords: [48.1103, 16.5697], role: "Wed 16:55 Ryanair → STN (£96)" },
    { name: "Bratislava Airport (BTS)", coords: [48.1702, 17.2127], role: "Thu 09:15 Wizz → LTN (£42) / 11:40 → STN (£26)" }
  ],
  officialLinks: [
    { label: "Wizz Air (BTS → London Luton £42)", note: "Direct Thu Dec 24 09:15 → 10:45 GMT", url: "https://wizzair.com/en-gb" },
    { label: "Ryanair (VIE/BTS → London Stansted £26–£96)", note: "Wed 16:55 VIE (£96) or Thu 11:40 BTS (£26)", url: "https://www.ryanair.com/gb/en" },
    { label: "Slovak Lines (Vienna ↔ Bratislava Airport BTS)", note: "Direct 1h 10m airport coaches (€6–€15)", url: "https://www.slovaklines.sk/en/" },
    { label: "FlixBus (Vienna ↔ Bratislava Airport BTS)", note: "Direct coaches from Wien Hbf & Erdberg", url: "https://www.flixbus.co.uk/" },
    { label: "ÖBB Tickets (Melk / Semmering / Salzburg / BTS)", note: "Official Austrian Railways", url: "https://shop.oebbtickets.at/en/ticket" },
    { label: "Austrian National Library (Prunksaal)", note: "Open 09:00–18:00 Dec 22 & 23", url: "https://www.onb.ac.at/en/" },
    { label: "Melk Abbey (Stift Melk)", note: "Open 10:00–16:30 Dec 22 & 23", url: "https://www.stiftmelk.at/en/" },
    { label: "Great Northern (Cambridge → Hitchin)", note: "35-min direct train from Stansted/Cambridge", url: "https://www.greatnorthernrail.com" }
  ]
};
