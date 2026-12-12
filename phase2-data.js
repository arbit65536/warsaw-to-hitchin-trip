/* Phase 2: What to Do from Hitchin (Dec 23–27, 2026) Dataset */
const PHASE2_DATA = {
  hub: {
    name: "Hitchin Station (Base)",
    coords: [51.9532, -0.2646],
    note: "Your Hertfordshire rail hub: direct Great Northern & Thameslink trains to Cambridge (35m), London St Pancras (33m), London Bridge (45m), and Brighton (1h 52m)."
  },
  exchangeRates: {
    GBP: { symbol: "£", rate: 1 },
    EUR: { symbol: "€", rate: 1.19 },
    PLN: { symbol: "zł", rate: 5.10 }
  },
  holidayCalendar: [
    {
      dateKey: "dec23",
      label: "Wed, Dec 23",
      tag: "Full Rail & Museums Open",
      level: "green",
      railStatus: "Normal weekday Great Northern & Thameslink trains.",
      advice: "Best day for big museum day trips: Oxford (Ashmolean + Pitt Rivers), Cambridge (Fitzwilliam), or Winchester!"
    },
    {
      dateKey: "dec24",
      label: "Thu, Dec 24 (Christmas Eve)",
      tag: "Early Train Finish ~20:00",
      level: "amber",
      railStatus: "Trains wind down from 17:00; last trains around 20:00–21:00.",
      advice: "Ashmolean, Pitt Rivers & Fitzwilliam are CLOSED. Pick Brighton (Royal Pavilion open till 14:30), Greenwich (Painted Hall open!), Ely Carols, or St Albans — and catch a train back by 18:00."
    },
    {
      dateKey: "dec25",
      label: "Fri, Dec 25 (Christmas Day)",
      tag: "No UK Trains — Rest Day",
      level: "red",
      railStatus: "Zero National Rail trains & zero London Tube nationwide.",
      advice: "Perfect planned rest day! Walk Hitchin's historic Market Place, St Mary's Church, Oughtonhead Common chalk streams, or Barton Hills, with a pre-booked cozy pub lunch or warm home meal."
    },
    {
      dateKey: "dec26",
      label: "Sat, Dec 26 (Boxing Day)",
      tag: "No Hitchin Trains",
      level: "red",
      railStatus: "Great Northern & Thameslink DO NOT run through Hitchin on Dec 26.",
      advice: "Plan a local Hertfordshire walk (Letchworth Greenway / Barton Hills / Hitchin cafés), rest up, or only head into London via pre-booked taxi/coach (Greenwich Painted Hall is open Dec 26!)."
    },
    {
      dateKey: "dec27",
      label: "Sun, Dec 27",
      tag: "Trains & Museums Reopen!",
      level: "green",
      railStatus: "Full Sunday trains resume (check National Rail for minor ECML tweaks).",
      advice: "Your second prime day-trip window! Oxford (10:00), Cambridge Fitzwilliam (12:00), Brighton Royal Pavilion (10:00), Winchester & Greenwich are all open."
    }
  ],
  photos: {
    hitchin: {
      src: "images/hitchin.jpg",
      title: "Hitchin Market Place & St Mary's Church",
      caption: "Your medieval Hertfordshire base — timber-framed lanes, chalk streams, and direct trains north & south.",
      credit: "Wikimedia Commons"
    },
    cambridge: {
      src: "images/cambridge.jpg",
      title: "Cambridge — King's College & The Backs",
      caption: "Just 35 minutes direct from Hitchin on Great Northern — world-class free museums & winter river walks.",
      credit: "Wikimedia Commons"
    },
    oxford: {
      src: "images/oxford.jpg",
      title: "Oxford — Radcliffe Camera & Dreaming Spires",
      caption: "Honey-colored colleges, covered market alleys, and Britain's oldest university museums.",
      credit: "Wikimedia Commons"
    },
    pitt_rivers: {
      src: "images/pitt_rivers.jpg",
      title: "Pitt Rivers Museum, Oxford (Hidden Gem)",
      caption: "Unforgettable Victorian cabinet of curiosities tucked behind Oxford's Natural History Museum (free entry).",
      credit: "Wikimedia Commons"
    },
    brighton: {
      src: "images/brighton.jpg",
      title: "Brighton Royal Pavilion",
      caption: "Exotic Indo-Saracenic royal seaside palace — open even on Christmas Eve morning (till 14:30)!",
      credit: "Wikimedia Commons"
    },
    winchester: {
      src: "images/winchester.jpg",
      title: "Winchester Cathedral",
      caption: "Europe's longest Gothic nave, Jane Austen's tomb, and riverside trails through England's ancient capital.",
      credit: "Wikimedia Commons"
    },
    greenwich: {
      src: "images/greenwich.jpg",
      title: "Old Royal Naval College & Painted Hall, Greenwich",
      caption: "Home to Britain's 'Sistine Chapel' (Painted Hall) — open Dec 23, 24, 26 & 27! Reached via Thameslink + Thames boat.",
      credit: "Wikimedia Commons"
    },
    ely: {
      src: "images/ely.jpg",
      title: "Ely Cathedral — 'Ship of the Fens'",
      caption: "Soaring medieval Octagon Tower & the UK's only Stained Glass Museum, just 55 min from Hitchin.",
      credit: "Wikimedia Commons"
    },
    st_albans: {
      src: "images/st_albans.jpg",
      title: "St Albans Cathedral & Roman Verulamium",
      caption: "Britain's longest cathedral nave built with recycled Roman bricks right in Hitchin's own county.",
      credit: "Wikimedia Commons"
    },
    barton_hills: {
      src: "images/barton_hills.jpg",
      title: "Barton Hills & Chiltern Chalk Valleys",
      caption: "Crisp winter walking hills & chalk springs minutes from Hitchin — ideal for train-free Dec 25–26.",
      credit: "Wikimedia Commons"
    },
    stpancras: {
      src: "images/stpancras.jpg",
      title: "London St Pancras / King's Cross Museums Hub",
      caption: "33 min from Hitchin — gateway to British Library Treasures, Wellcome Collection & Sir John Soane's Museum.",
      credit: "Wikimedia Commons"
    }
  },
  suggestedSchedules: [
    {
      id: "balanced-classic",
      name: "Plan A: The Balanced Classic (Recommended)",
      tagline: "Hits Oxford, Brighton & Cambridge on their best open days — zero Dec 25/26 rail stress",
      days: [
        { date: "Wed, Dec 23", tripId: "oxford", title: "Oxford — Ashmolean & Pitt Rivers Museums", note: "Go on Dec 23 while both iconic Oxford museums are 100% open (closed Dec 24–26)." },
        { date: "Thu, Dec 24", tripId: "brighton", title: "Brighton — Direct Thameslink & Royal Pavilion", note: "Zero train changes! Royal Pavilion open till 14:30; take a coastal walk and ride direct home by ~17:30." },
        { date: "Fri, Dec 25", tripId: "hitchin-rest", title: "Christmas Day Rest & Hitchin / Oughtonhead Walk", note: "Zero UK trains run — enjoy a peaceful winter morning stroll and warm rest day." },
        { date: "Sat, Dec 26", tripId: "hitchin-rest", title: "Boxing Day Slow Morning & Barton Hills / Greenway", note: "No Hitchin trains on Dec 26 — explore Chiltern trails or a cozy local Hertfordshire pub." },
        { date: "Sun, Dec 27", tripId: "cambridge", title: "Cambridge — Fitzwilliam Museum & Kettle's Yard", note: "35 min direct! Fitzwilliam reopens 12:00–17:00; stroll The Backs before heading home easily." }
      ]
    },
    {
      id: "museums-cathedrals",
      name: "Plan B: Ancient Cathedrals & Hidden Museums",
      tagline: "Pairs Winchester, Greenwich/London hidden museums, and Oxford for deep history lovers",
      days: [
        { date: "Wed, Dec 23", tripId: "winchester", title: "Winchester — Cathedral, Round Table & Watermill", note: "Full open sightseeing hours on Dec 23 in England's medieval capital." },
        { date: "Thu, Dec 24", tripId: "greenwich-london", title: "Greenwich Painted Hall & St Pancras Hidden Gems", note: "Painted Hall is open on Christmas Eve! Fast 45m direct Thameslink back to Hitchin by 18:00." },
        { date: "Fri, Dec 25", tripId: "hitchin-rest", title: "Christmas Day Rest in Hitchin", note: "Quiet Market Place morning, St Mary's Church & relaxation." },
        { date: "Sat, Dec 26", tripId: "hitchin-rest", title: "Boxing Day Countryside Walk (or Rest)", note: "Oughtonhead Common chalk springs & Letchworth Garden City Greenway." },
        { date: "Sun, Dec 27", tripId: "oxford", title: "Oxford — Pitt Rivers, Ashmolean & Covered Market", note: "Museums reopen 10:00–17:00 with quiet post-Christmas streets." }
      ]
    },
    {
      id: "easy-direct",
      name: "Plan C: Effortless Short-Hop & Direct Trains",
      tagline: "Minimal transfers from Hitchin — Cambridge + Ely, St Albans, and Direct Brighton",
      days: [
        { date: "Wed, Dec 23", tripId: "cambridge", title: "Cambridge (+ Optional 15m Hop to Ely Cathedral)", note: "Both sit on the exact same Great Northern line north of Hitchin!" },
        { date: "Thu, Dec 24", tripId: "st-albans", title: "St Albans — Roman Verulamium & Norman Cathedral", note: "Close Hertfordshire neighbor — easy Christmas Eve half-day without worrying about late trains." },
        { date: "Fri, Dec 25", tripId: "hitchin-rest", title: "Christmas Day Rest & Local Hitchin Stroll", note: "Recharge completely with zero transit." },
        { date: "Sat, Dec 26", tripId: "hitchin-rest", title: "Boxing Day Barton Hills Winter Trail", note: "Scenic Chiltern ridge walk + warm tea or country pub." },
        { date: "Sun, Dec 27", tripId: "brighton", title: "Brighton — Direct Thameslink to the Sea", note: "Royal Pavilion reopens 10:00–17:15; easy direct Sunday ride straight back to Hitchin." }
      ]
    }
  ],
  dayTrips: [
    {
      id: "cambridge",
      number: 1,
      name: "Cambridge — Hidden Museums & Winter Canals",
      badge: "35 Min Direct from Hitchin!",
      color: "#0F766E",
      colorSoft: "rgba(15, 118, 110, 0.12)",
      coords: [52.2053, 0.1218],
      routeCoords: [
        [51.9532, -0.2646],
        [51.992, -0.18],
        [52.047, -0.02],
        [52.1942, 0.1376],
        [52.2053, 0.1218]
      ],
      mode: "rail",
      transitSummary: "Direct Great Northern train (0 changes!)",
      oneWayMinutes: 35,
      oneWayLabel: "35 min direct",
      returnGbp: 14,
      railcardEligible: true,
      bestDates: ["dec23", "dec27"],
      openSummary: "Open Dec 23 & Dec 27 (Fitzwilliam closed Dec 24–26)",
      photos: ["cambridge"],
      summary:
        "The single easiest world-class day trip from Hitchin — just 35 minutes on a direct Great Northern train. Skip generic guided tours and focus on Cambridge's extraordinary free university museums, hidden house-galleries, and misty winter walks along The Backs.",
      holidayNote:
        "Fitzwilliam Museum is CLOSED Dec 24–26 (open Dec 23, and reopens Sun Dec 27 12:00–17:00). You can still walk the historic colleges & Backs on Dec 24 morning, though Dec 23 or Dec 27 is far better for museums.",
      gems: [
        { title: "The Fitzwilliam Museum (Free)", detail: "Palatial neoclassical museum with Turner watercolors, Egyptian sarcophagi, Renaissance masters & illuminated manuscripts." },
        { title: "Kettle's Yard (Hidden Gem)", detail: "Intimate 1950s modernist home filled with natural light, pebbles, sculptures, and quiet contemporary art — feels like visiting an artist's house." },
        { title: "Scott Polar Research Institute / Museum of Archaeology", detail: "Fascinating small museums with Captain Scott's Antarctic expedition relics and world ethnographic treasures (free!)." },
        { title: "The Backs, Corpus Clock & The Eagle Pub", detail: "Stroll along the River Cam past King's College Chapel, spot the mechanical Chronophage clock, and grab lunch at The Eagle (where Crick & Watson announced DNA's structure)." }
      ],
      bookingLinks: [
        { label: "Great Northern (Hitchin ↔ Cambridge)", url: "https://www.greatnorthernrail.com" },
        { label: "University of Cambridge Museums (Fitzwilliam & More)", url: "https://www.museums.cam.ac.uk/" },
        { label: "Kettle's Yard House & Gallery", url: "https://www.kettlesyard.cam.ac.uk/" }
      ]
    },
    {
      id: "oxford",
      number: 2,
      name: "Oxford — Cabinet of Curiosities & Dreaming Spires",
      badge: "Top Museum Lovers' Day Trip",
      color: "#1D4ED8",
      colorSoft: "rgba(29, 78, 216, 0.12)",
      coords: [51.752, -1.2577],
      routeCoords: [
        [51.9532, -0.2646],
        [51.9018, -0.207],
        [51.5203, -0.1053],
        [51.5154, -0.1755],
        [51.458, -0.971],
        [51.752, -1.2577]
      ],
      mode: "rail",
      transitSummary: "Thameslink → Farringdon → Elizabeth Line → Paddington → GWR",
      oneWayMinutes: 115,
      oneWayLabel: "~1h 55m (2 smooth changes)",
      returnGbp: 46,
      railcardEligible: true,
      bestDates: ["dec23", "dec27"],
      openSummary: "Open Dec 23 & Dec 27 (Ashmolean & Pitt Rivers closed Dec 24–26)",
      photos: ["oxford", "pitt_rivers"],
      summary:
        "Home to two of Britain's most unforgettable free museums — the Ashmolean and the atmospheric Victorian Pitt Rivers Museum — plus Einstein's blackboard, tucked-away medieval taverns, and golden stone lanes around Radcliffe Square.",
      holidayNote:
        "CRITICAL: Both the Ashmolean and Pitt Rivers Museum are CLOSED Dec 24, 25, and 26! Definitely schedule Oxford for Wed Dec 23 or Sun Dec 27 (both open 10:00–17:00).",
      gems: [
        { title: "Pitt Rivers Museum (Ultimate Hidden Gem — Free)", detail: "Walk through the towering dinosaur skeletons of Oxford's Natural History Museum to discover a dimly lit Victorian labyrinth of 500,000 objects arranged by type (masks, amulets, musical instruments, boats)." },
        { title: "Ashmolean Museum (Free)", detail: "Britain's oldest public museum (1683) — Guy Fawkes's lantern, Alfred Jewel, Minoan artifacts & rooftop café." },
        { title: "History of Science Museum (Free)", detail: "Tiny historic gallery on Broad Street housing the actual chalkboard Albert Einstein wrote on during his 1931 Oxford lecture." },
        { title: "Radcliffe Square, Covered Market & Turf Tavern", detail: "Admire the Radcliffe Camera & Bridge of Sighs, warm up with pies/coffee in the 1774 Covered Market, and find the hidden 14th-century Turf Tavern down St Helen's Passage." }
      ],
      bookingLinks: [
        { label: "National Rail / GWR (Hitchin ↔ Oxford)", url: "https://www.nationalrail.co.uk" },
        { label: "Ashmolean Museum", url: "https://www.ashmolean.org" },
        { label: "Pitt Rivers Museum", url: "https://www.prm.ox.ac.uk" },
        { label: "History of Science Museum (Einstein's Board)", url: "https://www.hsm.ox.ac.uk/" }
      ]
    },
    {
      id: "brighton",
      number: 3,
      name: "Brighton — Royal Pavilion, Lanes & Winter Coast",
      badge: "Direct Thameslink • Open Dec 24!",
      color: "#B45309",
      colorSoft: "rgba(180, 83, 9, 0.12)",
      coords: [50.8225, -0.1372],
      routeCoords: [
        [51.9532, -0.2646],
        [51.9018, -0.207],
        [51.5319, -0.1263],
        [51.505, -0.086],
        [51.156, -0.161],
        [50.8225, -0.1372]
      ],
      mode: "rail",
      transitSummary: "DIRECT Thameslink train straight through London (0 changes!)",
      oneWayMinutes: 112,
      oneWayLabel: "1h 52m direct!",
      returnGbp: 32,
      railcardEligible: true,
      bestDates: ["dec23", "dec24", "dec27"],
      openSummary: "Open Dec 23, Dec 24 (Pavilion till 14:30) & Dec 27",
      photos: ["brighton"],
      summary:
        "You don't even have to change trains — a single direct Thameslink service takes you straight from Hitchin to Brighton's seafront! Ideal for Christmas Eve morning too because the jaw-dropping Royal Pavilion stays open until 14:30 on Dec 24.",
      holidayNote:
        "Royal Pavilion is open Dec 23, Dec 24 (early close 14:30 — perfect Christmas Eve trip if you catch a direct train back to Hitchin by 17:30!), and reopens Dec 27 (10:00–17:15). Closed Dec 25–26.",
      gems: [
        { title: "The Royal Pavilion", detail: "King George IV's astonishing Indian-domed seaside pleasure palace with dragon chandeliers and sumptuous Regency interiors (festively decorated in December!)." },
        { title: "Brighton Museum & Art Gallery (Next Door)", detail: "Quirky 20th-century design, Surrealist Dali sofa, and Sussex coastal history inside the Pavilion Gardens." },
        { title: "The Lanes & North Laine", detail: "Maze of narrow historic twittens packed with antique jewelers, vintage vinyl stores, cozy bakeries & independent bookshops." },
        { title: "Winter Seafront, West Pier Silhouette & Undercliff Walk", detail: "Crisp Channel sea air, dramatic ruined West Pier silhouette at golden hour, and fish & chips by the shingle beach." }
      ],
      bookingLinks: [
        { label: "Thameslink Direct (Hitchin ↔ Brighton)", url: "https://www.thameslinkrailway.com" },
        { label: "Brighton Royal Pavilion Tickets", url: "https://brightonmuseums.org.uk" }
      ]
    },
    {
      id: "winchester",
      number: 4,
      name: "Winchester — Ancient Capital & Medieval Gems",
      badge: "King Arthur & Jane Austen",
      color: "#7C3AED",
      colorSoft: "rgba(124, 58, 237, 0.12)",
      coords: [51.0632, -1.308],
      routeCoords: [
        [51.9532, -0.2646],
        [51.9018, -0.207],
        [51.5319, -0.1263],
        [51.5031, -0.1132],
        [51.262, -1.087],
        [51.0632, -1.308]
      ],
      mode: "rail",
      transitSummary: "Thameslink → St Pancras → Tube → Waterloo → SWR fast train",
      oneWayMinutes: 125,
      oneWayLabel: "~2h 05m (via Waterloo)",
      returnGbp: 54,
      railcardEligible: true,
      bestDates: ["dec23", "dec27"],
      openSummary: "Best on Dec 23 & Dec 27 (Dec 24 services only; market ends Dec 22)",
      photos: ["winchester"],
      summary:
        "England's ancient Saxon capital is one of the country's most atmospheric walkable cathedral cities — packed with medieval halls, a working historic watermill, chalk-stream footpaths, and Jane Austen heritage.",
      holidayNote:
        "Note: The outdoor Winchester Cathedral Christmas Market wraps up on Dec 22, and Dec 24 is restricted for Christmas Eve services. Visit on Wed Dec 23 or Sun Dec 27 for full Cathedral & Great Hall sightseeing.",
      gems: [
        { title: "Winchester Cathedral & 12th-Century Bible", detail: "Europe's longest Gothic cathedral nave, medieval crypt (often magically flooded in winter reflecting Antony Gormley's statue!), and Jane Austen's memorial." },
        { title: "The Great Hall & King Arthur's Round Table", detail: "13th-century castle hall displaying a massive painted medieval wooden Round Table hanging on the wall since Tudor times." },
        { title: "Winchester City Mill (Hidden Gem)", detail: "Working 18th-century National Trust watermill spanning the rushing River Itchen right at the foot of High Street (watch for otters!)." },
        { title: "Water Meadows Walk to Hospital of St Cross", detail: "Peaceful 20-minute riverside footpath to England's oldest surviving medieval almshouse (1136), where travelers can still request the historic 'Wayfarer's Dole' of bread & ale." }
      ],
      bookingLinks: [
        { label: "National Rail / SWR (Hitchin ↔ Winchester)", url: "https://www.nationalrail.co.uk" },
        { label: "Winchester Cathedral Visiting Info", url: "https://www.winchester-cathedral.org.uk" },
        { label: "Winchester City Mill (National Trust)", url: "https://www.nationaltrust.org.uk/visit/hampshire/winchester-city-mill" }
      ]
    },
    {
      id: "greenwich-london",
      number: 5,
      name: "Greenwich & London's Hidden Museums",
      badge: "Painted Hall Open Dec 24 & 26!",
      color: "#0284C7",
      colorSoft: "rgba(2, 132, 199, 0.12)",
      coords: [51.4826, -0.0077],
      routeCoords: [
        [51.9532, -0.2646],
        [51.9018, -0.207],
        [51.5319, -0.1263],
        [51.505, -0.086],
        [51.4826, -0.0077]
      ],
      mode: "rail",
      transitSummary: "Direct Thameslink to London Bridge (45m) + Uber Boat / Southeastern (15m)",
      oneWayMinutes: 65,
      oneWayLabel: "~1h 05m (1 easy hop)",
      returnGbp: 22,
      railcardEligible: true,
      bestDates: ["dec23", "dec24", "dec27"],
      openSummary: "Painted Hall open Dec 23, 24, 26 & 27! (No Hitchin train Dec 26)",
      photos: ["greenwich", "stpancras"],
      summary:
        "Skip crowded Oxford Street and ride direct Thameslink straight from Hitchin to London Bridge, then glide down the Thames by riverboat to Royal Greenwich — pairing Britain's 'Sistine Chapel' with intimate hidden museums near King's Cross/Bloomsbury.",
      holidayNote:
        "Greenwich's Painted Hall stays OPEN on Christmas Eve (Dec 24) and even Boxing Day (Dec 26) — making it an outstanding Dec 24 trip (catch a Thameslink home from London Bridge before 18:30).",
      gems: [
        { title: "The Painted Hall (Old Royal Naval College)", detail: "Jaw-dropping Baroque ceiling frescoes nicknamed 'Britain's Sistine Chapel', plus complimentary multimedia guides & riverside courtyards." },
        { title: "Queen's House (Free) & Royal Observatory", detail: "See the iconic geometric Tulip Stairs & Armada portrait for free, then climb Greenwich Park hill to stand on the Prime Meridian overlooking the London skyline." },
        { title: "Greenwich Foot Tunnel (Hidden Gem)", detail: "Walk right underneath the River Thames through a tiled Victorian cast-iron tunnel (1902) for classic Isle of Dogs river views." },
        { title: "Bonus Near St Pancras: Sir John Soane's Museum / Wellcome Collection", detail: "Right near your Hitchin return train! Sir John Soane's eccentric candlelit town-house museum (free, open Dec 23) or the British Library Treasures Gallery (Magna Carta, Beatles lyrics, da Vinci notebooks)." }
      ],
      bookingLinks: [
        { label: "Thameslink (Hitchin ↔ London Bridge)", url: "https://www.thameslinkrailway.com" },
        { label: "Old Royal Naval College / Painted Hall", url: "https://ornc.org" },
        { label: "Royal Museums Greenwich (Queen's House & Observatory)", url: "https://www.rmg.co.uk/" },
        { label: "Sir John Soane's Museum (Near St Pancras)", url: "https://www.soane.org/" }
      ]
    },
    {
      id: "ely",
      number: 6,
      name: "Ely Cathedral ('Ship of the Fens') & Stained Glass",
      badge: "55 Min • Peaceful Fenland Gem",
      color: "#9F1239",
      colorSoft: "rgba(159, 18, 57, 0.12)",
      coords: [52.3995, 0.2624],
      routeCoords: [
        [51.9532, -0.2646],
        [52.1942, 0.1376],
        [52.3995, 0.2624]
      ],
      mode: "rail",
      transitSummary: "Great Northern to Cambridge (35m) + 15m cross-platform train to Ely",
      oneWayMinutes: 55,
      oneWayLabel: "~55 min (via Cambridge)",
      returnGbp: 18,
      railcardEligible: true,
      bestDates: ["dec23", "dec24", "dec27"],
      openSummary: "Open Dec 23, Dec 24 (Christmas Eve Carols!) & Dec 27",
      photos: ["ely"],
      summary:
        "Rising dramatically above flat misty Fenland just 15 minutes past Cambridge, tiny Ely is one of England's greatest uncrowded hidden gems — combining an awe-inspiring medieval Octagon Tower, the UK's only Stained Glass Museum, and peaceful riverside antique shops.",
      holidayNote:
        "Can easily be combined with Cambridge on Dec 23 or Dec 27, or visited solo on Christmas Eve morning (Dec 24) for a serene winter walk and cathedral carols.",
      gems: [
        { title: "Ely Cathedral & Medieval Octagon Tower", detail: "The unique 14th-century wooden lantern tower suspended above the nave is one of medieval Europe's architectural wonders." },
        { title: "The Stained Glass Museum (Hidden Gem)", detail: "Tucked high upstairs in the Cathedral's south triforium — the UK's only museum dedicated to stained glass from the 13th century to today." },
        { title: "Oliver Cromwell's House & Waterside Antiques", detail: "Historic timber-framed home plus the Waterside Antiques Centre and cozy tearooms along the River Great Ouse." }
      ],
      bookingLinks: [
        { label: "Great Northern (Hitchin ↔ Ely)", url: "https://www.greatnorthernrail.com" },
        { label: "Ely Cathedral Visitor Info", url: "https://www.elycathedral.org" },
        { label: "The Stained Glass Museum", url: "https://www.stainedglassmuseum.com/" }
      ]
    },
    {
      id: "st-albans",
      number: 7,
      name: "St Albans — Roman Ruins & Norman Cathedral",
      badge: "Hertfordshire Neighbor • Half-Day Gem",
      color: "#0D9488",
      colorSoft: "rgba(13, 148, 136, 0.12)",
      coords: [51.7506, -0.3422],
      routeCoords: [
        [51.9532, -0.2646],
        [51.855, -0.295],
        [51.7506, -0.3422]
      ],
      mode: "bus",
      transitSummary: "Local bus / short taxi across Hertfordshire (~35–45m; avoids London!)",
      oneWayMinutes: 40,
      oneWayLabel: "~35–45 min local hop",
      returnGbp: 12,
      railcardEligible: false,
      bestDates: ["dec23", "dec24", "dec27"],
      openSummary: "Great on Dec 23, Dec 24 morning & Dec 27",
      photos: ["st_albans"],
      summary:
        "Just 15 miles southwest of Hitchin, St Albans was once Verulamium — the third-largest city in Roman Britain. Today it pairs an astonishing Norman cathedral built from recycled Roman tiles with mosaic ruins, a 1405 belfry clock tower, and one of England's oldest pubs.",
      holidayNote:
        "Ideal stress-free Christmas Eve (Dec 24) morning outing because it's so close to Hitchin — no risk of getting stranded by early evening London train shutdowns.",
      gems: [
        { title: "St Albans Cathedral (Free Entry)", detail: "Home to the longest cathedral nave in England, medieval wall paintings revealed by light projection, and a tower constructed from Roman bricks." },
        { title: "Verulamium Museum & Roman Mosaic Hypocaust", detail: "Walk through Verulamium Park past surviving Roman city walls to see intact underfloor-heated Roman mosaics in situ." },
        { title: "Ye Olde Fighting Cocks & 1405 Clock Tower", detail: "Warm up beside the fire at an octagonal historic tavern claiming roots to 793 AD, then browse George Street's independent boutiques." }
      ],
      bookingLinks: [
        { label: "St Albans Cathedral Visiting", url: "https://www.stalbanscathedral.org" },
        { label: "Verulamium Roman Museum", url: "https://www.stalbansmuseums.org.uk/visit/verulamium-museum" },
        { label: "National Rail (Alternative via Harpenden)", url: "https://www.nationalrail.co.uk" }
      ]
    },
    {
      id: "hitchin-rest",
      number: 8,
      name: "Christmas Day (Dec 25) & Boxing Day (Dec 26) — Hitchin & Chiltern Gems",
      badge: "Zero Trains Required • Built for Dec 25–26",
      color: "#059669",
      colorSoft: "rgba(5, 150, 105, 0.12)",
      coords: [51.9615, -0.367],
      routeCoords: [
        [51.9532, -0.2646],
        [51.951, -0.295],
        [51.9615, -0.367]
      ],
      mode: "walk",
      transitSummary: "Walk straight from Hitchin (or 10-min local taxi — £0 train needed!)",
      oneWayMinutes: 15,
      oneWayLabel: "Walk / 10m local",
      returnGbp: 0,
      railcardEligible: false,
      bestDates: ["dec25", "dec26"],
      openSummary: "100% Open Outdoors on Dec 25 & Dec 26 (No UK trains needed)",
      photos: ["hitchin", "barton_hills"],
      summary:
        "Because Great Northern and Thameslink run ZERO trains through Hitchin on both Christmas Day (Dec 25) and Boxing Day (Dec 26), embracing slow local exploration and rest is the smartest move — and Hitchin sits right on the edge of the gorgeous Chiltern Hills.",
      holidayNote:
        "If you want a traditional pub lunch on Dec 25 or Dec 26, book a table in Hitchin or nearby Pirton/Offley ASAP (they sell out by mid-December). Otherwise stock up on festive groceries on Dec 23/24 and enjoy zero-stress winter walks!",
      gems: [
        { title: "Oughtonhead Common Nature Reserve (Walk from Hitchin)", detail: "Peaceful winter trail beside crystal-clear chalk springs, wooden boardwalks, grazing longhorn cattle & birdlife right on Hitchin's western edge." },
        { title: "Barton Hills National Nature Reserve (10m Drive / Trail)", detail: "Dramatic amphitheater of steep Chiltern chalk downs and ancient beech woods with sweeping winter views across Bedfordshire & Hertfordshire." },
        { title: "Hitchin Historic Old Town & St Mary's Church", detail: "Quiet timber-framed Market Place, River Hiz footbridges, Sun Street & Christmas morning carol services at St Mary's (Hertfordshire's largest parish church)." },
        { title: "Letchworth Garden City Greenway (Boxing Day Walk)", detail: "Pick any gentle 3–5 mile stretch of the world's first Garden City circular greenbelt loop right next door to Hitchin." }
      ],
      bookingLinks: [
        { label: "National Rail Christmas Timetable Check", url: "https://www.nationalrail.co.uk" }
      ]
    }
  ]
};
