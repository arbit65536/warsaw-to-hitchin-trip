# Warsaw → Hitchin (UK): December 2026 Public Transport & Ferry Atlas

An interactive local dashboard visualizing **eleven car-free public-transport routes** (EuroCity/ICE/TER trains, long-distance coaches, and foot-passenger/coach sea ferries) from Warsaw to **Hitchin, Hertfordshire (UK)** around December 20–22, 2026 — plotted on 100% free, zero-API-key **Esri World Street / OpenStreetMap / Esri World Topo / OpenTopoMap** Europe & UK maps with major reference cities, avoiding overnight stays in Paris, Amsterdam, Berlin, and Frankfurt.

## Launch Locally

```bash
cd /Users/sachinpurohit/.gemini/antigravity/scratch/warsaw-to-london-roadtrip
./start.sh
```

Or run directly with Python:

```bash
cd /Users/sachinpurohit/.gemini/antigravity/scratch/warsaw-to-london-roadtrip
python3 -m http.server 8080
```

Then open **http://localhost:8080** in your browser.

## Included Public-Transport Options (All Ending at Hitchin Station)
1. **Option 1 — "Dutchflyer" Rail & Sail North Sea Sleeper:** Trains Warsaw → Rotterdam → Delft dinner → RET Metro B → Hook of Holland–Harwich Stena Line Cabin → Greater Anglia to Cambridge → Great Northern to Hitchin (~€337, 2D/1N, arrives ~09:55 GMT; **skips London completely**).
2. **Option 2 — Bruges Winter Glow & White Cliffs Ferry:** Overnight FlixBus Warsaw → Bruges (1 hotel night) → train to Calais-Ville → FREE Balad'in shuttle → P&O Ferry → Bus 66 → HS1 to St Pancras → 33-min Thameslink to Hitchin (~€316, 3D/2N).
3. **Option 3 — All-Rail Harz Mountains, Ghent & Channel Ferry:** 100% Trains Warsaw → Goslar (N1) → Ghent (N2) → Calais-Ville → P&O Ferry → HS1 to St Pancras → 33-min Thameslink to Hitchin (~€514, 3D/2N).
4. **Option 4 — Direct Coach-on-Ferry Express:** Direct Sindbad / FlixBus coach from Warszawa Zachodnia riding onto the Calais–Dover ferry → Victoria → Victoria Line Tube → King's Cross St Pancras → 33-min train to Hitchin (~€170, 2D/1N).
5. **Option 5 — Vieux-Lille Christmas Market & Channel Ferry:** Overnight FlixBus Warsaw → Lille (*Marché de Noël* + Vieux-Lille hotel) → direct 1h 15m TER to Calais-Ville → P&O Ferry → HS1 to St Pancras → 33-min Thameslink to Hitchin (~€322, 3D/2N; plus 1h 22m Eurostar backup from Lille Europe).
6. **Option 6 — Bremen, Utrecht Canals & North Sea Sleeper:** 100% Trains Warsaw → Bremen (N1) → Utrecht canals → RET Metro B → Stena Line Cabin → Harwich → Cambridge → Great Northern to Hitchin (~€461, 3D/2N, arrives ~09:55 GMT; **skips London completely**).
7. **Option 7 — Münster Arcades, Antwerp & Channel Ferry:** 100% Trains Warsaw → Münster (N1) → Antwerp (N2) → Calais-Ville → P&O Ferry → HS1 to St Pancras → 33-min Thameslink to Hitchin (~€500, 3D/2N).
8. **Option 8 — Aachen Cathedral, Maastricht & Channel Ferry:** 100% Trains Warsaw → Aachen (N1) → 50-min hop to Maastricht (N2) → Calais-Ville → P&O Ferry → HS1 to St Pancras → 33-min Thameslink to Hitchin (~€485, 3D/2N).
9. **Option 9 — Erfurt Medieval Bridge, Arras & Channel Ferry:** Southern rail corridor via Wrocław (skips Berlin!) → Erfurt (N1) → Arras (N2) → direct TER to Calais-Ville → P&O Ferry → HS1 to St Pancras → 33-min Thameslink to Hitchin (~€506, 3D/2N).
10. **Option 10 — Normandy Rouen & Dieppe–Newhaven Ferry:** Overnight FlixBus Warsaw → Rouen (N2) → 45-min TER to Dieppe → DFDS 4h Foot Ferry → Southern Rail to Victoria → Tube → St Pancras → 33-min train to Hitchin (~€340, 3D/2N).
11. **Option 11 — UK-Side Overnight in Medieval Canterbury:** Overnight FlixBus Warsaw → Lille → afternoon TER + P&O evening ferry → sleep in Canterbury (N2) → morning HS1 to St Pancras → 33-min Thameslink to Hitchin (~€335, 3D/2N, arrives ~10:40 GMT).

## Phase 2: What to Do from Hitchin (Dec 23–27, 2026) — `hitchin-phase2.html`

Accessible directly from the top navigation bar on `index.html`, Phase 2 plans car-free day trips around Hitchin and London after resting on Dec 22 — specifically designed around **Christmas Eve early trains (~20:00)** and **zero Great Northern / Thameslink trains through Hitchin on Dec 25 & Dec 26**:

- **8 Curated Destinations:** Cambridge (35m direct), Oxford (Ashmolean & Pitt Rivers), Brighton (1h 52m direct Thameslink, Royal Pavilion open Dec 24 till 14:30), Winchester (Cathedral, Round Table & City Mill), Greenwich & London Hidden Museums (Painted Hall open Dec 24 & 26), Ely Cathedral & Stained Glass Museum, St Albans (Roman Verulamium & Norman Cathedral), and Train-Free Christmas/Boxing Day Hitchin & Chiltern Walks.
- **Interactive Features:** Dec 23–27 Holiday Rail & Museum Calendar filter strip, live GBP/EUR/PLN + UK Railcard (-33%) fare toggle, zero-API-key Leaflet map with clickable lines and route-time popups, 3 ready-made Dec 23–27 mix-and-match itineraries, local photo previews with lightbox, and verified official booking/museum links.
