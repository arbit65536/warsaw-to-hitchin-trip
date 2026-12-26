/* Weekday 1-Day Coastal & Chalk Cliffs Planner (Dec 28–31, 2026)
 * Car-free options from London & Hitchin: Guided Tours (Viator / GetYourGuide / Rabbie's / Evan Evans) + DIY Public Transport
 * Strictly timed for Southern England winter sunset (~15:56–16:00 GMT, dusk on cliffs by ~15:15 GMT)
 */

const CLIFFS_DATA = {
  hubs: {
    london: {
      name: "Central London (St Pancras / Victoria / Bridge)",
      coords: [51.515, -0.128],
      note: "All guided tours depart from Victoria, London Bridge, or South Kensington (~07:30–08:45). HS1 trains leave St Pancras International."
    },
    hitchin: {
      name: "Hitchin Station (Your Base)",
      coords: [51.9532, -0.2633],
      note: "32 min direct Great Northern / Thameslink into London King's Cross / St Pancras International, or direct Thameslink south toward Brighton."
    }
  },

  exchangeRates: {
    GBP: { symbol: "£", rate: 1 },
    EUR: { symbol: "€", rate: 1.20 },
    PLN: { symbol: "zł", rate: 5.15 }
  },

  daylightRules: {
    sunrise: "08:04 GMT",
    sunset: "15:57–16:00 GMT",
    cliffCutoff: "15:00 GMT",
    summary:
      "In late December, sunset along the Sussex, Kent, and Dorset coast is ~15:57 GMT, and exposed chalk cliffs feel dim/gloomy by ~15:15 GMT (especially if cloudy). Every itinerary below gets you to the cliffs by 10:15–11:30 GMT and wraps up outdoor coastal trails by 14:45–15:00 GMT."
  },

  weekdayCalendar: [
    {
      dateKey: "dec28",
      label: "Mon Dec 28",
      tag: "Bank Holiday",
      level: "warn",
      sunset: "Sunset 15:57",
      railStatus: "Charing Cross/Cannon St closed (St Pancras HS1 OPEN!). Redhill closed. SWR Clapham–Surbiton buses. Coaster 12 runs Sunday times.",
      advice: "Best for: Guided Coach Tour, White Cliffs of Dover (HS1), or Botany Bay (HS1). Avoid DIY Dorset trains today!"
    },
    {
      dateKey: "dec29",
      label: "Tue Dec 29",
      tag: "Prime Day ✓",
      level: "good",
      sunset: "Sunset 15:58",
      railStatus: "St Pancras HS1 runs smoothly daytime. Southern Victoria→Brighton/Eastbourne open (+15m Redhill diversion). Coaster 12 runs Saturday frequency (10–15 min).",
      advice: "All 6 options work cleanly — best day for Seven Sisters DIY/Tour, Beachy Head, Dover, or Durdle Door Tour!"
    },
    {
      dateKey: "dec30",
      label: "Wed Dec 30",
      tag: "Prime Day ✓",
      level: "good",
      sunset: "Sunset 15:59",
      railStatus: "Same smooth daytime schedule as Tue Dec 29. Note: Lewes–Eastbourne buses only start after 21:00 (doesn't affect 15:00–17:00 daytime return!).",
      advice: "All 6 options open — pick your clearest weather forecast day between Tue Dec 29 & Wed Dec 30!"
    },
    {
      dateKey: "dec31",
      label: "Thu Dec 31",
      tag: "NYE (Early Return)",
      level: "warn",
      sunset: "Sunset 16:00",
      railStatus: "Saturday-level daytime trains & Coaster 12 buses run fine, but trains wind down early & Waterloo has NYE fireworks crowd queues.",
      advice: "Great for fast Dover or Botany Bay HS1 return by 17:00, or Seven Sisters return before 18:00."
    }
  ],

  photos: {
    seven_sisters: {
      src: "images/seven_sisters.jpg",
      title: "Seven Sisters Chalk Cliffs from Coastguard Cottages",
      desc: "The classic undulating wall of bright white chalk cliffs meeting the English Channel in East Sussex.",
      credit: "Wikimedia Commons / Geograph UK"
    },
    cuckmere_haven: {
      src: "images/cuckmere_haven.jpg",
      title: "Cuckmere Haven & Seaford Head Postcard View",
      desc: "Meandering Cuckmere River mouth looking east toward all seven white chalk peaks — reachable via an easy walk from Seaford Station.",
      credit: "Wikimedia Commons"
    },
    birling_gap: {
      src: "images/birling_gap.jpg",
      title: "Birling Gap & Seven Sisters National Trust Stop",
      desc: "Dramatic sea-level beach stairs, clifftop viewpoints, and a warm National Trust café right on the cliff edge.",
      credit: "Wikimedia Commons"
    },
    beachy_head: {
      src: "images/beachy_head.jpg",
      title: "Beachy Head & Red-Striped Lighthouse (530 ft Drop)",
      desc: "Britain's highest chalk sea cliff soaring 162 m above the iconic red-and-white Beachy Head Lighthouse.",
      credit: "Wikimedia Commons"
    },
    dover_cliffs: {
      src: "images/dover_cliffs.jpg",
      title: "White Cliffs of Dover & English Channel",
      desc: "Iconic 350-ft sheer white chalk wall — just 1h 06m by direct High Speed train from London St Pancras.",
      credit: "Wikimedia Commons"
    },
    canterbury: {
      src: "images/canterbury.jpg",
      title: "Canterbury Cathedral (Often Paired with Dover Tours)",
      desc: "Medieval lanes and UNESCO cathedral — the classic warm afternoon indoor stop on Dover guided tours.",
      credit: "Wikimedia Commons"
    },
    botany_bay: {
      src: "images/botany_bay.jpg",
      title: "Botany Bay Chalk Sea Stacks, Broadstairs (Kent)",
      desc: "Sculptural freestanding white chalk stacks and arches on a flat sandy bay — zero steep climbing required.",
      credit: "Wikimedia Commons"
    },
    durdle_door: {
      src: "images/durdle_door.jpg",
      title: "Durdle Door Natural Limestone Arch, Jurassic Coast",
      desc: "England's most famous coastal rock arch on the UNESCO Jurassic Coast — best reached in winter by guided London tour.",
      credit: "Wikimedia Commons"
    },
    lulworth_cove: {
      src: "images/lulworth_cove.jpg",
      title: "Lulworth Cove Horseshoe Bay (Dorset)",
      desc: "A sheltered turquoise cove carved through chalk and limestone ridges, paired with Durdle Door on day tours.",
      credit: "Wikimedia Commons"
    },
    old_harry_rocks: {
      src: "images/old_harry_rocks.jpg",
      title: "Old Harry Rocks Chalk Stacks (Purbeck, Dorset)",
      desc: "Gleaming white chalk sea stacks jutting into the sea at the eastern end of the Jurassic Coast — reached via an easy flat clifftop track.",
      credit: "Wikimedia Commons"
    }
  },

  options: [
    {
      id: "seven-sisters",
      number: 1,
      name: "Seven Sisters, Cuckmere Haven & Birling Gap",
      region: "East Sussex • South Downs National Park",
      badge: "Best Overall Classic",
      recommendedMode: "both",
      modeLabel: "Guided Tour OR DIY Train + Bus",
      difficulty: "easy-mod",
      difficultyLabel: "Easy–Moderate (Flat Viewpoint Option)",
      color: "#0f766e",
      colorSoft: "rgba(15, 118, 110, 0.13)",
      coords: [50.7458, 0.1972],
      routeCoords: [
        [51.9532, -0.2633],
        [51.515, -0.128],
        [50.829, -0.141],
        [50.771, 0.101],
        [50.758, 0.151],
        [50.7458, 0.1972]
      ],
      oneWayMinutes: 115,
      oneWayLabel: "1h 55m from London (2h 35m Hitchin)",
      diyReturnGbp: 34,
      tourGbp: 89,
      railcardEligible: true,
      bestDates: ["dec28", "dec29", "dec30", "dec31"],
      daylightWindow: "10:45 – 14:45 GMT (4 hrs peak light)",
      cliffCutoff: "Off cliffs by 15:00 GMT",
      statusLevel: "best",
      statusText: "Both Guided Tours & DIY Coaster 12 bus run Dec 28–31! Mon Dec 28 uses Sunday Coaster 12 frequency (every ~20–30m); Tue–Thu runs every 10–15m.",
      summary:
        "The single most iconic white chalk cliff sequence in England — seven gleaming roller-coaster chalk peaks plunging into the turquoise Channel. You can either join a stress-free London minibus/train tour that hits Seaford Head, Birling Gap & Beachy Head before sunset, OR do it DIY via Seaford + Brighton & Hove Coaster 12 bus.",
      walkingTip:
        "Don't want a heavy hilly trek? Skip the 13 km full ridge walk! Take the gentle 40-min trail from Seaford Station to Seaford Head for the world-famous postcard view of all 7 cliffs, then ride Coaster 12 to Birling Gap for level clifftop views & hot lunch at the National Trust café.",
      guidedTour: {
        verdict: "Best for Zero Logistics & Hitting 4 Viewpoints Before Dark",
        operators: "Viator / GetYourGuide (Brighton & Beyond / Small-Group Minibus + Train) or Rabbie's 16-Seater Coach",
        departure: "08:15–08:45 GMT from London Bridge (train+minibus) or Victoria / South Kensington (coach)",
        returnTime: "~17:30–18:30 GMT back in Central London",
        priceGbp: 89,
        priceRange: "£75 – £115 pp (free 24h cancellation)",
        highlights: [
          "Driver-guide times every stop around the 15:57 GMT winter sunset so you never miss a bus in the dark.",
          "Usually combines Devil's Dyke valley, Alfriston or Middle Farm warm lunch stop, Seaford Head viewpoint, Birling Gap & Beachy Head.",
          "Warm minibus between viewpoints — huge bonus if the Sussex coast is windy or drizzly!"
        ]
      },
      diyPlan: {
        verdict: "Best Budget Choice (Save £50+ & Move at Your Own Pace)",
        route: "Hitchin (07:15) → London Bridge/Victoria (08:16 Southern) → Lewes → Seaford (~09:55), then walk Seaford Head + Coaster 12/12A/12X bus to Exceat / Birling Gap",
        priceGbp: 34,
        priceNote: "~£28–£34 return London→Seaford + £2–£3 single Coaster 12 bus (1/3 off rail with Railcard)",
        transitWarning: "Redhill rail works (Dec 20–Jan 3) add ~10–15 min to Southern trains from Victoria; check live departure times before leaving. Coaster 12 runs Sunday timetable on Mon Dec 28, Saturday timetable Dec 29–31.",
        timeline: [
          { time: "07:15 / 08:16", step: "Depart Hitchin (07:15) or London Victoria (08:16) via Lewes to Seaford (arr ~09:55–10:15)." },
          { time: "10:20 – 12:00", step: "Easy scenic walk up to Seaford Head & Coastguard Cottages for the #1 classic Seven Sisters postcard panorama." },
          { time: "12:15 – 14:45", step: "Catch Coaster 12/12A bus from Seaford/Exceat to East Dean → short walk (or 13X seasonal check) to Birling Gap National Trust Café & clifftop promenade." },
          { time: "15:00 – 17:30", step: "Board Coaster 12 before dusk (~15:05) to Eastbourne or Brighton → catch direct train back to London/Hitchin before dark!" }
        ]
      },
      photos: ["seven_sisters", "cuckmere_haven", "birling_gap"],
      bookingLinks: [
        { label: "GetYourGuide: Seven Sisters Tours", url: "https://www.getyourguide.com/s/?q=Seven+Sisters+from+London" },
        { label: "Viator: Seven Sisters Day Trips", url: "https://www.viator.com/searchResults/all?text=Seven+Sisters+from+London" },
        { label: "Rabbie's London Day Tours", url: "https://www.rabbies.com/en-gb/tours/england/from-london/day-tours" },
        { label: "National Trust: Birling Gap", url: "https://www.nationaltrust.org.uk/visit/sussex/birling-gap-and-the-seven-sisters" },
        { label: "Coaster 12 Bus Timetables", url: "https://www.buses.co.uk/" },
        { label: "Southern Rail Tickets", url: "https://www.southernrailway.com/" }
      ]
    },
    {
      id: "white-cliffs-dover",
      number: 2,
      name: "White Cliffs of Dover & South Foreland Lighthouse",
      region: "Kent • Strait of Dover (English Channel)",
      badge: "Fastest & Most Reliable Rail",
      recommendedMode: "both",
      modeLabel: "1h 06m HS1 Train OR Guided Tour",
      difficulty: "easy",
      difficultyLabel: "Easy (Paved Path to Viewpoint)",
      color: "#1d4ed8",
      colorSoft: "rgba(29, 78, 216, 0.13)",
      coords: [51.1364, 1.3635],
      routeCoords: [
        [51.9532, -0.2633],
        [51.5319, -0.1263],
        [51.146, 0.875],
        [51.1255, 1.3052],
        [51.1364, 1.3635]
      ],
      oneWayMinutes: 66,
      oneWayLabel: "1h 06m HS1 from St Pancras (1h 50m Hitchin)",
      diyReturnGbp: 38,
      tourGbp: 95,
      railcardEligible: true,
      bestDates: ["dec28", "dec29", "dec30", "dec31"],
      daylightWindow: "10:15 – 14:45 GMT (4.5 hrs peak light)",
      cliffCutoff: "Off cliffs by 14:55 GMT",
      statusLevel: "best",
      statusText: "ZERO Redhill disruption! St Pancras HS1 to Dover Priory runs cleanly daytime on Mon Dec 28, Tue Dec 29, Wed Dec 30 & Thu Dec 31 (only late-night >23:55 has buses).",
      summary:
        "The single easiest, fastest, and most dependable car-free chalk cliff trip from Hitchin or London during late-December engineering works. Direct 140 mph Javelin High Speed trains blast from London St Pancras (right where your Hitchin train arrives!) to Dover Priory in just 66 minutes.",
      walkingTip:
        "Save your legs & daylight: take a 7-minute taxi (~£8) from Dover Priory directly up to the National Trust White Cliffs Visitor Centre (skipping the steep town hill). From there, a gently graded, super-accessible clifftop trail leads 2 miles along 350-ft sheer white cliffs to South Foreland Lighthouse — on crisp winter mornings you can see France across the Channel!",
      guidedTour: {
        verdict: "Great If You Also Want Canterbury Cathedral & Leeds/Dover Castle",
        operators: "Evan Evans Tours / Anderson Tours (Direct or via Viator & GetYourGuide)",
        departure: "08:00–08:30 GMT from London Victoria Coach Station",
        returnTime: "~18:00–18:30 GMT back in Central London",
        priceGbp: 95,
        priceRange: "£80 – £125 pp (check whether Castle/Cathedral entry is bundled)",
        highlights: [
          "Pairs the White Cliffs photo stop with medieval Canterbury Cathedral and Leeds Castle or Dover Castle.",
          "Ideal wet-weather backup: if high Channel winds hit the cliffs, the tour shifts seamlessly into warm historic interiors."
        ]
      },
      diyPlan: {
        verdict: "Our #1 DIY Pick — Faster Than Any Tour & 4.5 Hours of Peak Daylight!",
        route: "Hitchin (07:45) → St Pancras Intl → 08:37 Southeastern HS1 → Dover Priory (09:43) → 7-min taxi to National Trust Cliffs Visitor Centre",
        priceGbp: 38,
        priceNote: "~£34–£42 Off-Peak/Super Off-Peak return from St Pancras (~£25 with Railcard) + £8 taxi each way",
        transitWarning: "On Mon Dec 28, Charing Cross & Cannon St are closed, so MUST use St Pancras International HS1 (which is open & fastest anyway!).",
        timeline: [
          { time: "08:37 – 09:43", step: "Direct Southeastern High Speed (HS1) train from St Pancras Intl to Dover Priory (1h 06m)." },
          { time: "09:50 – 10:15", step: "Quick £8 taxi up to the National Trust White Cliffs Visitor Centre (grab hot coffee & cliff map)." },
          { time: "10:15 – 13:30", step: "Walk the dramatic clifftop trail past Langdon Cliffs & Fan Bay Deep Shelter viewpoints toward South Foreland Lighthouse (turn back whenever you like!)." },
          { time: "13:45 – 15:15", step: "Optional quick stop by Dover Castle exterior/harbour or lunch in town, then 15:14 HS1 train arriving St Pancras 16:20 GMT!" }
        ]
      },
      photos: ["dover_cliffs", "canterbury"],
      bookingLinks: [
        { label: "Southeastern HS1 Tickets", url: "https://www.southeasternrailway.co.uk/" },
        { label: "National Trust: White Cliffs", url: "https://www.nationaltrust.org.uk/visit/kent/the-white-cliffs-of-dover" },
        { label: "GetYourGuide: Dover & Canterbury", url: "https://www.getyourguide.com/s/?q=White+Cliffs+of+Dover+from+London" },
        { label: "Viator: Dover Cliffs Tours", url: "https://www.viator.com/searchResults/all?text=White+Cliffs+of+Dover+from+London" },
        { label: "Evan Evans Tours (Official)", url: "https://evanevanstours.com/" },
        { label: "Anderson Tours London", url: "https://www.andersontours.co.uk/" }
      ]
    },
    {
      id: "beachy-head",
      number: 3,
      name: "Beachy Head, Belle Tout Lighthouse & Eastbourne",
      region: "East Sussex • Highest Chalk Cliff in Britain (162 m)",
      badge: "Highest 530-ft Drop",
      recommendedMode: "both",
      modeLabel: "Guided Tour OR Train + Taxi/Bus",
      difficulty: "easy-mod",
      difficultyLabel: "Easy via Bus/Taxi Up (Moderate on Foot)",
      color: "#c2410c",
      colorSoft: "rgba(194, 65, 12, 0.13)",
      coords: [50.7393, 0.2498],
      routeCoords: [
        [51.9532, -0.2633],
        [51.515, -0.128],
        [50.874, 0.011],
        [50.768, 0.289],
        [50.7393, 0.2498]
      ],
      oneWayMinutes: 110,
      oneWayLabel: "1h 50m from Victoria (2h 30m Hitchin)",
      diyReturnGbp: 36,
      tourGbp: 89,
      railcardEligible: true,
      bestDates: ["dec29", "dec30", "dec31"],
      daylightWindow: "10:45 – 14:45 GMT (4 hrs peak light)",
      cliffCutoff: "Off ridge by 15:00 GMT",
      statusLevel: "adapted",
      statusText: "Best on Tue Dec 29 & Wed Dec 30! Daytime Victoria→Eastbourne trains run (+15m Redhill margin); Lewes–Eastbourne buses only begin AFTER 21:00.",
      summary:
        "Soaring 530 feet straight out of the sea, Beachy Head is Britain's highest chalk sea cliff — staring straight down at the miniature red-and-white striped Beachy Head Lighthouse far below, then strolling a breezy flat ridge past cliff-edge Belle Tout Lighthouse right into Birling Gap.",
      walkingTip:
        "Do NOT waste 1 hour climbing uphill from Eastbourne seafront in short winter daylight! Take a 10-minute taxi (~£12) from Eastbourne Station straight to Beachy Head Pub, then enjoy a gentle, mostly downhill 2.5-mile walk past Belle Tout Lighthouse to Birling Gap Café!",
      guidedTour: {
        verdict: "Included on Most Seven Sisters & South Downs London Tours",
        operators: "Viator / GetYourGuide (South Downs & Seven Sisters Small-Group Tours) & Rabbie's",
        departure: "08:15–08:45 GMT from Central London",
        returnTime: "~17:30–18:30 GMT back in London",
        priceGbp: 89,
        priceRange: "£75 – £115 pp",
        highlights: [
          "Drops you right at the top of the 530-ft cliff overlook and Birling Gap without waiting for winter hilltop buses.",
          "Combines Beachy Head, Belle Tout Lighthouse views, and Seven Sisters in a single daylight loop."
        ]
      },
      diyPlan: {
        verdict: "Super Dramatic One-Way Ridge Stroll (Zero Uphill Slog!)",
        route: "London Victoria (08:24 Southern) → Eastbourne (10:05) → 10-min taxi to Beachy Head → walk ridge to Belle Tout & Birling Gap → Coaster 12 back to Eastbourne",
        priceGbp: 36,
        priceNote: "~£30–£36 Off-Peak return London→Eastbourne + £12 taxi up + £3 Coaster 12 return",
        transitWarning: "Check Southern live planner for Redhill diversion times (+10–15m). Return well before 21:00 when Lewes–Eastbourne night buses begin.",
        timeline: [
          { time: "08:24 – 10:15", step: "Southern train from London Victoria to Eastbourne (check live Dec 29/30 timetable)." },
          { time: "10:25 – 10:40", step: "10-min station taxi straight up to Beachy Head Pub & Lighthouse overlook." },
          { time: "10:40 – 13:45", step: "Jaw-dropping clifftop walk past Beachy Head Lighthouse (below) & Belle Tout Lighthouse down to Birling Gap." },
          { time: "13:45 – 15:10", step: "Warm soup/tea at Birling Gap National Trust Café, then walk to East Dean for Coaster 12 back to Eastbourne Station → 15:47 train to London!" }
        ]
      },
      photos: ["beachy_head", "birling_gap", "seven_sisters"],
      bookingLinks: [
        { label: "GetYourGuide: Beachy Head & Seven Sisters", url: "https://www.getyourguide.com/s/?q=Beachy+Head+Seven+Sisters+London" },
        { label: "Viator: Seven Sisters & Beachy Head", url: "https://www.viator.com/searchResults/all?text=Beachy+Head+from+London" },
        { label: "Southern Rail Tickets", url: "https://www.southernrailway.com/" },
        { label: "Coaster 12 Bus Info", url: "https://www.buses.co.uk/" }
      ]
    },
    {
      id: "botany-bay-kent",
      number: 4,
      name: "Botany Bay & Broadstairs Chalk Sea Stacks",
      region: "Kent • Isle of Thanet (Viking Coastal Trail)",
      badge: "Zero Heavy Climbing!",
      recommendedMode: "diy",
      modeLabel: "Best DIY (1h 20m HS1 + Flat Walk)",
      difficulty: "easy",
      difficultyLabel: "Very Easy (Flat Sand & Promenade)",
      color: "#7c3aed",
      colorSoft: "rgba(124, 58, 237, 0.13)",
      coords: [51.3894, 1.4358],
      routeCoords: [
        [51.9532, -0.2633],
        [51.5319, -0.1263],
        [51.381, 0.506],
        [51.358, 1.439],
        [51.3894, 1.4358]
      ],
      oneWayMinutes: 82,
      oneWayLabel: "1h 22m HS1 from St Pancras (2h 05m Hitchin)",
      diyReturnGbp: 39,
      tourGbp: 120,
      railcardEligible: true,
      bestDates: ["dec28", "dec29", "dec30", "dec31"],
      daylightWindow: "10:30 – 15:00 GMT (4.5 hrs peak light)",
      cliffCutoff: "Off bay by 15:00 GMT (check low tide!)",
      statusLevel: "best",
      statusText: "ZERO Redhill disruption! Direct St Pancras HS1 to Broadstairs/Margate runs Dec 28–31. Easiest flat chalk-cliff scenery near London!",
      summary:
        "Want jaw-dropping white chalk sea stacks, smugglers' caves, and arches WITHOUT steep climbs or muddy hills? Botany Bay near Broadstairs is Kent's hidden gem — gleaming white chalk pillars rising out of golden sand, linked to Dickensian Broadstairs by a paved, dead-flat clifftop promenade.",
      walkingTip:
        "Check Margate/Broadstairs tide times on the morning you go! At low-to-mid tide you can walk right out around the towering chalk sea stacks on the flat sand; at high tide, the paved clifftop Viking Coastal Trail above the bay remains 100% open and safe with panoramic views.",
      guidedTour: {
        verdict: "Rarely Offered as Group Tour — DIY Is Actually Faster & Easier!",
        operators: "Private Kent Coast Tours on Viator/GetYourGuide (group tours usually go to Dover instead)",
        departure: "Custom private pickup (~08:30 GMT) — DIY HS1 train is much better value here",
        returnTime: "~17:30 GMT",
        priceGbp: 120,
        priceRange: "DIY recommended (~£39 return) vs £120+ private/custom tour",
        highlights: [
          "Unlike Dorset or rural Sussex, Broadstairs has a direct 1h 22m St Pancras high-speed train + a 6-minute taxi right to the chalk stacks.",
          "Zero reason to pay £120+ for a tour when the HS1 train + flat promenade is this effortless!"
        ]
      },
      diyPlan: {
        verdict: "Effortless Winter Coastal Gem (St Pancras Direct + Cosy Seaside Lunch)",
        route: "Hitchin → St Pancras Intl (08:37 or 09:07 HS1) → Broadstairs (~10:00–10:30) → 6-min taxi (~£8) or Stagecoach Thanet Loop bus to Botany Bay",
        priceGbp: 39,
        priceNote: "~£36–£42 Off-Peak return St Pancras→Broadstairs (~£26 with Railcard) + £8 taxi / £2 bus",
        transitWarning: "Avoids Redhill & Charing Cross closures completely (St Pancras HS1 is open Dec 28–31). Check Broadstairs tide board before walking past headlands on the beach.",
        timeline: [
          { time: "08:37 – 10:00", step: "Direct Southeastern HS1 train from London St Pancras to Broadstairs (1h 22m)." },
          { time: "10:10 – 10:20", step: "6-min taxi (~£8) or Thanet Loop bus straight to Botany Bay chalk stacks." },
          { time: "10:20 – 13:00", step: "Explore the white chalk stacks & arches on the beach (tide-permitting), then stroll the flat clifftop Viking Coastal Trail past Kingsgate Bay & Joss Bay back toward Broadstairs." },
          { time: "13:00 – 15:15", step: "Warm seaside lunch in charming Broadstairs (Charles Dickens' favourite town!) before boarding the ~15:25 HS1 train back to St Pancras (arr ~16:48)." }
        ]
      },
      photos: ["botany_bay", "dover_cliffs"],
      bookingLinks: [
        { label: "Southeastern HS1 Tickets", url: "https://www.southeasternrailway.co.uk/" },
        { label: "Visit Thanet: Botany Bay Guide", url: "https://www.visitthanet.co.uk/" },
        { label: "National Rail Live Planner", url: "https://www.nationalrail.co.uk/" },
        { label: "Viator: Kent Coast Tours", url: "https://www.viator.com/searchResults/all?text=Kent+Coast+from+London" }
      ]
    },
    {
      id: "durdle-door",
      number: 5,
      name: "Jurassic Coast: Durdle Door & Lulworth Cove",
      region: "Dorset • UNESCO World Heritage Coast",
      badge: "Guided Tour Recommended",
      recommendedMode: "tour",
      modeLabel: "Pre-Planned Tour Strongly Preferred",
      difficulty: "moderate",
      difficultyLabel: "Moderate (Steep Steps to Beach)",
      color: "#0369a1",
      colorSoft: "rgba(3, 105, 161, 0.13)",
      coords: [50.6211, -2.2768],
      routeCoords: [
        [51.9532, -0.2633],
        [51.503, -0.113],
        [51.063, -1.318],
        [50.719, -1.88],
        [50.678, -2.222],
        [50.6211, -2.2768]
      ],
      oneWayMinutes: 175,
      oneWayLabel: "~2h 55m by Tour Coach (3h+ DIY)",
      diyReturnGbp: 92,
      tourGbp: 129,
      railcardEligible: true,
      bestDates: ["dec28", "dec29", "dec30"],
      daylightWindow: "11:15 – 15:00 GMT (3.75 hrs peak light)",
      cliffCutoff: "Board coach ~15:15–15:30 GMT",
      statusLevel: "caution",
      statusText: "BOOK A GUIDED TOUR HERE! Winter rural buses from Wool Station to Durdle Door are sparse, and Mon Dec 28 has Waterloo/Clapham–Surbiton rail buses.",
      summary:
        "If you want the most iconic natural rock formation in all of Britain — the sweeping limestone sea arch of Durdle Door paired with the turquoise horseshoe of Lulworth Cove — a pre-planned London small-group coach tour is dramatically better than DIY in late December.",
      walkingTip:
        "You don't HAVE to descend all ~140 steep, slippery winter steps down to the pebble beach! The dramatic ridge overlook right above Durdle Door gives the most breathtaking photo angle with half the effort — wear grippy waterproof shoes because the chalk/mud path gets slick.",
      guidedTour: {
        verdict: "Strongly Recommended — Solves the Winter Dorset Transit Problem!",
        operators: "Viator & GetYourGuide Small-Group Mini-Coach Tours (departing South Kensington / Victoria)",
        departure: "07:30–08:00 GMT from Central London (early start maximizes coastal daylight!)",
        returnTime: "~19:00–19:30 GMT back in Central London",
        priceGbp: 129,
        priceRange: "£115 – £145 pp (look for free 24h cancellation in case of Dorset coastal storms)",
        highlights: [
          "Direct door-to-cliff drop-off right at Durdle Door car park & Lulworth Cove — impossible by winter public bus alone.",
          "Leaves London early enough (~07:30) to deliver 3.5+ full hours of midday sunshine at Durdle Door, Stair Hole, and Lulworth Cove before the 16:00 sunset.",
          "Runs even on Mon Dec 28 when South Western Railway has Clapham–Surbiton replacement buses!"
        ]
      },
      diyPlan: {
        verdict: "Possible ONLY on Tue Dec 29 / Wed Dec 30 with Pre-Booked Station Taxi",
        route: "London Waterloo (07:35 SWR) → Wool (10:05) → Pre-booked local taxi (15 min, ~£20 each way) to Durdle Door / Lulworth Cove",
        priceGbp: 92,
        priceNote: "~£55–£65 return Waterloo→Wool (~£40 with Railcard) + ~£40 total round-trip taxi = ~£92–£105 (barely cheaper than a tour!)",
        transitWarning: "Avoid DIY on Mon Dec 28 (Clapham–Surbiton replacement buses) and Thu Dec 31 (Waterloo NYE crowd controls). Winter Purbeck Bus 30/31 is very infrequent — pre-book a Wool taxi if going DIY.",
        timeline: [
          { time: "07:35 – 10:05", step: "Direct SWR train from London Waterloo to Wool (Tue Dec 29 / Wed Dec 30 Saturday timetable)." },
          { time: "10:15 – 10:30", step: "Pre-booked local taxi from Wool Station to Durdle Door Car Park (~£20)." },
          { time: "10:30 – 14:30", step: "Admire Durdle Door arch, walk the ridge 1 mile east to Stair Hole & Lulworth Cove, warm up at a Lulworth Cove café." },
          { time: "14:45 – 17:45", step: "Pre-booked taxi back to Wool Station by 15:05 → ~15:25 SWR train arriving London Waterloo ~17:55." }
        ]
      },
      photos: ["durdle_door", "lulworth_cove"],
      bookingLinks: [
        { label: "GetYourGuide: Durdle Door Tours", url: "https://www.getyourguide.com/s/?q=Durdle+Door+Lulworth+Cove+from+London" },
        { label: "Viator: Durdle Door Day Trips", url: "https://www.viator.com/searchResults/all?text=Durdle+Door+from+London" },
        { label: "South Western Railway", url: "https://www.southwesternrailway.com/" },
        { label: "National Rail Live Planner", url: "https://www.nationalrail.co.uk/" }
      ]
    },
    {
      id: "old-harry-rocks",
      number: 6,
      name: "Old Harry Rocks & Corfe Castle (Purbeck)",
      region: "Dorset • Eastern Jurassic Coast Chalk Stacks",
      badge: "Easy Flat Chalk Ridge + Castle",
      recommendedMode: "both",
      modeLabel: "Guided Tour OR Tue/Wed SWR + Breezer 40",
      difficulty: "easy",
      difficultyLabel: "Easy (Flat 1-Mile Clifftop Track)",
      color: "#047857",
      colorSoft: "rgba(4, 120, 87, 0.13)",
      coords: [50.6426, -1.9225],
      routeCoords: [
        [51.9532, -0.2633],
        [51.503, -0.113],
        [51.063, -1.318],
        [50.692, -2.109],
        [50.639, -2.058],
        [50.6426, -1.9225]
      ],
      oneWayMinutes: 170,
      oneWayLabel: "2h 50m (Train + Purbeck Bus)",
      diyReturnGbp: 62,
      tourGbp: 119,
      railcardEligible: true,
      bestDates: ["dec29", "dec30"],
      daylightWindow: "11:15 – 14:45 GMT (3.5 hrs peak light)",
      cliffCutoff: "Board bus by 15:00 GMT",
      statusLevel: "adapted",
      statusText: "Tue Dec 29 & Wed Dec 30 ONLY for DIY (Waterloo→Wareham SWR runs Saturday schedule; avoid Mon Dec 28 Clapham–Surbiton buses).",
      summary:
        "Gleaming white chalk pinnacles and sea stacks jutting straight into Poole Bay — reached by one of England's flattest, easiest 1-mile clifftop walks from Studland, with the dramatic ruined hilltop fortress of Corfe Castle right along the bus route!",
      walkingTip:
        "Start at Studland (South Beach / Bankes Arms pub) — the clifftop path out to Old Harry Rocks is wide, gentle, and only ~25 minutes each way, giving huge coastal cliff drama for minimal uphill effort.",
      guidedTour: {
        verdict: "Smooth All-in-One Dorset Castles & Chalk Stacks Day Out",
        operators: "Viator / GetYourGuide Dorset & Jurassic Coast Small-Group Tours",
        departure: "07:30–08:00 GMT from Central London",
        returnTime: "~19:00 GMT back in Central London",
        priceGbp: 119,
        priceRange: "£95 – £135 pp",
        highlights: [
          "Eliminates double-bus connections in Purbeck during short December daylight.",
          "Combines romantic Corfe Castle village with dramatic Jurassic Coast chalk sea stacks."
        ]
      },
      diyPlan: {
        verdict: "Scenic Car-Free Adventure on Tue Dec 29 or Wed Dec 30",
        route: "London Waterloo (07:35 SWR) → Wareham (09:50) → Morebus Purbeck Breezer 40 to Corfe Castle / Swanage (or taxi from Wareham to Studland ~20m)",
        priceGbp: 62,
        priceNote: "~£52–£62 return Waterloo→Wareham (~£38 with Railcard) + £2–£3 Purbeck Breezer bus",
        transitWarning: "Avoid Mon Dec 28 (Clapham–Surbiton buses) and Thu Dec 31 evening (Waterloo NYE queues). Check Morebus festive Purbeck Breezer 40/50 times before departing.",
        timeline: [
          { time: "07:35 – 09:50", step: "Direct SWR train from London Waterloo to Wareham (Tue Dec 29 / Wed Dec 30)." },
          { time: "10:05 – 11:00", step: "Purbeck Breezer 40 to Corfe Castle (quick photo/coffee stop under the dramatic hilltop ruins) or taxi direct to Studland." },
          { time: "11:15 – 14:15", step: "Easy, flat 25-min clifftop stroll from Studland to Old Harry Rocks chalk stacks + warm pub lunch at the clifftop Bankes Arms!" },
          { time: "14:40 – 17:45", step: "Bus/taxi back to Wareham Station before dusk → direct SWR train arriving London Waterloo ~17:45." }
        ]
      },
      photos: ["old_harry_rocks", "lulworth_cove"],
      bookingLinks: [
        { label: "National Trust: Studland & Old Harry", url: "https://www.nationaltrust.org.uk/visit/dorset/studland-bay" },
        { label: "National Trust: Corfe Castle", url: "https://www.nationaltrust.org.uk/visit/dorset/corfe-castle" },
        { label: "GetYourGuide: Jurassic Coast Tours", url: "https://www.getyourguide.com/s/?q=Jurassic+Coast+Corfe+Castle+London" },
        { label: "Morebus Purbeck Breezer", url: "https://www.morebus.co.uk/" },
        { label: "South Western Railway", url: "https://www.southwesternrailway.com/" }
      ]
    }
  ]
};
