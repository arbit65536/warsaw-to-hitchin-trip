/* 2-Day Ireland, Northern Ireland & Edinburgh Itineraries (Dec 29 – Dec 31 / Jan 1)
 * Live-verified Dec 29 fares (Lumo, LNER, easyJet, Castle Rock, Vagabonds, Paddywagon)
 * Grounded in live Met Office & Met Eireann weather + UK Visitor Visa / Ireland SSVWP rules
 */

const IS_DATA = {
  hubs: {
    hitchin: {
      name: "Hitchin / Luton / Stevenage (Your Base)",
      coords: [51.9532, -0.2633],
      note: "Luton Airport (LTN) is 25 min away; Stevenage Station (direct Lumo/LNER to Edinburgh!) is 5 min away; King's Cross is 32 min direct."
    },
    london: {
      name: "London (King's Cross / Stansted)",
      coords: [51.5319, -0.1263],
      note: "Direct LNER/Lumo fast trains from King's Cross (zero ECML works Dec 29–30) and nonstop easyJet/Ryanair flights from LTN/STN."
    }
  },

  exchangeRates: {
    GBP: { symbol: "£", rate: 1 },
    EUR: { symbol: "€", rate: 1.20 },
    PLN: { symbol: "zł", rate: 5.15 }
  },

  weatherStrip: [
    {
      key: "antrim",
      label: "Antrim Coast & Belfast",
      tag: "Wed 30 Best ✓",
      level: "good",
      summary: "Wed Dec 30: 6–8°C, brisk with sunny spells & scattered showers. Thu Dec 31: Colder 5–7°C with sleet/wintry shower risk.",
      advice: "Do Giant's Causeway on Wed Dec 30 if possible — noticeably brighter & drier than Thu Dec 31!"
    },
    {
      key: "east-ireland",
      label: "Dublin, Howth & Wicklow",
      tag: "Thu 31 Sunny AM ✓",
      level: "good",
      summary: "Wed Dec 30: 3–7°C, sunny spells & light scattered showers. Thu Dec 31: Dry spells & morning sunshine before late rain.",
      advice: "Best weather in Republic of Ireland! Ideal for Howth Head cliffs, Glendalough lakes & Trinity Library."
    },
    {
      key: "west-ireland",
      label: "Cliffs of Moher & Galway",
      tag: "Hail / Wind Risk ⚠",
      level: "warn",
      summary: "Wed 30 & Thu 31: 3–7°C, strong gusty westerly winds, frequent heavy Atlantic showers, hail & isolated thunder risk.",
      advice: "High gamble for a 13-hour bus from Dublin — clifftop paths can be raw/closed in heavy Atlantic squalls."
    },
    {
      key: "scotland",
      label: "Edinburgh & Highlands",
      tag: "Cold & Crisp ❄",
      level: "good",
      summary: "Dec 30–31: Cold, wintry air (3–6°C) with bright crisp intervals & snow-dusted Highland peaks. Sunset ~15:45 GMT.",
      advice: "Dramatic winter mood for Old Town & Glencoe — just watch NYE Hogmanay road closures in Edinburgh after 18:00 Dec 31."
    }
  ],

  photos: {
    giants_causeway: {
      src: "images/giants_causeway.jpg",
      title: "Giant's Causeway Basalt Columns (Antrim Coast)",
      desc: "40,000 interlocking hexagonal volcanic columns meeting the North Atlantic — easy £1 shuttle bus avoids any steep climb.",
      credit: "Wikimedia Commons"
    },
    dunluce_castle: {
      src: "images/dunluce_castle.jpg",
      title: "Dunluce Castle Perched on Basalt Sea Cliffs",
      desc: "Dramatic medieval castle ruins hanging right over the crashing surf — entry included on Paddywagon's £34 Belfast tour.",
      credit: "Wikimedia Commons"
    },
    howth_cliffs: {
      src: "images/howth_cliffs.jpg",
      title: "Howth Head Cliff Path & Baily Lighthouse (Dublin)",
      desc: "Sheer Irish Sea cliffs just 30 minutes by coastal DART train from central Dublin — sunny dry window forecasted Thu Dec 31 AM!",
      credit: "Wikimedia Commons"
    },
    trinity_library: {
      src: "images/trinity_library.jpg",
      title: "Trinity College Old Library — The Long Room (Dublin)",
      desc: "One of the most iconic barrel-vaulted wooden libraries on earth — warm, awe-inspiring indoor stop right in central Dublin.",
      credit: "Wikimedia Commons"
    },
    glendalough: {
      src: "images/glendalough.jpg",
      title: "Glendalough Monastic Valley & Glacial Lakes (Wicklow)",
      desc: "6th-century round stone tower framed by misty mountain lakes, only 1 hour south of Dublin.",
      credit: "Wikimedia Commons"
    },
    edinburgh: {
      src: "images/edinburgh.jpg",
      title: "Edinburgh Castle & Old Town Skyline",
      desc: "Dramatic volcanic castle crag rising over medieval closes, Victoria Street, and Princes Street Gardens.",
      credit: "Wikimedia Commons"
    },
    glencoe: {
      src: "images/glencoe.jpg",
      title: "Glen Coe Valley, Scottish Highlands",
      desc: "Towering snow-dusted Highland peaks along Scotland's most dramatic mountain pass — reachable in 1 day from Edinburgh.",
      credit: "Wikimedia Commons"
    },
    cliffs_of_moher: {
      src: "images/cliffs_of_moher.jpg",
      title: "Cliffs of Moher, County Clare (West Coast Ireland)",
      desc: "Iconic 700-ft Atlantic sea cliffs — spectacular in clear skies, but facing heavy Atlantic showers & hail Dec 30–31.",
      credit: "Wikimedia Commons"
    }
  },

  itineraries: [
    {
      id: "ni-then-roi",
      number: 1,
      name: "Northern Ireland (Giant's Causeway) + Republic of Ireland (Howth Cliffs & Trinity Library)",
      shortName: "NI + RoI (Weather Best)",
      badge: "#1 Weather-Matched Ireland Loop",
      regionTag: "Belfast → Causeway → Dublin → Howth",
      ukOnly: false,
      bestWeather: true,
      zeroFlights: false,
      weatherScore: "8.5 / 10",
      totalGbp: 278,
      totalRange: "£250 – £310 (hostel) · £320–£380 (private)",
      nightsLabel: "2 Nights (Dec 29 Belfast · Dec 30 Dublin)",
      returnDateLabel: "Return Thu Dec 31 Evening (or Jan 1 AM)",
      transitHours: 6.5,
      transitLabel: "~6.5 hrs total transit (2 short flights + 2h train)",
      color: "#0f766e",
      colorSoft: "rgba(15, 118, 110, 0.13)",
      coords: [55.2408, -6.5116],
      routeCoords: [
        [51.9532, -0.2633],
        [54.6575, -6.2158],
        [55.2408, -6.5116],
        [54.5973, -5.9301],
        [53.3498, -6.2603],
        [53.3778, -6.0558],
        [51.8747, -0.3683]
      ],
      statusLevel: "best",
      statusText: "LIVE VERIFIED START: 18:40 Luton→Belfast (£71) + Global Village £24 tonight! Catches Antrim Coast on brighter Wed Dec 30 & East Coast Dublin/Howth on dry sunny Thu Dec 31 AM!",
      summary:
        "The single smartest 2-day all-Ireland itinerary for Dec 30–31 weather. You fly straight from Luton (25 min from Hitchin) into Belfast tonight, see Giant's Causeway & Dunluce Castle on the North's better weather day (Wed Dec 30), hop the 2-hour Enterprise train south to Dublin, and catch Dublin's dry sunny morning on Thu Dec 31 for Howth's sea cliffs + Trinity College's legendary Long Room Library before flying home!",
      visaNote:
        "SSVWP Legal Check: You already cleared UK immigration at Stansted on Dec 24, so you qualify under Ireland's Short-Stay Visa Waiver Programme (extended to March 31, 2027, S.I. No. 691 of 2026) provided your UK visa is a standard C-VISIT MULT. Note: Belfast→Dublin train/bus has no permanent border booth—carry your passport with UK entry stamp + boarding passes + return ticket. (Prefer a formal Irish Airport entry stamp? Pick Option 2 below!)",
      days: [
        {
          label: "Tonight • Tue Dec 29",
          title: "Fly Luton → Belfast (Live £71!) + Night 1",
          cost: "£95 – £140",
          steps: [
            "18:40 – 19:55: easyJet Nonstop London Luton (LTN) → Belfast Intl (BFS) — £71 live! (25 min from Hitchin; Airport Express 300 bus into Belfast centre ~35 min).",
            "Night 1 Stay in Belfast (Live-Verified): Global Village Hostel (£24), Botanic Avenue Hostel (8.3/10, £29), or private room at Benedicts Hotel (8.6/10, £69)."
          ]
        },
        {
          label: "Day 1 • Wed Dec 30",
          title: "Giant's Causeway & Dunluce Castle → Evening Train to Dublin",
          cost: "£95 – £130",
          steps: [
            "09:45 – 16:00: Paddywagon Giant's Causeway Tour from Europa Hotel (£34 / €40 — CONFIRMED OPEN Dec 30!). Includes Dark Hedges, Causeway Coast, Giant's Causeway (£1 shuttle bus = zero heavy climbing), and paid entry to Dunluce Castle.",
            "17:00 – 19:10: Direct Enterprise Train (Belfast Grand Central → Dublin Connolly, ~2h 05m, ~£15–£20) or Aircoach/Dublin Express bus (~£12–£16).",
            "Night 2 Stay in Dublin: Central hostel (Generator / Jacobs Inn / Abbey Court ~£45–£65) or budget hotel (~£95–£135). Grab warm stew & live trad music at The Cobblestone or O'Donoghue's!"
          ]
        },
        {
          label: "Day 2 • Thu Dec 31",
          title: "Howth Sea Cliffs + Trinity Library (or Glendalough) → Fly Home",
          cost: "£60 – £95",
          steps: [
            "09:30 – 13:00 (Dry/Sunny Window!): 30-min scenic coastal DART train Dublin Connolly → Howth (~€6 return). Walk the Howth Cliff Path overlooking Baily Lighthouse & grab hot seafood chowder at the pier. (Or swap for Paddywagon's 08:00 Glendalough & Wicklow Mountains half-day tour, €33!)",
            "13:30 – 16:30: Visit Trinity College Old Library (The Long Room — iconic historic library!), Grafton St & Christ Church Cathedral.",
            "Evening Return: Direct 1h 15m flight Dublin (DUB) → London Luton (LTN) or Stansted (STN) on Thu Dec 31 evening (~£55–£90), or stay NYE & fly Fri Jan 1 AM."
          ]
        }
      ],
      photos: ["giants_causeway", "dunluce_castle", "howth_cliffs", "trinity_library"],
      bookingLinks: [
        { label: "Google Flights: LTN→BFS Tonight", url: "https://www.google.com/travel/flights?q=Flights%20from%20London%20to%20Belfast%20on%202026-12-29%20oneway%20nonstop&curr=GBP&hl=en-GB" },
        { label: "Belfast Stays Tonight (Dec 29)", url: "https://www.booking.com/searchresults.html?ss=Belfast&checkin=2026-12-29&checkout=2026-12-30&group_adults=1&no_rooms=1&selected_currency=GBP&order=price" },
        { label: "Paddywagon Causeway Tour (Dec 30)", url: "https://www.paddywagontours.com/GIANTS-CAUSEWAY-Day-Tour-From-BELFAST" },
        { label: "Translink Enterprise Train (BFS→DUB)", url: "https://www.translink.co.uk/" },
        { label: "Dublin Stays (Dec 30→31)", url: "https://www.booking.com/searchresults.html?ss=Dublin&checkin=2026-12-30&checkout=2026-12-31&group_adults=1&no_rooms=1&selected_currency=GBP&order=price" },
        { label: "Google Flights: DUB→London (Dec 31)", url: "https://www.google.com/travel/flights?q=Flights%20from%20Dublin%20to%20London%20on%202026-12-31%20oneway%20nonstop&curr=GBP&hl=en-GB" }
      ]
    },
    {
      id: "roi-then-ni",
      number: 2,
      name: "Republic of Ireland (Dublin, Howth / Glendalough) + Northern Ireland (Giant's Causeway)",
      shortName: "RoI + NI (Official Stamp)",
      badge: "Textbook Airport SSVWP Stamp",
      regionTag: "Dublin → Howth/Wicklow → Belfast → Causeway",
      ukOnly: false,
      bestWeather: true,
      zeroFlights: false,
      weatherScore: "7.5 / 10",
      totalGbp: 295,
      totalRange: "£265 – £325 (hostel) · £340–£410 (private)",
      nightsLabel: "2 Nights (Dec 29 Dublin · Dec 30 Belfast)",
      returnDateLabel: "Return Thu Dec 31 (21:00 LTN £75) or Jan 1 (£66)",
      transitHours: 6.5,
      transitLabel: "~6.5 hrs total transit (2 short flights + 2h train)",
      color: "#1d4ed8",
      colorSoft: "rgba(29, 78, 216, 0.13)",
      coords: [53.3498, -6.2603],
      routeCoords: [
        [51.9532, -0.2633],
        [53.4213, -6.2701],
        [53.012, -6.329],
        [53.3498, -6.2603],
        [54.5973, -5.9301],
        [55.2408, -6.5116],
        [51.8747, -0.3683]
      ],
      statusLevel: "adapted",
      statusText: "OFFICIAL IRISH ENTRY STAMP AT DUBLIN AIRPORT! Live-verified return: Belfast stays £25 (Dec 30), Paddywagon Causeway £34 (Dec 31), & easyJet 21:00 BFS→LTN £75!",
      summary:
        "Want 100% textbook immigration peace of mind with a formal Irish SSVWP stamp in your passport? Fly into Dublin Airport first tonight, explore Howth Head / Glendalough & Trinity College Library tomorrow (Wed Dec 30), take the evening train north into Belfast (re-entering the UK seamlessly), do Giant's Causeway on Thu Dec 31, and fly domestic straight home to Luton!",
      visaNote:
        "Gold-Standard Visa Sequence: Flying London → Dublin Airport lets an Irish Immigration Officer inspect your UK Visitor Visa + Dec 24 UK entry stamp and give you an official Irish entry stamp on arrival. Crossing north into Belfast simply brings you back into the UK, followed by a domestic UK flight home to Luton!",
      days: [
        {
          label: "Tonight • Tue Dec 29",
          title: "Fly London (LTN/STN) → Dublin + Night 1",
          cost: "£110 – £155",
          steps: [
            "Evening nonstop Ryanair/Aer Lingus flight London (LTN/STN/LHR) → Dublin (DUB) (~1h 15m). Clear official Irish Immigration with your UK Visitor Visa + Dec 24 UK entry stamp.",
            "Night 1 Stay in central Dublin (hostel ~£45–£65 or budget hotel ~£95–£135)."
          ]
        },
        {
          label: "Day 1 • Wed Dec 30",
          title: "Howth Cliffs or Glendalough + Trinity Library → Train to Belfast",
          cost: "£55 – £95",
          steps: [
            "Morning: Either 30-min DART coastal train to Howth Cliff Walk & Baily Lighthouse (~€6), OR Paddywagon's 08:00 Glendalough & Wicklow Mountains half-day tour (€33 / ~£28).",
            "Early Afternoon: Trinity College Old Library (The Long Room) + cosy pub lunch in Dublin.",
            "17:00 – 19:10: Direct Enterprise Train Dublin Connolly → Belfast (~2h 05m, ~£15–£20). Night 2 Stay in Belfast (Live-Verified): Vagabonds Hostel (£25 w/ free breakfast, check-in by 21:00!), Botanic Avenue (£29), or The 1852 Self Check-in Hotel (£62–£72)."
          ]
        },
        {
          label: "Day 2 • Thu Dec 31",
          title: "Giant's Causeway & Dunluce Castle → Domestic Flight to Luton!",
          cost: "£100 – £109",
          steps: [
            "09:45 – 16:00: Paddywagon Giant's Causeway & Dunluce Castle Tour (£34 / €40 — CONFIRMED OPEN Dec 31! Dress extra warm: Met Office flags cold northerly breeze & sleet shower risk on Dec 31).",
            "Evening Return Home (Live-Verified!): 18:35 easyJet BFS→STN (£66) OR relaxed 21:00 easyJet BFS→LTN (£75, 25 min from Hitchin!).",
            "Or stay NYE in Belfast (Vagabonds £30 / Lagan £20) & fly Fri Jan 1 09:00 BFS→LTN (£66) or 07:00 BFS→STN (£50)!"
          ]
        }
      ],
      photos: ["trinity_library", "glendalough", "giants_causeway", "dunluce_castle"],
      bookingLinks: [
        { label: "Google Flights: LON→DUB Tonight", url: "https://www.google.com/travel/flights?q=Flights%20from%20London%20to%20Dublin%20on%202026-12-29%20oneway%20nonstop&curr=GBP&hl=en-GB" },
        { label: "Dublin Stays Tonight (Dec 29)", url: "https://www.booking.com/searchresults.html?ss=Dublin&checkin=2026-12-29&checkout=2026-12-30&group_adults=1&no_rooms=1&selected_currency=GBP&order=price" },
        { label: "Paddywagon Glendalough / Causeway", url: "https://www.paddywagontours.com/GIANTS-CAUSEWAY-Day-Tour-From-BELFAST" },
        { label: "Vagabonds Belfast £25 (Dec 30)", url: "https://www.booking.com/hotel/gb/vagabonds.en-gb.html" },
        { label: "Google Flights: BFS→London (Dec 31)", url: "https://www.google.com/travel/flights?q=Flights%20from%20Belfast%20to%20London%20on%202026-12-31%20oneway%20nonstop&curr=GBP&hl=en-GB" },
        { label: "Google Flights: BFS→London (Jan 1)", url: "https://www.google.com/travel/flights?q=Flights%20from%20Belfast%20to%20London%20on%202027-01-01%20oneway%20nonstop&curr=GBP&hl=en-GB" }
      ]
    },
    {
      id: "edinburgh-belfast",
      number: 3,
      name: "Edinburgh (1 Night) + Belfast & Giant's Causeway (1 Night)",
      shortName: "Edinburgh + Belfast",
      badge: "100% Live-Verified • UK Domestic",
      regionTag: "Stevenage/KGX → Edinburgh → Belfast → Luton",
      ukOnly: true,
      bestWeather: true,
      zeroFlights: false,
      weatherScore: "7.8 / 10",
      totalGbp: 279,
      totalRange: "£266 – £294 (hostel) · £310–£338 (Belfast hotel)",
      nightsLabel: "2 Nights (Dec 29 Edinburgh · Dec 30 Belfast)",
      returnDateLabel: "Return Thu Dec 31 (21:00 LTN £75) or Jan 1 (£66)",
      transitHours: 6.5,
      transitLabel: "4h 10m train + 55m EDI→BHD + 1h 10m BFS→LTN",
      color: "#7c3aed",
      colorSoft: "rgba(124, 58, 237, 0.13)",
      coords: [55.9533, -3.1883],
      routeCoords: [
        [51.9532, -0.2633],
        [55.9533, -3.1883],
        [54.6181, -5.8725],
        [55.2408, -6.5116],
        [51.8747, -0.3683]
      ],
      statusLevel: "best",
      statusText: "EVERY SINGLE LEG LIVE-VERIFIED DEC 29! Edinburgh FIRST → Belfast SECOND saves £100+ over the reverse order and dodges Edinburgh's Dec 31 Hogmanay closures!",
      summary:
        "Want to tick off BOTH iconic Edinburgh AND Northern Ireland's Giant's Causeway in one crisp 48-hour domestic UK loop? Take tonight's fast LNER train up to Edinburgh (sleeping at 9.4-rated Castle Rock Hostel for just £27–£28!), spend all of Wed Dec 30 exploring Edinburgh's Old Town, hop the 55-minute easyJet flight to Belfast City (£63), tour Giant's Causeway & Dunluce Castle on Thu Dec 31 (£34), and fly straight home into Luton (£75)!",
      visaNote:
        "100% Domestic UK Travel: Zero border control, zero Irish immigration, zero SSVWP paperwork! Just carry your passport/photo ID for domestic easyJet boarding.",
      days: [
        {
          label: "Tonight • Tue Dec 29",
          title: "Fast Train to Edinburgh + Castle Rock Hostel (£27!)",
          cost: "£78 – £97",
          steps: [
            "18:30 King's Cross → 22:40 Edinburgh (LNER Direct, 4h 10m, £63) OR 19:55 Stevenage → 00:23 Edinburgh (LNER Direct, £50.20 on lumo.co.uk — 5 min from Hitchin!).",
            "Night 1 Stay in Edinburgh (Live-Verified): Castle Rock Hostel (£27–£28 direct on Cloudbeds, 9.4/10, right below Edinburgh Castle!) or High Street Hostel (£33.56+tax)."
          ]
        },
        {
          label: "Day 1 • Wed Dec 30",
          title: "Full Daylight Day in Edinburgh → 55-Min Flight to Belfast",
          cost: "£88 – £132",
          steps: [
            "09:00 – 14:45: Explore Edinburgh Castle esplanade, Royal Mile, Victoria Street, Greyfriars Kirkyard, Dean Village & Calton Hill panoramic sunset view.",
            "17:00 – 17:55: easyJet Nonstop EDI → Belfast City (BHD) — £63 live! (Lands just 10–15 min from Belfast centre, well before hostel 21:00 check-in!).",
            "Night 2 Stay in Belfast (Live-Verified): Vagabonds Hostel (£25 w/ free breakfast), Botanic Avenue (£29), or private room at Benedicts (£69) / The 1852 (£62–£72)."
          ]
        },
        {
          label: "Day 2 • Thu Dec 31",
          title: "Giant's Causeway & Dunluce Castle → Fly Straight to Luton!",
          cost: "£100 – £109",
          steps: [
            "09:45 – 16:00: Paddywagon Giant's Causeway & Dunluce Castle Tour (£34 / €40 — CONFIRMED OPEN Dec 31! Includes Dunluce entry & £1 Causeway shuttle option).",
            "Return Flight Home (Live-Verified): 18:35 easyJet BFS→STN (£66) OR 21:00 easyJet BFS→LTN (£75 — lands right next to Hitchin!).",
            "Optional Jan 1 Return: Stay NYE in Belfast hostel (£20–£30) and fly Fri Jan 1 09:00 BFS→LTN (£66) or 07:00 BFS→STN (£50)."
          ]
        }
      ],
      photos: ["edinburgh", "giants_causeway", "dunluce_castle"],
      bookingLinks: [
        { label: "Lumo / LNER Train (£50.20 SVG)", url: "https://www.lumo.co.uk/" },
        { label: "Castle Rock Hostel £27–£28 Direct", url: "https://hotels.cloudbeds.com/en/reservation/4TYHDm?association_direct=1&referral_id=18266&checkin=2026-12-29&checkout=2026-12-30&currency=gbp" },
        { label: "Google Flights: EDI→BHD (Dec 30 £63)", url: "https://www.google.com/travel/flights?q=Flights%20from%20EDI%20to%20Belfast%20on%202026-12-30%20oneway%20nonstop&curr=GBP&hl=en-GB" },
        { label: "Vagabonds Belfast £25 (Dec 30)", url: "https://www.booking.com/hotel/gb/vagabonds.en-gb.html" },
        { label: "Paddywagon Causeway Tour (Dec 31)", url: "https://www.paddywagontours.com/GIANTS-CAUSEWAY-Day-Tour-From-BELFAST" },
        { label: "Google Flights: BFS→LTN (Dec 31 £75)", url: "https://www.google.com/travel/flights?q=Flights%20from%20Belfast%20to%20London%20on%202026-12-31%20oneway%20nonstop&curr=GBP&hl=en-GB" }
      ]
    },
    {
      id: "edinburgh-highlands",
      number: 4,
      name: "Edinburgh + Scottish Highlands (Glencoe & Loch Ness)",
      shortName: "Edinburgh + Highlands",
      badge: "Zero Flights • Zero Hotel Swaps",
      regionTag: "Stevenage → Edinburgh → Glencoe → Luton/KGX",
      ukOnly: true,
      bestWeather: true,
      zeroFlights: true,
      weatherScore: "8.0 / 10",
      totalGbp: 245,
      totalRange: "£220 – £275 (hostel) · £300–£360 (private Dec 30)",
      nightsLabel: "1 or 2 Nights in Edinburgh (Same City!)",
      returnDateLabel: "Return Thu Dec 31 Evening (20:40 EDI→LTN £50!)",
      transitHours: 5.5,
      transitLabel: "3h 51m–4h 10m train up + 1h 15m flight back (or train)",
      color: "#047857",
      colorSoft: "rgba(4, 120, 87, 0.13)",
      coords: [56.6826, -5.1023],
      routeCoords: [
        [51.9532, -0.2633],
        [55.9533, -3.1883],
        [56.6826, -5.1023],
        [57.3229, -4.4244],
        [55.9533, -3.1883],
        [51.8747, -0.3683]
      ],
      statusLevel: "best",
      statusText: "CHEAPEST & MOST RELAXED OPTION! Leave Wed 06:06 Stevenage→Edinburgh (£45.90 Lumo!) for 1 night only, OR go tonight (£50–£63) for 2 full Scottish days!",
      summary:
        "Save ALL of Ireland for a proper spring/summer trip and enjoy a far less rushed Scotland getaway instead! Stay in ONE city (Edinburgh), experience snow-dusted dramatic valleys in Glen Coe & Loch Ness on a cozy guided mini-coach tour, and take a £48–£50 easyJet flight (or train) home on Dec 31 evening!",
      visaNote:
        "100% Domestic UK Travel: Zero immigration, zero airport hassle on the way up, and zero luggage hauling between two countries!",
      days: [
        {
          label: "Tonight / Wed AM",
          title: "Fast Lumo/LNER Train from Stevenage to Edinburgh",
          cost: "£46 – £90",
          steps: [
            "Option A (Leave Tomorrow AM — 1 Night Only!): 06:06 Stevenage → 09:57 Edinburgh Lumo Direct (3h 51m, £45.90 live — £0 fee on lumo.co.uk!).",
            "Option B (Leave Tonight — 2 Nights): 18:30 KGX (£63) or 19:55 Stevenage (£50.20) + Castle Rock Hostel (£27–£28 direct)."
          ]
        },
        {
          label: "Day 1 • Wed Dec 30",
          title: "Full Day Exploring Edinburgh Old & New Town",
          cost: "£38 – £80",
          steps: [
            "Walk Royal Mile, Victoria Street, Edinburgh Castle ramparts, National Museum of Scotland (free!), Dean Village & Calton Hill at sunset (~15:45).",
            "Night Stay (Dec 30 → Dec 31, Live-Verified): High Street Hostel (£38–£41), Kick Ass Greyfriars (£41), MEININGER Haymarket (£48), CODE Pod Hostel (£80), or Airdenair Guest House private room (£79 w/ breakfast!)."
          ]
        },
        {
          label: "Day 2 • Thu Dec 31",
          title: "Scottish Highlands, Glencoe & Loch Ness Tour → Return Home",
          cost: "£105 – £125",
          steps: [
            "07:45 – 19:30: Full-day Highlands coach tour (Rabbie's 16-seater £65–£75, Timberbush £58–£68, or The Hairy Coo £55–£65) via Stirling, Rannoch Moor, dramatic Glen Coe peaks & Loch Ness! (Swap Day 1 & Day 2 if you want an earlier return on Dec 31!)",
            "Return Home (Live-Verified Dec 31 Flights!): 18:40 easyJet EDI→STN (£48) OR 20:40 easyJet EDI→LTN (£50 — drops you 25 min from Hitchin!)."
          ]
        }
      ],
      photos: ["edinburgh", "glencoe"],
      bookingLinks: [
        { label: "Lumo Direct (£45.90 SVG Wed AM)", url: "https://www.lumo.co.uk/" },
        { label: "High Street Hostel (Dec 30)", url: "https://www.hostelworld.com/pwa/hosteldetails.php/High-Street-Hostel/Edinburgh/552?from=2026-12-30&to=2026-12-31&guests=1" },
        { label: "Rabbie's Edinburgh Day Tours", url: "https://www.rabbies.com/en-gb/tours/scotland/from-edinburgh/day-tours" },
        { label: "Timberbush Highlands Tours", url: "https://www.timberbush-tours.co.uk/" },
        { label: "Google Flights: EDI→LTN (Dec 31 £50)", url: "https://www.google.com/travel/flights?q=Flights%20from%20EDI%20to%20London%20on%202026-12-31%20oneway%20nonstop&curr=GBP&hl=en-GB" }
      ]
    },
    {
      id: "ni-cliffs-of-moher",
      number: 5,
      name: "Northern Ireland (Giant's Causeway) + Cliffs of Moher & Galway",
      shortName: "Causeway + Cliffs of Moher",
      badge: "Weather Warning (West Coast)",
      regionTag: "Belfast → Causeway → Dublin → Cliffs of Moher",
      ukOnly: false,
      bestWeather: false,
      zeroFlights: false,
      weatherScore: "4.5 / 10",
      totalGbp: 355,
      totalRange: "£330 – £395 (needs Jan 1 return!)",
      nightsLabel: "3 Nights (Dec 29 Belfast · Dec 30 & 31 Dublin)",
      returnDateLabel: "Requires Fri Jan 1 Morning Return",
      transitHours: 14.5,
      transitLabel: "2 flights + 2h train + 13-hr Cliffs of Moher coach",
      color: "#c2410c",
      colorSoft: "rgba(194, 65, 12, 0.13)",
      coords: [52.9715, -9.4309],
      routeCoords: [
        [51.9532, -0.2633],
        [54.6575, -6.2158],
        [55.2408, -6.5116],
        [53.3498, -6.2603],
        [52.9715, -9.4309],
        [53.2707, -9.0568],
        [53.4213, -6.2701],
        [51.8747, -0.3683]
      ],
      statusLevel: "caution",
      statusText: "WEATHER & TIMING CAUTION: Met Eireann forecasts heavy Atlantic showers, gusts & hail risk at Cliffs of Moher Dec 30–31, AND the 07:00–20:00 Dublin coach forces a Jan 1 return!",
      summary:
        "Included transparently so you can compare it directly! Yes, you CAN legally visit the Cliffs of Moher on your UK Visitor Visa under Ireland's SSVWP (extended through March 31, 2027)—but between heavy Atlantic hail/wind forecasts on Dec 30–31 and a 13-hour bus round-trip from Dublin, Option 1 (Howth Cliffs & Trinity Library) or Option 2 (Glendalough) is far smarter this week.",
      visaNote:
        "Same SSVWP rules as Options 1 & 2 (valid through March 31, 2027 on a standard UK C-VISIT MULT visa once you have entered the UK first). Fly London→Dublin first if you want a formal Irish airport entry stamp.",
      days: [
        {
          label: "Tonight & Wed Dec 30",
          title: "Belfast → Giant's Causeway (£34) → Evening Train to Dublin",
          cost: "£190 – £235",
          steps: [
            "Tue Dec 29: 18:40 Luton→Belfast (£71) + Belfast hostel (£24–£29).",
            "Wed Dec 30: 09:45–16:00 Paddywagon Giant's Causeway & Dunluce Castle (£34) → 17:00 Enterprise Train to Dublin (~£18) + Night 2 in Dublin (~£50–£65)."
          ]
        },
        {
          label: "Day 2 • Thu Dec 31",
          title: "13-Hour Cliffs of Moher, Burren & Galway Coach (Weather Risk!)",
          cost: "£110 – £145",
          steps: [
            "07:00 – 20:00: Wild Rover (€75) or Paddywagon (€75–€80) full-day coach to Cliffs of Moher, The Burren & Galway City (Cliffs entry included; free 24h cancel).",
            "Weather Reality: Dress in full waterproofs/windproof layers—Met Eireann warns of gusty westerly winds, heavy showers & possible hail/sleet squalls on the Atlantic coast.",
            "Because the coach returns to Dublin ~20:00 on NYE, you'll need a 3rd night in Dublin (NYE surge!) before flying home Fri Jan 1."
          ]
        },
        {
          label: "Return • Fri Jan 1",
          title: "Morning Flight Dublin (DUB) → London Luton / Stansted",
          cost: "£55 – £90",
          steps: [
            "Direct 1h 15m Ryanair/Aer Lingus flight DUB → LTN/STN on New Year's Day morning."
          ]
        }
      ],
      photos: ["cliffs_of_moher", "giants_causeway"],
      bookingLinks: [
        { label: "Wild Rover: Cliffs of Moher (€75)", url: "https://wildrovertours.com/" },
        { label: "Paddywagon: Cliffs of Moher (€75–80)", url: "https://www.paddywagontours.com/" },
        { label: "Met Eireann Live Forecast", url: "https://www.met.ie/" },
        { label: "Google Flights: DUB→London (Jan 1)", url: "https://www.google.com/travel/flights?q=Flights%20from%20Dublin%20to%20London%20on%202027-01-01%20oneway%20nonstop&curr=GBP&hl=en-GB" }
      ]
    }
  ]
};
