/* Warsaw -> Hitchin (UK) December 22–24, 2026 Public Transport Dataset (Updated Mon Dec 21 Evening for Tue Dec 22 Morning Departures) */
const TRIP_DATA = {
  "meta": {
    "origin": "Warsaw, Poland",
    "destination": "Hitchin, Hertfordshire (UK)",
    "targetArrival": "2026-12-24",
    "createdOn": "2026-12-21",
    "updatedLabel": "Mon Dec 21, 2026 (19:30 CET) — Tue Dec 22 Morning Schedule"
  },
  "exchangeRates": {
    "EUR": {
      "symbol": "€",
      "rate": 1
    },
    "PLN": {
      "symbol": "zł",
      "rate": 4.28
    },
    "GBP": {
      "symbol": "£",
      "rate": 0.84
    }
  },
  "bookingTiers": {
    "lateSaver": {
      "label": "Remaining Promo / Saver (-12%)",
      "multiplier": 0.88
    },
    "lastMinute": {
      "label": "Tomorrow Dec 22 Peak (Base)",
      "multiplier": 1
    },
    "walkUpFlex": {
      "label": "Walk-Up Flexpreis / Peak (+20%)",
      "multiplier": 1.2
    }
  },
  "excludedCities": [
    {
      "name": "Berlin",
      "coords": [
        52.52,
        13.405
      ],
      "note": "Quick train transfer at Berlin Hbf or coach bypass — no overnight stay"
    },
    {
      "name": "Frankfurt",
      "coords": [
        50.1109,
        8.6821
      ],
      "note": "Well south of northern & central corridors — skipped"
    },
    {
      "name": "Amsterdam",
      "coords": [
        52.3676,
        4.9041
      ],
      "note": "Bypassed via Rotterdam / Delft — no overnight stay"
    },
    {
      "name": "Paris",
      "coords": [
        48.8566,
        2.3522
      ],
      "note": "Skipped completely — coastal Channel crossings only"
    }
  ],
  "majorCities": [
    {
      "name": "Warsaw",
      "country": "PL",
      "coords": [
        52.2297,
        21.0122
      ]
    },
    {
      "name": "Poznań",
      "country": "PL",
      "coords": [
        52.4064,
        16.9252
      ]
    },
    {
      "name": "Wrocław",
      "country": "PL",
      "coords": [
        51.1079,
        17.0385
      ]
    },
    {
      "name": "Kraków",
      "country": "PL",
      "coords": [
        50.0647,
        19.945
      ]
    },
    {
      "name": "Gdańsk",
      "country": "PL",
      "coords": [
        54.352,
        18.6466
      ]
    },
    {
      "name": "Hamburg",
      "country": "DE",
      "coords": [
        53.5511,
        9.9937
      ]
    },
    {
      "name": "Hannover",
      "country": "DE",
      "coords": [
        52.3759,
        9.732
      ]
    },
    {
      "name": "Cologne",
      "country": "DE",
      "coords": [
        50.9375,
        6.9603
      ]
    },
    {
      "name": "Dresden",
      "country": "DE",
      "coords": [
        51.0504,
        13.7373
      ]
    },
    {
      "name": "Munich",
      "country": "DE",
      "coords": [
        48.1351,
        11.582
      ]
    },
    {
      "name": "Prague",
      "country": "CZ",
      "coords": [
        50.0755,
        14.4378
      ]
    },
    {
      "name": "Rotterdam",
      "country": "NL",
      "coords": [
        51.9244,
        4.4777
      ]
    },
    {
      "name": "Utrecht",
      "country": "NL",
      "coords": [
        52.0907,
        5.1214
      ]
    },
    {
      "name": "Antwerp",
      "country": "BE",
      "coords": [
        51.2194,
        4.4025
      ]
    },
    {
      "name": "Brussels",
      "country": "BE",
      "coords": [
        50.8503,
        4.3517
      ]
    },
    {
      "name": "Luxembourg",
      "country": "LU",
      "coords": [
        49.6116,
        6.1319
      ]
    },
    {
      "name": "Lille",
      "country": "FR",
      "coords": [
        50.6292,
        3.0573
      ]
    },
    {
      "name": "Calais",
      "country": "FR",
      "coords": [
        50.9513,
        1.8587
      ]
    },
    {
      "name": "Reims",
      "country": "FR",
      "coords": [
        49.2583,
        4.0317
      ]
    },
    {
      "name": "Rouen",
      "country": "FR",
      "coords": [
        49.4432,
        1.0999
      ]
    },
    {
      "name": "London",
      "country": "UK",
      "coords": [
        51.5074,
        -0.1278
      ]
    },
    {
      "name": "Hitchin",
      "country": "UK",
      "coords": [
        51.9532,
        -0.2646
      ]
    },
    {
      "name": "Dover",
      "country": "UK",
      "coords": [
        51.1279,
        1.3134
      ]
    },
    {
      "name": "Dieppe",
      "country": "FR",
      "coords": [
        49.922,
        1.0775
      ]
    },
    {
      "name": "Newhaven",
      "country": "UK",
      "coords": [
        50.7939,
        0.0507
      ]
    },
    {
      "name": "Canterbury",
      "country": "UK",
      "coords": [
        51.2802,
        1.0789
      ]
    },
    {
      "name": "Bremen",
      "country": "DE",
      "coords": [
        53.0793,
        8.8017
      ]
    },
    {
      "name": "Münster",
      "country": "DE",
      "coords": [
        51.9607,
        7.6261
      ]
    },
    {
      "name": "Aachen",
      "country": "DE",
      "coords": [
        50.7753,
        6.0839
      ]
    },
    {
      "name": "Maastricht",
      "country": "NL",
      "coords": [
        50.8514,
        5.691
      ]
    },
    {
      "name": "Erfurt",
      "country": "DE",
      "coords": [
        50.9848,
        11.0299
      ]
    },
    {
      "name": "Arras",
      "country": "FR",
      "coords": [
        50.291,
        2.7775
      ]
    },
    {
      "name": "Brighton",
      "country": "UK",
      "coords": [
        50.8225,
        -0.1372
      ]
    },
    {
      "name": "Oxford",
      "country": "UK",
      "coords": [
        51.752,
        -1.2577
      ]
    },
    {
      "name": "Cambridge",
      "country": "UK",
      "coords": [
        52.2053,
        0.1218
      ]
    },
    {
      "name": "Birmingham",
      "country": "UK",
      "coords": [
        52.4862,
        -1.8904
      ]
    },
    {
      "name": "Manchester",
      "country": "UK",
      "coords": [
        53.4808,
        -2.2426
      ]
    },
    {
      "name": "Bristol",
      "country": "UK",
      "coords": [
        51.4545,
        -2.5879
      ]
    },
    {
      "name": "Edinburgh",
      "country": "UK",
      "coords": [
        55.9533,
        -3.1883
      ]
    },
    {
      "name": "Newcastle",
      "country": "UK",
      "coords": [
        54.9783,
        -1.6178
      ]
    },
    {
      "name": "Hull",
      "country": "UK",
      "coords": [
        53.7676,
        -0.3274
      ]
    }
  ],
  "routes": [
    {
      "id": "dutchflyer-sleeper",
      "number": 1,
      "tags": [
        "rail",
        "sleeper",
        "tomorrow-best"
      ],
      "name": "\"Dutchflyer\" Rail & Sail North Sea Sleeper",
      "badge": "Top Tomorrow AM Pick • Wed 09:55",
      "color": "#1D4ED8",
      "colorSoft": "rgba(29, 78, 216, 0.12)",
      "modesSummary": "PKP/DB Trains • RET Metro B • Stena Ferry • Greater Anglia → Great Northern",
      "transfersSummary": "3 rail/metro changes + 1 sea cabin (bypasses London!)",
      "daysCount": 2,
      "nightsCount": 1,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "04:58 CET (EC 248)",
      "overnightSummary": "Stena Line Private Cabin + Delft Dinner",
      "ferryOperator": "Hook of Holland → Harwich (Stena Line Overnight)",
      "ferrySummary": "8h 30m North Sea sleeper ferry",
      "transitHours": 14.9,
      "ferryHours": 10.2,
      "restHours": 3.9,
      "totalDoorToDoorHours": 29,
      "arrivalStation": "Hitchin Station (via Cambridge)",
      "arrivalTimeLabel": "~09:55 GMT",
      "arrivalDayOffset": 1,
      "stenaBaseRailSail": 105,
      "stenaCabinCost": 90,
      "baseCosts": {
        "continental": 180,
        "seaFerry": 195,
        "ukLocal": 22,
        "hotels": 0,
        "food": 60
      },
      "costRange": [
        390,
        540
      ],
      "ratings": {
        "scenic": 4,
        "comfort": 5,
        "budget": 4
      },
      "summary": "Top pick for leaving tomorrow morning (Tue Dec 22) and reaching Hitchin by Wed Dec 23 at ~09:55 GMT while skipping London completely! Catch EC 248 (04:58 CET) or EC 246 (06:58 CET) from Warszawa Centralna via Berlin to Rotterdam, dine in Delft, sleep in a Stena Line North Sea cabin (22:00 sailing), and ride Greater Anglia + Great Northern via Cambridge straight into Hitchin.",
      "pros": [
        "Bypasses London completely — Harwich → Cambridge is included in Dutchflyer + just ~€12 to Hitchin",
        "Arrives Hitchin Station at ~09:55 GMT on Dec 22 with the entire day ahead",
        "RET Metro Line B stops directly at Hoek van Holland Haven ferry terminal — zero port taxis needed",
        "Private en-suite cabin eliminates a hotel night (€0 hotel cost)"
      ],
      "cons": [
        "Full ~12h 20m daytime train ride from Warsaw to Rotterdam/Delft on Day 1",
        "Stena Line overnight cabins must be booked early — solo/double cabins sell out before Christmas"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "04:58 CET EuroCity EC 248 (or 06:58 EC 246 skipping Delft dinner) toward Berlin Hbf."
        },
        {
          "name": "Berlin Hbf (Transfer)",
          "country": "Germany",
          "coords": [
            52.5251,
            13.3694
          ],
          "role": "Platform Change",
          "note": "10:07 CET arrival (EC 248); quick platform change onto westbound ICE/IC toward the Netherlands."
        },
        {
          "name": "Delft (Dinner Stroll)",
          "country": "Netherlands",
          "coords": [
            52.0067,
            4.3563
          ],
          "role": "Scenic Stop",
          "note": "Arrive ~18:48 Rotterdam / 19:05 Delft on EC 248; quick canal-side dinner before RET Metro B."
        },
        {
          "name": "Hoek van Holland Haven",
          "country": "Netherlands",
          "coords": [
            51.9746,
            4.1292
          ],
          "role": "Ferry Terminal",
          "note": "RET Metro Line B straight to Hoek van Holland Haven; Stena Line sails 22:00 CET Tue Dec 22."
        },
        {
          "name": "Harwich International",
          "country": "United Kingdom",
          "coords": [
            51.9465,
            1.2537
          ],
          "role": "UK Rail & Ferry Port",
          "note": "Dock 06:30 GMT, clear UK border (Passport + UK Visa), step right onto Greater Anglia train."
        },
        {
          "name": "Cambridge (Quick Change)",
          "country": "United Kingdom",
          "coords": [
            52.1942,
            0.1376
          ],
          "role": "UK Rail Hub",
          "note": "Included in Dutchflyer via Ipswich; switch to Great Northern train to Hitchin (~€12)."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Arrive ~09:55 GMT Wed Dec 23 directly in Hitchin on normal full UK rail — London skipped!"
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.34,
            14.55
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.3767,
            9.741
          ],
          [
            52.273,
            8.061
          ],
          [
            52.09,
            5.11
          ],
          [
            51.9244,
            4.4692
          ],
          [
            52.0067,
            4.3563
          ],
          [
            51.9244,
            4.4692
          ],
          [
            51.9746,
            4.1292
          ]
        ],
        [
          [
            51.9465,
            1.2537
          ],
          [
            52.051,
            1.144
          ],
          [
            52.1942,
            0.1376
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            51.9746,
            4.1292
          ],
          [
            51.97,
            2.7
          ],
          [
            51.9465,
            1.2537
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Delft / Rotterdam",
          "mode": "rail",
          "modeLabel": "PKP EC + DB ICE",
          "duration": "13h 50m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.34,
              14.55
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.3767,
              9.741
            ],
            [
              52.273,
              8.061
            ],
            [
              52.09,
              5.11
            ],
            [
              51.9244,
              4.4692
            ],
            [
              52.0067,
              4.3563
            ]
          ]
        },
        {
          "from": "Delft",
          "to": "Hook of Holland",
          "mode": "rail",
          "modeLabel": "NS + RET Metro B",
          "duration": "45m",
          "coords": [
            [
              52.0067,
              4.3563
            ],
            [
              51.9244,
              4.4692
            ],
            [
              51.9746,
              4.1292
            ]
          ]
        },
        {
          "from": "Hook of Holland",
          "to": "Harwich",
          "mode": "sea",
          "modeLabel": "Stena Line Cabin",
          "duration": "8h 30m",
          "coords": [
            [
              51.9746,
              4.1292
            ],
            [
              51.97,
              2.7
            ],
            [
              51.9465,
              1.2537
            ]
          ]
        },
        {
          "from": "Harwich",
          "to": "Cambridge → Hitchin",
          "mode": "rail",
          "modeLabel": "Greater Anglia + Great Northern",
          "duration": "2h 30m",
          "coords": [
            [
              51.9465,
              1.2537
            ],
            [
              52.051,
              1.144
            ],
            [
              52.1942,
              0.1376
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Rotterdam/Delft)",
          "note": "EC/ICE Sparpreis Europa",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "NS Dutch Rail & RET Metro B",
          "note": "Delft & Hoek van Holland Haven",
          "url": "https://www.ret.nl/en"
        },
        {
          "label": "Stena Line Dutchflyer (Ferry + Cabin + Cambridge)",
          "note": "Hook of Holland → Harwich → Cambridge",
          "url": "https://www.stenaline.co.uk/rail-and-sail/to-holland"
        },
        {
          "label": "Great Northern (Cambridge → Hitchin)",
          "note": "35-min direct train (0 booking fee)",
          "url": "https://www.greatnorthernrail.com"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw AM Train → Delft Dinner → Stena Sleeper",
          "offsetDays": 0,
          "transitMeta": "04:58 EC 248 (~13h 50m rail) + RET Metro B",
          "operators": "PKP EC 248 → DB ICE/IC → NS Sprinter / RET Metro B",
          "timeline": [
            {
              "time": "04:58 CET",
              "text": "Depart Warszawa Centralna on EuroCity EC 248 to Berlin Hbf (arr 10:07). Prefer a later start? EC 246 leaves 06:58 (arr Rotterdam 20:48 — skip Delft dinner and take Metro B straight to port)."
            },
            {
              "time": "10:30 CET",
              "text": "Platform change at Berlin Hbf (no stay) onto westbound DB ICE/IC toward Utrecht & Rotterdam (~€180 next-day fare)."
            },
            {
              "time": "18:48 CET",
              "text": "Arrive Rotterdam Centraal; hop 13 min to Delft for a quick candlelit dinner (or eat near Rotterdam Centraal)."
            },
            {
              "time": "20:30 CET",
              "text": "RET Metro Line B straight to Hoek van Holland Haven; check in for Stena Line with Passport, UK Visa & EU TRC."
            },
            {
              "time": "22:00 CET",
              "text": "Sail across the North Sea in your private en-suite cabin (~€195 peak Dutchflyer + cabin). Cabins sold out tonight? Use Option 12 (sleep in Delft + Wed 14:15 daytime ferry)!"
            }
          ],
          "highlight": "Check Stena Line cabin availability FIRST tonight before buying your DB train ticket!"
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Harwich → Cambridge → Hitchin Station",
          "offsetDays": 1,
          "transitMeta": "~2h 30m UK Rail via Cambridge (Full Normal Service)",
          "operators": "Stena Line → Greater Anglia (Cambridge) → Great Northern",
          "timeline": [
            {
              "time": "06:30 GMT",
              "text": "Dock at Harwich International Port and clear UK Border Force (Passport + UK Visa)."
            },
            {
              "time": "07:10 GMT",
              "text": "Board Greater Anglia train from Harwich International toward Cambridge (included in Dutchflyer)."
            },
            {
              "time": "09:15 → 09:55 GMT",
              "text": "Quick change at Cambridge onto direct Great Northern train (~€14) arriving Hitchin Station ~09:55 GMT Wed Dec 23!"
            }
          ],
          "highlight": "Zero Christmas Eve stress — Wed Dec 23 runs full normal UK rail schedules and bypasses London completely."
        }
      ],
      "arrivalHour24": 9.9,
      "dec22Status": {
        "level": "best",
        "badge": "Available Tue AM • Arrives Wed Dec 23",
        "note": "Take EC 248 (04:58) for Delft dinner or EC 246 (06:58) straight to Rotterdam/Metro B. Book Stena cabin tonight — if Tue cabins are sold out, switch to Option 12 (Delft hotel + Wed 14:15 daytime ferry, no cabin needed!)."
      }
    },
    {
      "id": "bruges-foot-ferry",
      "number": 2,
      "tags": [
        "rail",
        "tomorrow-best"
      ],
      "name": "Bruges Winter Glow & White Cliffs Ferry",
      "badge": "Adapted to Tue AM Train • Wed Arrival",
      "color": "#B45309",
      "colorSoft": "rgba(180, 83, 9, 0.12)",
      "modesSummary": "PKP EC 248 • DB ICE • NMBS IC • P&O Foot Ferry • HS1 + Thameslink",
      "transfersSummary": "All-Rail Tue AM → Bruges Hotel → Calais Ferry → Hitchin Wed",
      "daysCount": 2,
      "nightsCount": 1,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "04:58 CET (EC 248)",
      "overnightSummary": "Bruges Boutique Hotel (Tue Night Dec 22)",
      "ferryOperator": "Calais → Dover (P&O Ferries Foot Passenger)",
      "ferrySummary": "1h 30m White Cliffs crossing",
      "transitHours": 18.2,
      "ferryHours": 3.5,
      "restHours": 14.5,
      "totalDoorToDoorHours": 36.2,
      "arrivalStation": "Hitchin Station (via St Pancras)",
      "arrivalTimeLabel": "~16:10 GMT",
      "arrivalDayOffset": 1,
      "baseCosts": {
        "continental": 205,
        "seaFerry": 42,
        "ukLocal": 52,
        "hotels": 130,
        "food": 65
      },
      "costRange": [
        420,
        585
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 4,
        "budget": 3
      },
      "summary": "Adapted for your Tuesday morning departure! Instead of an evening coach, board the 04:58 EC 248 train from Warszawa Centralna via Berlin, Cologne & Brussels to reach medieval Bruges by ~19:00 Tue evening for Winter Glow lights & hotel rest, then cross on Wed Dec 23 via P&O Calais–Dover into Hitchin by ~16:10 GMT.",
      "pros": [
        "Unbeatable scenic-to-cost ratio (~€300 total including a real hotel night in Bruges!)",
        "18+ hours in Bruges for Winter Glow light installations, canals, and Belgian chocolates",
        "Arrives London St Pancras at 15:21 GMT in afternoon daylight via High-Speed 1"
      ],
      "cons": [
        "Includes a 20h 30m overnight FlixBus leg from Warsaw to Bruges",
        "Requires departing Sunday evening Dec 20 to reach London on Tuesday Dec 22"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "04:58 CET EuroCity EC 248 toward Berlin Hbf (replaces old evening bus)."
        },
        {
          "name": "Bruges (Overnight)",
          "country": "Belgium",
          "coords": [
            51.2093,
            3.2247
          ],
          "role": "Scenic Hotel Stop",
          "note": "Arrive ~19:00 CET Tue Dec 22; check into hotel and stroll Winter Glow illuminated canals & Grote Markt."
        },
        {
          "name": "Calais-Ville & Port",
          "country": "France",
          "coords": [
            50.9665,
            1.8693
          ],
          "role": "Foot-Passenger Ferry",
          "note": "FREE Balad'in shuttle (Mon–Sat) from Calais-Ville to P&O Terminal. Check-in closes 90 min prior!"
        },
        {
          "name": "Dover Eastern Docks",
          "country": "United Kingdom",
          "coords": [
            51.1279,
            1.3264
          ],
          "role": "UK Ferry Arrival",
          "note": "Take Stagecoach Bus 66 (~£3) outside the terminal to Dover Priory station."
        },
        {
          "name": "London St Pancras (Transfer)",
          "country": "United Kingdom",
          "coords": [
            51.5319,
            -0.1263
          ],
          "role": "Same-Station Transfer",
          "note": "Southeastern HS1 arrives 15:21 GMT; walk downstairs to Thameslink platforms (zero Tube needed!)."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "33-minute direct Thameslink train from St Pancras arrives ~16:10 GMT."
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.3767,
            9.741
          ],
          [
            50.943,
            6.958
          ],
          [
            50.835,
            4.336
          ],
          [
            51.2093,
            3.2247
          ],
          [
            50.829,
            3.265
          ],
          [
            50.636,
            3.07
          ],
          [
            50.951,
            1.852
          ],
          [
            50.9665,
            1.8693
          ]
        ],
        [
          [
            51.1279,
            1.3264
          ],
          [
            51.1255,
            1.3055
          ],
          [
            51.14,
            0.875
          ],
          [
            51.44,
            0.32
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            50.9665,
            1.8693
          ],
          [
            51.04,
            1.58
          ],
          [
            51.1279,
            1.3264
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Bruges",
          "mode": "rail",
          "modeLabel": "PKP EC 248 + DB ICE + NMBS IC",
          "duration": "14h 02m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.3767,
              9.741
            ],
            [
              50.943,
              6.958
            ],
            [
              50.835,
              4.336
            ],
            [
              51.2093,
              3.2247
            ]
          ]
        },
        {
          "from": "Bruges",
          "to": "Calais Port",
          "mode": "rail",
          "modeLabel": "SNCB/TER + Balad'in",
          "duration": "2h 15m",
          "coords": [
            [
              51.2093,
              3.2247
            ],
            [
              50.829,
              3.265
            ],
            [
              50.636,
              3.07
            ],
            [
              50.74,
              2.25
            ],
            [
              50.951,
              1.852
            ],
            [
              50.9665,
              1.8693
            ]
          ]
        },
        {
          "from": "Calais",
          "to": "Dover",
          "mode": "sea",
          "modeLabel": "P&O Foot Ferry",
          "duration": "1h 30m",
          "coords": [
            [
              50.9665,
              1.8693
            ],
            [
              51.04,
              1.58
            ],
            [
              51.1279,
              1.3264
            ]
          ]
        },
        {
          "from": "Dover",
          "to": "St Pancras → Hitchin",
          "mode": "rail",
          "modeLabel": "Bus 66 + HS1 + Thameslink",
          "duration": "1h 55m",
          "coords": [
            [
              51.1279,
              1.3264
            ],
            [
              51.1255,
              1.3055
            ],
            [
              51.14,
              0.875
            ],
            [
              51.44,
              0.32
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Bruges Rail)",
          "note": "EC 248 + ICE via Berlin & Cologne",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "FlixBus (Budget Tue 08:45 AM Bus Alt)",
          "note": "~22h coach to Bruges if rail is pricey",
          "url": "https://www.flixbus.co.uk/"
        },
        {
          "label": "SNCB / B-Europe (Bruges → Calais-Ville)",
          "note": "Regional cross-border rail",
          "url": "https://www.b-europe.com/EN"
        },
        {
          "label": "P&O Ferries (Calais → Dover Foot Passenger)",
          "note": "Online-only booking, 90m cutoff",
          "url": "https://www.poferries.com/en/routes/dover-to-calais"
        },
        {
          "label": "Southeastern / Thameslink (Dover → Hitchin)",
          "note": "HS1 + 33m Thameslink via St Pancras",
          "url": "https://www.southeasternrailway.co.uk"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 04:58 Train → Bruges Winter Glow",
          "offsetDays": 0,
          "transitMeta": "14h 02m All-Rail (~€180 next-day) + Bruges Hotel (€130)",
          "operators": "PKP EC 248 → DB ICE (Cologne/Brussels) → NMBS IC",
          "timeline": [
            {
              "time": "04:58 CET",
              "text": "Depart Warszawa Centralna on EC 248 to Berlin Hbf (10:07 CET)."
            },
            {
              "time": "10:32 → 17:35 CET",
              "text": "DB ICE via Cologne (15:05) into Brussels-Midi (17:35), then direct NMBS IC to Bruges (19:00 CET)."
            },
            {
              "time": "19:30–22:30 CET",
              "text": "Check into Bruges hotel (~€130 peak) and enjoy Winter Glow illuminated canals, Minnewater Lake & Grote Markt!"
            }
          ],
          "highlight": "Budget Bus Swap: Take Tue 08:45 FlixBus (~€130) arriving Bruges Wed morning → sleep Wed night → catch Thu Dec 24 EARLY 10:35 P&O ferry!"
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Bruges → Calais Ferry → St Pancras → Hitchin",
          "offsetDays": 1,
          "transitMeta": "2h 15m Rail + 1h 30m Ferry + 1h 55m UK Rail",
          "operators": "SNCB/TER → Balad'in → P&O → Bus 66 → HS1 → Thameslink",
          "timeline": [
            {
              "time": "08:30 CET",
              "text": "Morning train Bruges → Kortrijk/Lille → Calais-Ville (~€25), arriving ~10:45 CET."
            },
            {
              "time": "10:55 CET",
              "text": "FREE Balad'in shuttle to P&O Terminal (check-in strictly closes 90 min before 12:35 or 15:50 foot-passenger sailing!)."
            },
            {
              "time": "12:35 CET → 13:05 GMT",
              "text": "Cross the Channel on P&O (~€42 peak foot fare; or 15:50 sailing arriving 16:20 GMT if 12:35 isn't open)."
            },
            {
              "time": "13:45 → 16:10 GMT",
              "text": "Bus 66 to Dover Priory → Southeastern HS1 to St Pancras → walk downstairs for direct 33m Thameslink to Hitchin (~16:10 GMT, or ~19:25 on 15:50 boat)."
            }
          ],
          "highlight": "Arriving Wed Dec 23 avoids all Christmas Eve (Dec 24) rail & ferry cutoffs!"
        }
      ],
      "arrivalHour24": 16.2,
      "dec22Status": {
        "level": "adapted",
        "badge": "Adapted for Tue AM (Old 18:30 Bus Replaced)",
        "note": "Old 18:30 evening FlixBus doesn't leave Tue morning — upgraded to Tue 04:58 EC 248 + ICE reaching Bruges ~19:00 Tue night, then Wed Dec 23 P&O ferry! (Budget alternative: Tue 08:45 FlixBus → Wed AM Bruges → Thu 10:35 early P&O ferry.)"
      }
    },
    {
      "id": "all-rail-harz-ghent",
      "number": 3,
      "tags": [
        "rail"
      ],
      "name": "All-Rail Harz Mountains, Ghent & Channel Ferry",
      "badge": "Zero Buses • 100% Rail & Sea",
      "color": "#0F766E",
      "colorSoft": "rgba(15, 118, 110, 0.12)",
      "modesSummary": "PKP EC • DB ICE • NMBS IC • P&O Foot Ferry • Southeastern HS1",
      "transfersSummary": "100% Rail + Foot-Passenger Ferry (no coaches)",
      "daysCount": 3,
      "nightsCount": 2,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "06:58 CET (EC 246)",
      "overnightSummary": "Goslar (DE) & Ghent (BE) Hotels",
      "ferryOperator": "Calais → Dover (P&O Ferries Foot Passenger)",
      "ferrySummary": "1h 30m White Cliffs crossing",
      "transitHours": 21,
      "ferryHours": 3.5,
      "restHours": 31.7,
      "totalDoorToDoorHours": 56.2,
      "arrivalStation": "Hitchin Station (via St Pancras)",
      "arrivalTimeLabel": "~14:10 GMT",
      "arrivalDayOffset": 2,
      "baseCosts": {
        "continental": 245,
        "seaFerry": 42,
        "ukLocal": 52,
        "hotels": 235,
        "food": 95
      },
      "costRange": [
        580,
        770
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 5,
        "budget": 2
      },
      "summary": "Zero overnight buses and maximum rail comfort. Travel purely by EuroCity and ICE trains with two fairytale hotel stops: Goslar's snowy Harz Christmas forest market (Night 1) and medieval Ghent's illuminated canals (Night 2), before crossing the Channel on P&O and arriving at London St Pancras.",
      "pros": [
        "100% trains + sea ferry — zero overnight buses, maximum legroom and scenic windows",
        "Two unhurried UNESCO winter towns: Goslar (Germany) and Ghent (Belgium)",
        "Optional Brussels → London Eurostar upgrade available if you want direct 2h rail instead of the ferry"
      ],
      "cons": [
        "Highest total cost (~€498) due to 2 hotel nights and multi-country rail fares",
        "Requires Sunday Dec 20 morning departure from Warsaw to arrive Tuesday Dec 22 afternoon"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "06:58 CET EuroCity EC 246 departure from Warszawa Centralna."
        },
        {
          "name": "Goslar (Night 1)",
          "country": "Germany",
          "coords": [
            51.906,
            10.4292
          ],
          "role": "Overnight Hotel 1",
          "note": "Arrive 16:50 CET; half-timbered UNESCO old town & Weihnachtswald pine market."
        },
        {
          "name": "Ghent (Night 2)",
          "country": "Belgium",
          "coords": [
            51.0543,
            3.7174
          ],
          "role": "Overnight Hotel 2",
          "note": "Arrive 16:40 CET at Gent-Sint-Pieters; lit Gravensteen Castle & Graslei canals."
        },
        {
          "name": "Calais-Ville & Port",
          "country": "France",
          "coords": [
            50.9665,
            1.8693
          ],
          "role": "Foot-Passenger Ferry",
          "note": "Thu Dec 24: Arrive Calais-Ville ~08:50 CET → Balad'in/taxi to P&O 10:35 AM sailing (90m check-in cutoff = 09:05!)."
        },
        {
          "name": "Dover Priory",
          "country": "United Kingdom",
          "coords": [
            51.1255,
            1.3055
          ],
          "role": "UK Rail Transfer",
          "note": "Bus 66 from Eastern Docks → Southeastern HS1 train."
        },
        {
          "name": "London St Pancras (Transfer)",
          "country": "United Kingdom",
          "coords": [
            51.5319,
            -0.1263
          ],
          "role": "Same-Station Transfer",
          "note": "Arrive 15:51 GMT; walk downstairs to Thameslink for direct 33-min train to Hitchin."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Direct Thameslink from St Pancras arrives Hitchin ~14:10 GMT Thu Dec 24 (6h before Christmas Eve rail shutdown)."
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.34,
            14.55
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.13,
            11.627
          ],
          [
            51.906,
            10.4292
          ],
          [
            52.3767,
            9.741
          ],
          [
            51.517,
            7.459
          ],
          [
            50.943,
            6.958
          ],
          [
            50.835,
            4.336
          ],
          [
            51.0543,
            3.7174
          ],
          [
            50.636,
            3.07
          ],
          [
            50.951,
            1.852
          ],
          [
            50.9665,
            1.8693
          ]
        ],
        [
          [
            51.1279,
            1.3264
          ],
          [
            51.1255,
            1.3055
          ],
          [
            51.14,
            0.875
          ],
          [
            51.44,
            0.32
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            50.9665,
            1.8693
          ],
          [
            51.04,
            1.58
          ],
          [
            51.1279,
            1.3264
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Goslar",
          "mode": "rail",
          "modeLabel": "PKP EC + DB Regional",
          "duration": "8h 55m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.34,
              14.55
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.13,
              11.627
            ],
            [
              51.906,
              10.4292
            ]
          ]
        },
        {
          "from": "Goslar",
          "to": "Ghent",
          "mode": "rail",
          "modeLabel": "DB ICE + NMBS IC",
          "duration": "7h 35m",
          "coords": [
            [
              51.906,
              10.4292
            ],
            [
              52.3767,
              9.741
            ],
            [
              51.517,
              7.459
            ],
            [
              50.943,
              6.958
            ],
            [
              50.835,
              4.336
            ],
            [
              51.0543,
              3.7174
            ]
          ]
        },
        {
          "from": "Ghent",
          "to": "Calais Port",
          "mode": "rail",
          "modeLabel": "SNCB/TER + Balad'in",
          "duration": "2h 35m",
          "coords": [
            [
              51.0543,
              3.7174
            ],
            [
              50.636,
              3.07
            ],
            [
              50.951,
              1.852
            ],
            [
              50.9665,
              1.8693
            ]
          ]
        },
        {
          "from": "Calais",
          "to": "Dover",
          "mode": "sea",
          "modeLabel": "P&O Foot Ferry",
          "duration": "1h 30m",
          "coords": [
            [
              50.9665,
              1.8693
            ],
            [
              51.04,
              1.58
            ],
            [
              51.1279,
              1.3264
            ]
          ]
        },
        {
          "from": "Dover",
          "to": "St Pancras → Hitchin",
          "mode": "rail",
          "modeLabel": "Bus 66 + HS1 + Thameslink",
          "duration": "1h 55m",
          "coords": [
            [
              51.1279,
              1.3264
            ],
            [
              51.1255,
              1.3055
            ],
            [
              51.14,
              0.875
            ],
            [
              51.44,
              0.32
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Goslar → Ghent)",
          "note": "EC + ICE Sparpreis Europa",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "SNCB / B-Europe (Ghent → Calais-Ville)",
          "note": "Also sells Brussels Eurostar",
          "url": "https://www.b-europe.com/EN"
        },
        {
          "label": "P&O Ferries (Calais → Dover Foot Passenger)",
          "note": "Online-only booking, 90m cutoff",
          "url": "https://www.poferries.com/en/routes/dover-to-calais"
        },
        {
          "label": "Southeastern / Thameslink (Dover → Hitchin)",
          "note": "HS1 + 33m Thameslink via St Pancras",
          "url": "https://www.southeasternrailway.co.uk"
        },
        {
          "label": "Eurostar (Optional Channel Tunnel Backup)",
          "note": "Brussels → St Pancras",
          "url": "https://www.eurostar.com"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 06:58 Train → Goslar (Harz Mountains)",
          "offsetDays": 0,
          "transitMeta": "~8h 55m EC + Regional Rail (€58)",
          "operators": "PKP EuroCity → DB RE/IC",
          "timeline": [
            {
              "time": "06:58 CET",
              "text": "Depart Warszawa Centralna on EuroCity EC 246 (arr Berlin Hbf 12:07 CET)."
            },
            {
              "time": "12:30 CET",
              "text": "Quick platform connection via Berlin/Magdeburg (no overnight stay)."
            },
            {
              "time": "15:50 CET",
              "text": "Arrive Goslar Station; check into Old Town hotel (€95) and stroll the Weihnachtswald market."
            }
          ],
          "highlight": "Goslar's pine-scented Christmas forest inside the medieval square stays open right through Dec 30."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Goslar → Cologne → Ghent",
          "offsetDays": 1,
          "transitMeta": "~7h 35m ICE + NMBS Rail (€68)",
          "operators": "DB Regional → DB ICE → NMBS IC",
          "timeline": [
            {
              "time": "09:05 CET",
              "text": "Morning train from Goslar to Hannover, connecting onto high-speed ICE via Cologne and Brussels-Midi."
            },
            {
              "time": "16:40 CET",
              "text": "Arrive Gent-Sint-Pieters; check into hotel (€105) and take tram 1 into the medieval center."
            },
            {
              "time": "Evening",
              "text": "Dine along the illuminated Graslei waterfront overlooking floodlit guildhalls and Gravensteen Castle."
            }
          ],
          "highlight": "Ghent offers all of Bruges's Flemish canal magic with a lively university-town winter vibe."
        },
        {
          "dayTitle": "Day 3 (Thu Dec 24 Xmas Eve): Early Ghent → 10:35 Ferry → Hitchin",
          "offsetDays": 2,
          "transitMeta": "2h 15m Rail + 1h 30m Ferry + 1h 55m UK Rail (Early Xmas Eve!)",
          "operators": "SNCB/TER → Balad'in/Taxi → P&O 10:35 → Bus 66 → HS1 → Thameslink",
          "timeline": [
            {
              "time": "06:40 CET",
              "text": "Early Christmas Eve train Ghent → Lille → Calais-Ville (~€26), arriving ~08:50 CET."
            },
            {
              "time": "08:55 CET",
              "text": "Take 8-min taxi (€14) or Balad'in straight to Calais Port for P&O's 10:35 AM sailing (strict 90-min check-in cutoff ~09:05!)."
            },
            {
              "time": "10:35 CET → 11:05 GMT",
              "text": "Cross the English Channel on P&O (~€42 peak foot fare) in bright Christmas Eve daylight."
            },
            {
              "time": "12:15 → 14:10 GMT",
              "text": "Bus 66 to Dover Priory → Southeastern HS1 to St Pancras (13:21) → direct 33m Thameslink arriving Hitchin ~14:10 GMT (6 hours before UK rail shutdown!)."
            }
          ],
          "highlight": "IMPORTANT: Do NOT wait for an afternoon ferry on Dec 24 — Port of Dover closes gates early and Hitchin trains wind down from 17:00–20:00!"
        }
      ],
      "arrivalHour24": 14.2,
      "dec22Status": {
        "level": "available",
        "badge": "Xmas Eve Safe • Early 10:35 Ferry",
        "note": "Depart Tue 06:58 (EC 246). On Thu Dec 24 (Christmas Eve), take the 06:40 Ghent train to catch P&O's 10:35 AM foot ferry so you reach Hitchin ~14:10 GMT (6h before UK trains stop!)."
      }
    },
    {
      "id": "direct-coach-ferry",
      "number": 4,
      "tags": [
        "coach",
        "budget",
        "tomorrow-best"
      ],
      "name": "Direct Coach-on-Ferry Express",
      "badge": "Lowest Total Budget (€240 Peak)",
      "color": "#9F1239",
      "colorSoft": "rgba(159, 18, 57, 0.12)",
      "modesSummary": "Direct Sindbad / FlixBus Coach (Ferry) • Tube • Thameslink",
      "transfersSummary": "Coach door-to-Victoria → Tube → St Pancras → Hitchin",
      "daysCount": 2,
      "nightsCount": 1,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Zachodnia",
      "departureTimeLabel": "08:30 CET (1-Chg) / 15:45 Direct",
      "overnightSummary": "Overnight Reclining Coach (No Hotel)",
      "ferryOperator": "Calais → Dover (Coach Boards P&O / DFDS Ferry)",
      "ferrySummary": "1h 30m Channel crossing included",
      "transitHours": 27.7,
      "ferryHours": 3.5,
      "restHours": 0,
      "totalDoorToDoorHours": 31.2,
      "arrivalStation": "Hitchin Station (via Victoria)",
      "arrivalTimeLabel": "~14:40 GMT",
      "arrivalDayOffset": 1,
      "baseCosts": {
        "continental": 175,
        "seaFerry": 0,
        "ukLocal": 30,
        "hotels": 0,
        "food": 35
      },
      "costRange": [
        205,
        295
      ],
      "ratings": {
        "scenic": 2,
        "comfort": 2,
        "budget": 5
      },
      "summary": "Lowest-cost way to leave tomorrow (Tue Dec 22) and arrive Wed Dec 23 without booking any hotel! Note: direct zero-change Sindbad/FlixBus coaches leave Warszawa Zachodnia at ~15:45–16:00 CET, whereas leaving Tue morning (~08:30 CET) uses a 1-change FlixBus arriving Hitchin Wed afternoon (~14:40 GMT).",
      "pros": [
        "Cheapest door-to-door option (~€150 total, no hotels and ferry is included in ticket)",
        "Zero missed-connection risk and zero luggage hauling between stations",
        "Still experiences the classic Calais–Dover sea ferry crossing with fresh sea air"
      ],
      "cons": [
        "Long ~30-hour coach journey with limited legroom and no scenic town stopover",
        "Border queues at Calais can shift London arrival by 1–2 hours in busy pre-Christmas week"
      ],
      "stops": [
        {
          "name": "Warszawa Zachodnia",
          "country": "Poland",
          "coords": [
            52.2196,
            20.9628
          ],
          "role": "Coach Departure",
          "note": "08:30 CET Tue Dec 22 FlixBus (1 transfer) — or 15:45/16:00 CET direct zero-change Sindbad/FlixBus!"
        },
        {
          "name": "Calais Port (Coach Border)",
          "country": "France",
          "coords": [
            50.9665,
            1.8693
          ],
          "role": "Border & Boarding",
          "note": "All passengers exit briefly with Passport, UK Visa & EU TRC for juxtaposed UK checks before ferry boarding."
        },
        {
          "name": "Port of Dover",
          "country": "United Kingdom",
          "coords": [
            51.1279,
            1.3264
          ],
          "role": "UK Arrival",
          "note": "Re-board your coach on the car deck after the 90-minute Channel crossing."
        },
        {
          "name": "London Victoria Coach Stn",
          "country": "United Kingdom",
          "coords": [
            51.4926,
            -0.1489
          ],
          "role": "Coach Terminal",
          "note": "Arrive ~16:00 GMT; hop on Victoria Line Tube (10 min) to King's Cross St Pancras."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Arrive Hitchin Station ~14:40 GMT Wed Dec 23 (morning bus) or ~20:45 GMT Wed (afternoon direct coach)."
        }
      ],
      "railSegments": [
        [
          [
            51.4926,
            -0.1489
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [
        [
          [
            52.2196,
            20.9628
          ],
          [
            52.39,
            16.91
          ],
          [
            52.33,
            13.38
          ],
          [
            52.27,
            9.73
          ],
          [
            51.51,
            7.46
          ],
          [
            51.23,
            6.77
          ],
          [
            51.05,
            3.72
          ],
          [
            50.9665,
            1.8693
          ]
        ],
        [
          [
            51.1279,
            1.3264
          ],
          [
            51.27,
            0.52
          ],
          [
            51.45,
            0.1
          ],
          [
            51.4926,
            -0.1489
          ]
        ]
      ],
      "seaSegments": [
        [
          [
            50.9665,
            1.8693
          ],
          [
            51.04,
            1.58
          ],
          [
            51.1279,
            1.3264
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Calais Port",
          "mode": "coach",
          "modeLabel": "Direct Sindbad / FlixBus",
          "duration": "24h 30m",
          "coords": [
            [
              52.2196,
              20.9628
            ],
            [
              52.39,
              16.91
            ],
            [
              52.33,
              13.38
            ],
            [
              52.27,
              9.73
            ],
            [
              51.51,
              7.46
            ],
            [
              51.23,
              6.77
            ],
            [
              51.05,
              3.72
            ],
            [
              50.9665,
              1.8693
            ]
          ]
        },
        {
          "from": "Calais",
          "to": "Dover",
          "mode": "sea",
          "modeLabel": "Coach onboard Ferry",
          "duration": "1h 30m",
          "coords": [
            [
              50.9665,
              1.8693
            ],
            [
              51.04,
              1.58
            ],
            [
              51.1279,
              1.3264
            ]
          ]
        },
        {
          "from": "Dover",
          "to": "London Victoria",
          "mode": "coach",
          "modeLabel": "Direct Coach",
          "duration": "2h 45m",
          "coords": [
            [
              51.1279,
              1.3264
            ],
            [
              51.27,
              0.52
            ],
            [
              51.45,
              0.1
            ],
            [
              51.4926,
              -0.1489
            ]
          ]
        },
        {
          "from": "Victoria",
          "to": "St Pancras → Hitchin",
          "mode": "rail",
          "modeLabel": "Victoria Line + Thameslink",
          "duration": "1h 00m",
          "coords": [
            [
              51.4926,
              -0.1489
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "Sindbad (Warsaw → London Victoria Coach)",
          "note": "Includes Calais–Dover ferry",
          "url": "https://www.sindbad.pl/en"
        },
        {
          "label": "FlixBus (Warsaw → London Victoria Coach)",
          "note": "Includes Calais–Dover ferry",
          "url": "https://www.flixbus.co.uk/"
        },
        {
          "label": "Thameslink / Great Northern (St Pancras → Hitchin)",
          "note": "33-min train after Tube",
          "url": "https://www.thameslinkrailway.com"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Morning Coach from Warszawa Zachodnia",
          "offsetDays": 0,
          "transitMeta": "~27h 40m Coach + Calais Ferry (~€175 next-day peak)",
          "operators": "FlixBus (08:30 1-transfer) or Sindbad/FlixBus (15:45 Direct)",
          "timeline": [
            {
              "time": "08:30 CET",
              "text": "Depart Warszawa Zachodnia on morning FlixBus (1 transfer in Berlin/Antwerp). Prefer zero transfers? Wait for Sindbad/FlixBus direct at ~15:45–16:00 CET!"
            },
            {
              "time": "Overnight",
              "text": "Cross Germany & Benelux overnight toward Calais Ferry Port (pack neck pillow, snacks & power bank)."
            }
          ],
          "highlight": "Staying 1 night in Delft (Option 12) or Bruges (Option 2) is far more restful, but coach-on-ferry keeps peak budget under ~€250."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Calais–Dover Ferry → Victoria → Hitchin",
          "offsetDays": 1,
          "transitMeta": "1h 30m Ferry + Coach to Victoria + 55m Tube/Thameslink",
          "operators": "Coach-on-P&O/DFDS → Victoria Line → Thameslink / Great Northern",
          "timeline": [
            {
              "time": "09:30 CET → 10:00 GMT",
              "text": "Coach boards the Calais–Dover ferry; step upstairs to stretch your legs and eat breakfast on deck."
            },
            {
              "time": "13:30 GMT",
              "text": "Arrive London Victoria Coach Station (afternoon direct coach arrives ~19:30 GMT)."
            },
            {
              "time": "13:50 → 14:40 GMT",
              "text": "Victoria Line Tube to King's Cross St Pancras → direct 33-min Thameslink/Great Northern into Hitchin Station!"
            }
          ],
          "highlight": "Normal full UK train schedule all day Wed Dec 23 — zero Christmas Eve pressure."
        }
      ],
      "arrivalHour24": 14.7,
      "dec22Status": {
        "level": "adapted",
        "badge": "Lowest Budget • Morning 1-Transfer / PM Direct",
        "note": "Direct Sindbad/FlixBus coaches to London depart in the afternoon (15:45–16:00 CET, arriving Hitchin Wed ~20:45). Morning 04:50/08:30 FlixBus runs with 1 transfer (~30h, arriving Wed ~14:40 GMT)."
      }
    },
    {
      "id": "lille-christmas-ferry",
      "number": 5,
      "tags": [
        "rail",
        "tomorrow-best"
      ],
      "name": "Vieux-Lille Christmas Market & Channel Ferry",
      "badge": "Adapted to Tue AM Train + Eurostar Backup",
      "color": "#7C3AED",
      "colorSoft": "rgba(124, 58, 237, 0.12)",
      "modesSummary": "PKP EC 248 • DB ICE • TGV/IC • TER • P&O Ferry • HS1 + Thameslink",
      "transfersSummary": "All-Rail Tue AM → Lille Hotel → 1h15m TER → Ferry → Hitchin Wed",
      "daysCount": 2,
      "nightsCount": 1,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "04:58 CET (EC 248)",
      "overnightSummary": "Vieux-Lille Hotel (Tue Night Dec 22)",
      "ferryOperator": "Calais → Dover (P&O Ferry; or 1h 22m Eurostar backup)",
      "ferrySummary": "1h 30m Ferry (or 1h 22m Eurostar)",
      "transitHours": 17.5,
      "ferryHours": 3.5,
      "restHours": 13.2,
      "totalDoorToDoorHours": 34.2,
      "arrivalStation": "Hitchin Station (via St Pancras)",
      "arrivalTimeLabel": "~14:10 GMT",
      "arrivalDayOffset": 1,
      "baseCosts": {
        "continental": 210,
        "seaFerry": 42,
        "ukLocal": 52,
        "hotels": 120,
        "food": 65
      },
      "costRange": [
        415,
        590
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 4,
        "budget": 3
      },
      "summary": "Adapted for a Tuesday Dec 22 morning start! Take the 04:58 EC 248 train from Warszawa Centralna via Berlin, Cologne & Brussels straight into Lille by ~18:45 Tue evening for Vieux-Lille's Marché de Noël, sleep overnight, then hop the easy 1h 15m direct TER to Calais for Wed Dec 23's 10:35 (or 15:50) P&O ferry into Hitchin!",
      "pros": [
        "100% EU TRC friendly (France is Schengen) and usually €10–€25/night cheaper hotels than Bruges",
        "Marché de Noël de Lille (Place Rihour) & Grand Place Ferris wheel are open Nov 18 – Dec 30",
        "Direct 1h 15m TER train from Lille Flandres to Calais-Ville (no Belgian border transfer needed)",
        "Built-in weather-proof backup: direct Eurostar Lille Europe → London St Pancras in 1h 22m"
      ],
      "cons": [
        "Day 1 uses a ~21.5h overnight FlixBus (or swap for ~14.5h daytime EC/ICE/TGV trains for +€55–€85)",
        "Last-minute Eurostar backup fares in late December can exceed €150+ if you skip the ferry"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "04:58 CET EuroCity EC 248 toward Berlin Hbf (replaces old evening bus)."
        },
        {
          "name": "Lille (Overnight)",
          "country": "France",
          "coords": [
            50.6365,
            3.0706
          ],
          "role": "Scenic Hotel Stop",
          "note": "Arrive ~18:45 CET Tue Dec 22; walk to Place Rihour Christmas Market & Vieux-Lille hotel."
        },
        {
          "name": "Calais-Ville & Port",
          "country": "France",
          "coords": [
            50.9665,
            1.8693
          ],
          "role": "Foot-Passenger Ferry",
          "note": "1h 15m direct TER from Lille Flandres + FREE Balad'in shuttle to P&O (90-min cutoff)."
        },
        {
          "name": "Dover Eastern Docks",
          "country": "United Kingdom",
          "coords": [
            51.1279,
            1.3264
          ],
          "role": "UK Ferry Arrival",
          "note": "Stagecoach Bus 66 (~£3) outside terminal to Dover Priory Station."
        },
        {
          "name": "London St Pancras (Transfer)",
          "country": "United Kingdom",
          "coords": [
            51.5319,
            -0.1263
          ],
          "role": "Same-Station Transfer",
          "note": "Arrive 15:21 GMT via HS1 (or direct Eurostar from Lille Europe); walk downstairs to Thameslink."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "33-min direct Thameslink train arrives ~16:10 GMT."
        }
      ],
      "coachSegments": [],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.3767,
            9.741
          ],
          [
            50.943,
            6.958
          ],
          [
            50.835,
            4.336
          ],
          [
            50.6366,
            3.0706
          ],
          [
            50.74,
            2.25
          ],
          [
            50.951,
            1.852
          ],
          [
            50.9665,
            1.8693
          ]
        ],
        [
          [
            51.1279,
            1.3264
          ],
          [
            51.1255,
            1.3055
          ],
          [
            51.14,
            0.875
          ],
          [
            51.44,
            0.32
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "seaSegments": [
        [
          [
            50.9665,
            1.8693
          ],
          [
            51.04,
            1.58
          ],
          [
            51.1279,
            1.3264
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Lille",
          "mode": "rail",
          "modeLabel": "PKP EC 248 + DB ICE + TGV/IC",
          "duration": "13h 47m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.3767,
              9.741
            ],
            [
              50.943,
              6.958
            ],
            [
              50.835,
              4.336
            ],
            [
              50.6366,
              3.0706
            ]
          ]
        },
        {
          "from": "Lille",
          "to": "Calais Port",
          "mode": "rail",
          "modeLabel": "Direct SNCF TER + Balad'in",
          "duration": "1h 15m",
          "coords": [
            [
              50.6365,
              3.0706
            ],
            [
              50.724,
              2.538
            ],
            [
              50.751,
              2.261
            ],
            [
              50.951,
              1.852
            ],
            [
              50.9665,
              1.8693
            ]
          ]
        },
        {
          "from": "Calais",
          "to": "Dover",
          "mode": "sea",
          "modeLabel": "P&O Foot Ferry",
          "duration": "1h 30m",
          "coords": [
            [
              50.9665,
              1.8693
            ],
            [
              51.04,
              1.58
            ],
            [
              51.1279,
              1.3264
            ]
          ]
        },
        {
          "from": "Dover",
          "to": "St Pancras → Hitchin",
          "mode": "rail",
          "modeLabel": "Bus 66 + HS1 + Thameslink",
          "duration": "1h 55m",
          "coords": [
            [
              51.1279,
              1.3264
            ],
            [
              51.1255,
              1.3055
            ],
            [
              51.14,
              0.875
            ],
            [
              51.44,
              0.32
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Lille Rail)",
          "note": "EC 248 + ICE via Berlin & Brussels",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "SNCF Connect (Lille Flandres → Calais-Ville)",
          "note": "Direct 1h 15m regional TER",
          "url": "https://www.sncf-connect.com/en-en"
        },
        {
          "label": "P&O Ferries (Calais → Dover Foot Passenger)",
          "note": "Online-only booking, 90m cutoff",
          "url": "https://www.poferries.com/en/routes/dover-to-calais"
        },
        {
          "label": "Eurostar (Lille Europe → St Pancras Backup)",
          "note": "1h 22m direct if P&O is sold out",
          "url": "https://www.eurostar.com"
        },
        {
          "label": "Southeastern / Thameslink (Dover → Hitchin)",
          "note": "HS1 + 33m Thameslink via St Pancras",
          "url": "https://www.southeasternrailway.co.uk"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 04:58 Train → Vieux-Lille Market",
          "offsetDays": 0,
          "transitMeta": "13h 47m All-Rail (~€188 next-day) + Lille Hotel (€120)",
          "operators": "PKP EC 248 → DB ICE → Brussels-Midi → TGV/IC Lille",
          "timeline": [
            {
              "time": "04:58 CET",
              "text": "Depart Warszawa Centralna on EC 248 to Berlin Hbf (10:07 CET)."
            },
            {
              "time": "10:32 → 18:45 CET",
              "text": "ICE to Cologne & Brussels-Midi (17:35), then 35-min hop to Lille Europe / Flandres (~18:45 CET)."
            },
            {
              "time": "19:15–22:00 CET",
              "text": "Check into Vieux-Lille hotel (~€120) and stroll Place Rihour's glowing Marché de Noël & Grand Place Ferris wheel!"
            }
          ],
          "highlight": "Lille gives you the easiest built-in safety net: if P&O Calais foot-passenger sells out, Eurostar leaves directly from Lille Europe to St Pancras (1h 22m)!"
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Direct TER → Calais Ferry → Hitchin",
          "offsetDays": 1,
          "transitMeta": "1h 15m TER + 1h 30m Ferry + 1h 55m UK Rail",
          "operators": "SNCF TER → Balad'in → P&O 10:35 (or 15:50) → HS1 → Thameslink",
          "timeline": [
            {
              "time": "07:45 CET",
              "text": "Direct 1h 15m SNCF TER from Lille Flandres to Calais-Ville (arr 09:00; or take 12:45 TER for the 15:50 boat!)."
            },
            {
              "time": "09:05 CET",
              "text": "Balad'in shuttle / 8m taxi to P&O check-in (strict 90-min cutoff before 10:35 sailing!)."
            },
            {
              "time": "10:35 CET → 11:05 GMT",
              "text": "Sail Calais → Dover on P&O (~€42 peak foot fare)."
            },
            {
              "time": "12:15 → 14:10 GMT",
              "text": "Bus 66 → Dover Priory → HS1 to St Pancras (13:21) → walk downstairs to 33-min Thameslink arriving Hitchin ~14:10 GMT Wed Dec 23!"
            }
          ],
          "highlight": "Prefer a slower morning in Vieux-Lille? Take the 12:45 TER + 15:50 P&O ferry and still reach Hitchin ~19:25 GMT on Wed Dec 23!"
        }
      ],
      "arrivalHour24": 14.2,
      "dec22Status": {
        "level": "adapted",
        "badge": "Adapted for Tue AM • Arrives Wed Dec 23",
        "note": "Upgraded from old 17:30 evening coach to Tue 04:58 EC 248 + ICE reaching Lille ~18:45 Tue night! Sleep in Vieux-Lille, then Wed Dec 23 1h15m direct TER to Calais (or 1h22m Eurostar backup if P&O is full)."
      }
    },
    {
      "id": "bremen-utrecht-sleeper",
      "number": 6,
      "tags": [
        "rail",
        "sleeper"
      ],
      "name": "Bremen, Utrecht Canals & North Sea Sleeper",
      "badge": "Safest 2-Night Pick • Arrives Xmas Eve 09:55",
      "color": "#0284C7",
      "colorSoft": "rgba(2, 132, 199, 0.12)",
      "modesSummary": "PKP/DB Trains • NS • RET Metro B • Stena Cabin • Greater Anglia → Great Northern",
      "transfersSummary": "3 rail/metro changes + 1 sea cabin (bypasses London!)",
      "daysCount": 3,
      "nightsCount": 2,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "06:58 CET (EC 246)",
      "overnightSummary": "Bremen Hotel (DE) + Stena Line Cabin",
      "ferryOperator": "Hook of Holland → Harwich (Stena Line Overnight)",
      "ferrySummary": "8h 30m North Sea sleeper ferry",
      "transitHours": 16.3,
      "ferryHours": 10.2,
      "restHours": 23.3,
      "totalDoorToDoorHours": 49.8,
      "arrivalStation": "Hitchin Station (via Cambridge)",
      "arrivalTimeLabel": "~09:55 GMT",
      "arrivalDayOffset": 2,
      "stenaBaseRailSail": 105,
      "stenaCabinCost": 90,
      "baseCosts": {
        "continental": 185,
        "seaFerry": 195,
        "ukLocal": 28,
        "hotels": 115,
        "food": 85
      },
      "costRange": [
        520,
        710
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 5,
        "budget": 3
      },
      "summary": "A relaxed 100% rail-and-ferry split across northern Germany and canal-side Utrecht (avoiding Amsterdam), then bypassing London completely via Cambridge! Enjoy Bremen's Schnoor & Schlachte-Zauber market (N1), Utrecht's sunken canals (Day 2), a Stena Line cabin, and Greater Anglia → Great Northern into Hitchin by ~09:55 GMT.",
      "pros": [
        "Bypasses London completely — Harwich → Cambridge is included in Dutchflyer + ~€12 to Hitchin",
        "Breaks the long Germany crossing in fairytale Bremen before a gentle 4h ride to Utrecht",
        "Morning ~09:55 GMT arrival directly at Hitchin Station"
      ],
      "cons": [
        "Requires departing Sunday morning Dec 20 to reach London by Tuesday Dec 22 morning",
        "Must book Stena Line overnight cabin early for pre-Christmas sailings"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "06:58 CET EC 246 (or 08:58 EC 48) from Warszawa Centralna — no 5 AM wake-up needed!"
        },
        {
          "name": "Bremen (Night 1)",
          "country": "Germany",
          "coords": [
            53.083,
            8.8135
          ],
          "role": "Overnight Hotel 1",
          "note": "UNESCO Town Hall, medieval Schnoor quarter & Schlachte-Zauber market (through Dec 23); hotel ~€90."
        },
        {
          "name": "Utrecht (Canal Afternoon)",
          "country": "Netherlands",
          "coords": [
            52.0894,
            5.11
          ],
          "role": "Scenic Stop",
          "note": "Oudegracht sunken canal wharves & Dom Tower (or 40-min hop to Leiden); skips Amsterdam."
        },
        {
          "name": "Hoek van Holland Haven",
          "country": "Netherlands",
          "coords": [
            51.9746,
            4.1292
          ],
          "role": "Sleeper Ferry",
          "note": "RET Metro Line B from Rotterdam stops right at the terminal; sails 22:00 CET."
        },
        {
          "name": "Cambridge (Quick Change)",
          "country": "United Kingdom",
          "coords": [
            52.1942,
            0.1376
          ],
          "role": "UK Rail Hub",
          "note": "Included in Dutchflyer via Ipswich; switch to Great Northern to Hitchin (~€12)."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Arrive Hitchin ~09:55 GMT Thu Dec 24 (Christmas Eve morning) via Cambridge — London bypassed!"
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.3767,
            9.741
          ],
          [
            53.083,
            8.8135
          ],
          [
            52.273,
            8.061
          ],
          [
            52.0894,
            5.11
          ],
          [
            51.9244,
            4.4692
          ],
          [
            51.9746,
            4.1292
          ]
        ],
        [
          [
            51.9465,
            1.2537
          ],
          [
            52.051,
            1.144
          ],
          [
            52.1942,
            0.1376
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            51.9746,
            4.1292
          ],
          [
            51.97,
            2.7
          ],
          [
            51.9465,
            1.2537
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Bremen",
          "mode": "rail",
          "modeLabel": "PKP EC + DB ICE",
          "duration": "9h 30m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.3767,
              9.741
            ],
            [
              53.083,
              8.8135
            ]
          ]
        },
        {
          "from": "Bremen",
          "to": "Utrecht",
          "mode": "rail",
          "modeLabel": "DB IC + NS Intercity",
          "duration": "4h 00m",
          "coords": [
            [
              53.083,
              8.8135
            ],
            [
              52.273,
              8.061
            ],
            [
              52.0894,
              5.11
            ]
          ]
        },
        {
          "from": "Utrecht",
          "to": "Hook of Holland",
          "mode": "rail",
          "modeLabel": "NS + RET Metro B",
          "duration": "1h 20m",
          "coords": [
            [
              52.0894,
              5.11
            ],
            [
              51.9244,
              4.4692
            ],
            [
              51.9746,
              4.1292
            ]
          ]
        },
        {
          "from": "Hook of Holland",
          "to": "Harwich",
          "mode": "sea",
          "modeLabel": "Stena Line Cabin",
          "duration": "8h 30m",
          "coords": [
            [
              51.9746,
              4.1292
            ],
            [
              51.97,
              2.7
            ],
            [
              51.9465,
              1.2537
            ]
          ]
        },
        {
          "from": "Harwich",
          "to": "Cambridge → Hitchin",
          "mode": "rail",
          "modeLabel": "Greater Anglia + Great Northern",
          "duration": "2h 30m",
          "coords": [
            [
              51.9465,
              1.2537
            ],
            [
              52.051,
              1.144
            ],
            [
              52.1942,
              0.1376
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Bremen → Utrecht)",
          "note": "EC + ICE Sparpreis Europa",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "RET Metro Line B (Rotterdam → Hoek van Holland)",
          "note": "Or tap contactless bank card",
          "url": "https://www.ret.nl/en"
        },
        {
          "label": "Stena Line Dutchflyer (Ferry + Cabin + Cambridge)",
          "note": "Hook of Holland → Harwich → Cambridge",
          "url": "https://www.stenaline.co.uk/rail-and-sail/to-holland"
        },
        {
          "label": "Great Northern (Cambridge → Hitchin)",
          "note": "35-min direct train (0 booking fee)",
          "url": "https://www.greatnorthernrail.com"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 06:58 Train → Bremen Old Town",
          "offsetDays": 0,
          "transitMeta": "~9h 30m EC + DB ICE (€62)",
          "operators": "PKP EuroCity → DB ICE / IC",
          "timeline": [
            {
              "time": "06:58 CET",
              "text": "Board EC 246 at Warszawa Centralna (arr Berlin Hbf 12:07; or take EC 48 at 08:58!)."
            },
            {
              "time": "17:25 CET",
              "text": "Arrive Bremen Hbf; walk 10 min into the medieval Schnoor quarter & Weser riverfront market."
            }
          ],
          "highlight": "Bremen's medieval Schnoor lanes and illuminated Weser embankment feel remarkably unspoiled."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Bremen → Utrecht Canals → Stena 22:00 Sleeper",
          "offsetDays": 1,
          "transitMeta": "~4h Rail + Metro Line B (€38 + €14)",
          "operators": "DB IC → NS Intercity → RET Metro Line B",
          "timeline": [
            {
              "time": "09:15 CET",
              "text": "Comfortable morning train west into the Netherlands, arriving Utrecht Centraal ~13:15 CET."
            },
            {
              "time": "13:30–18:30 CET",
              "text": "Store bags in Utrecht station lockers; stroll the Oudegracht canal cafés & Dom Tower."
            },
            {
              "time": "20:00 CET",
              "text": "Train to Rotterdam + RET Metro Line B to Hoek van Holland Haven; board 22:00 CET Stena Line cabin."
            }
          ],
          "highlight": "Gives you authentic Dutch canal architecture without staying anywhere near Amsterdam."
        },
        {
          "dayTitle": "Day 3 (Thu Dec 24 Xmas Eve): Harwich 06:30 → Cambridge → Hitchin 09:55",
          "offsetDays": 2,
          "transitMeta": "~2h 30m UK Rail via Cambridge (London bypassed!)",
          "operators": "Stena Line → Greater Anglia (to Cambridge) → Great Northern",
          "timeline": [
            {
              "time": "06:30 GMT",
              "text": "Clear UK Border Force at Harwich with Passport + UK Visa."
            },
            {
              "time": "07:10 GMT",
              "text": "Board Greater Anglia port train toward Cambridge (included in Dutchflyer)."
            },
            {
              "time": "09:15 → 09:55 GMT",
              "text": "35-min Great Northern train from Cambridge (~€12) directly into Hitchin Station."
            }
          ],
          "highlight": "Wake up refreshed and arrive in Hitchin before 10 AM without setting foot in London."
        }
      ],
      "arrivalHour24": 9.9,
      "dec22Status": {
        "level": "best",
        "badge": "Xmas Eve Safe • Arrives 09:55 AM GMT!",
        "note": "Relaxed Tue 06:58 (or 08:58) start! Stena's Wed Dec 23 22:00 overnight boat runs normally and lands at Harwich 06:30 GMT Thu Dec 24 → Hitchin ~09:55 AM (10+ hours before UK Christmas Eve rail shutdown!)."
      }
    },
    {
      "id": "munster-antwerp-ferry",
      "number": 7,
      "tags": [
        "rail"
      ],
      "name": "Münster Arcades, Antwerp & Channel Ferry",
      "badge": "Architectural Gems (100% Rail)",
      "color": "#0D9488",
      "colorSoft": "rgba(13, 148, 136, 0.12)",
      "modesSummary": "PKP/DB Trains • NS/NMBS • TER • P&O Foot Ferry • HS1",
      "transfersSummary": "100% Rail + Foot-Passenger Ferry (no coaches)",
      "daysCount": 3,
      "nightsCount": 2,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "06:58 CET (EC 246)",
      "overnightSummary": "Münster (DE) & Antwerp (BE) Hotels",
      "ferryOperator": "Calais → Dover (P&O Ferries Foot Passenger)",
      "ferrySummary": "1h 30m White Cliffs crossing",
      "transitHours": 19.25,
      "ferryHours": 3.5,
      "restHours": 35,
      "totalDoorToDoorHours": 57.75,
      "arrivalStation": "Hitchin Station (via St Pancras)",
      "arrivalTimeLabel": "~14:10 GMT",
      "arrivalDayOffset": 2,
      "baseCosts": {
        "continental": 225,
        "seaFerry": 42,
        "ukLocal": 52,
        "hotels": 235,
        "food": 95
      },
      "costRange": [
        560,
        750
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 5,
        "budget": 2
      },
      "summary": "A refined all-rail architectural journey: Night 1 in bicycle-friendly Münster with its gabled stone Prinzipalmarkt arcades and five intimate Christmas markets, Night 2 in Antwerp after arriving into Europe's grandest 'Railway Cathedral' station, then a crisp morning hop to Calais and Dover.",
      "pros": [
        "100% train comfort with two walkable, uncrowded historic centers",
        "Arriving into Antwerpen-Centraal station is a bucket-list architectural experience",
        "Five cozy Münster Christmas markets open through Dec 23"
      ],
      "cons": [
        "Higher 2-hotel cost (~€484 total)",
        "Day 3 connects through Ghent/Lille to reach Calais-Ville before the 90-min P&O cutoff"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "06:58 CET EuroCity EC 246 from Warszawa Centralna."
        },
        {
          "name": "Münster (Night 1)",
          "country": "Germany",
          "coords": [
            51.9566,
            7.6357
          ],
          "role": "Overnight Hotel 1",
          "note": "Prinzipalmarkt medieval arcades & 5 Christmas markets (through Dec 23); hotel ~€95."
        },
        {
          "name": "Antwerp (Night 2)",
          "country": "Belgium",
          "coords": [
            51.2172,
            4.4211
          ],
          "role": "Overnight Hotel 2",
          "note": "Arrive at Antwerpen-Centraal; walk to Grote Markt ice rink & Rubens Quarter; hotel ~€105."
        },
        {
          "name": "Calais-Ville & Port",
          "country": "France",
          "coords": [
            50.9665,
            1.8693
          ],
          "role": "Foot-Passenger Ferry",
          "note": "FREE Balad'in shuttle to P&O 13:15 sailing (check in 90 min prior)."
        },
        {
          "name": "London St Pancras (Transfer)",
          "country": "United Kingdom",
          "coords": [
            51.5319,
            -0.1263
          ],
          "role": "Same-Station Transfer",
          "note": "Bus 66 + Southeastern HS1 arrives 15:51 GMT; walk downstairs to Thameslink."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Direct Thameslink arrives Hitchin ~14:10 GMT Thu Dec 24 (6h before Christmas Eve rail shutdown)."
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.3767,
            9.741
          ],
          [
            51.9566,
            7.6357
          ],
          [
            51.517,
            7.459
          ],
          [
            51.434,
            6.775
          ],
          [
            51.441,
            5.479
          ],
          [
            51.2172,
            4.4211
          ],
          [
            51.036,
            3.711
          ],
          [
            50.636,
            3.07
          ],
          [
            50.951,
            1.852
          ],
          [
            50.9665,
            1.8693
          ]
        ],
        [
          [
            51.1279,
            1.3264
          ],
          [
            51.1255,
            1.3055
          ],
          [
            51.14,
            0.875
          ],
          [
            51.44,
            0.32
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            50.9665,
            1.8693
          ],
          [
            51.04,
            1.58
          ],
          [
            51.1279,
            1.3264
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Münster",
          "mode": "rail",
          "modeLabel": "PKP EC + DB IC",
          "duration": "9h 40m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.3767,
              9.741
            ],
            [
              51.9566,
              7.6357
            ]
          ]
        },
        {
          "from": "Münster",
          "to": "Antwerp",
          "mode": "rail",
          "modeLabel": "DB + NS/NMBS",
          "duration": "4h 30m",
          "coords": [
            [
              51.9566,
              7.6357
            ],
            [
              51.517,
              7.459
            ],
            [
              51.434,
              6.775
            ],
            [
              51.441,
              5.479
            ],
            [
              51.2172,
              4.4211
            ]
          ]
        },
        {
          "from": "Antwerp",
          "to": "Calais Port",
          "mode": "rail",
          "modeLabel": "NMBS + TER + Balad'in",
          "duration": "2h 50m",
          "coords": [
            [
              51.2172,
              4.4211
            ],
            [
              51.036,
              3.711
            ],
            [
              50.636,
              3.07
            ],
            [
              50.951,
              1.852
            ],
            [
              50.9665,
              1.8693
            ]
          ]
        },
        {
          "from": "Calais",
          "to": "Dover",
          "mode": "sea",
          "modeLabel": "P&O Foot Ferry",
          "duration": "1h 30m",
          "coords": [
            [
              50.9665,
              1.8693
            ],
            [
              51.04,
              1.58
            ],
            [
              51.1279,
              1.3264
            ]
          ]
        },
        {
          "from": "Dover",
          "to": "St Pancras → Hitchin",
          "mode": "rail",
          "modeLabel": "Bus 66 + HS1 + Thameslink",
          "duration": "1h 55m",
          "coords": [
            [
              51.1279,
              1.3264
            ],
            [
              51.1255,
              1.3055
            ],
            [
              51.14,
              0.875
            ],
            [
              51.44,
              0.32
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Münster → Antwerp)",
          "note": "EC + ICE + EuroCity Direct",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "SNCB / B-Europe (Antwerp → Calais-Ville)",
          "note": "Cross-border Belgian/French rail",
          "url": "https://www.b-europe.com/EN"
        },
        {
          "label": "P&O Ferries (Calais → Dover Foot Passenger)",
          "note": "Online-only booking, 90m cutoff",
          "url": "https://www.poferries.com/en/routes/dover-to-calais"
        },
        {
          "label": "Southeastern / Thameslink (Dover → Hitchin)",
          "note": "HS1 + 33m Thameslink via St Pancras",
          "url": "https://www.southeasternrailway.co.uk"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 06:58 Train → Münster",
          "offsetDays": 0,
          "transitMeta": "~9h 40m EC + DB IC (€62)",
          "operators": "PKP EuroCity → DB IC / Regional",
          "timeline": [
            {
              "time": "06:58 CET",
              "text": "Depart Warszawa Centralna via Berlin/Hannover toward Westphalia."
            },
            {
              "time": "17:35 CET",
              "text": "Arrive Münster Hbf; spend evening under the warm Christmas lights of Prinzipalmarkt."
            }
          ],
          "highlight": "Münster's pedestrian old town has 5 walkable winter markets within 10 minutes of the station."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Münster → Antwerp Centraal",
          "offsetDays": 1,
          "transitMeta": "~4h 30m DB + NS/NMBS (€46)",
          "operators": "DB Regional → NS Intercity → EuroCity Direct",
          "timeline": [
            {
              "time": "10:00 CET",
              "text": "Short, easy daytime rail hop across the Dutch-Belgian border."
            },
            {
              "time": "14:30 CET",
              "text": "Step into Antwerpen-Centraal's domed hall; walk to the Cathedral & Scheldt riverfront."
            }
          ],
          "highlight": "Compact Baroque streets, Belgian fries, and dramatic diamond-district lights."
        },
        {
          "dayTitle": "Day 3 (Thu Dec 24 Xmas Eve): Early Antwerp → 10:35 Ferry → Hitchin",
          "offsetDays": 2,
          "transitMeta": "2h 25m Rail + 1h 30m Ferry + 1h 55m UK Rail (Early Xmas Eve!)",
          "operators": "NMBS/TER → Balad'in/Taxi → P&O 10:35 → HS1 → Thameslink",
          "timeline": [
            {
              "time": "06:35 CET",
              "text": "Early Christmas Eve departure from Antwerp Centraal → Lille → Calais-Ville (~08:55 CET)."
            },
            {
              "time": "09:00 CET",
              "text": "8-min taxi (€14) to Calais Port for P&O's 10:35 AM sailing (strict 90-min cutoff!)."
            },
            {
              "time": "10:35 CET → 11:05 GMT",
              "text": "Sail Calais → Dover (~€42 peak foot fare)."
            },
            {
              "time": "12:15 → 14:10 GMT",
              "text": "Bus 66 → Dover Priory → HS1 to St Pancras (13:21) → 33-min Thameslink into Hitchin ~14:10 GMT!"
            }
          ],
          "highlight": "Reaching Hitchin by 14:10 GMT on Christmas Eve gives you a huge 6-hour safety buffer before evening rail closures."
        }
      ],
      "arrivalHour24": 14.2,
      "dec22Status": {
        "level": "available",
        "badge": "Xmas Eve Safe • Early 10:35 Ferry",
        "note": "Tue 06:58 EC 246 to Münster → Wed Antwerp. On Thu Dec 24, take the 06:35 train out of Antwerp via Lille to catch P&O's 10:35 AM foot ferry → Hitchin ~14:10 GMT (6h before UK trains stop)."
      }
    },
    {
      "id": "aachen-maastricht-ferry",
      "number": 8,
      "tags": [
        "rail"
      ],
      "name": "Aachen Cathedral, Maastricht & Channel Ferry",
      "badge": "⚠ Tight Xmas Eve UK Train Cutoff",
      "color": "#EA580C",
      "colorSoft": "rgba(234, 88, 12, 0.12)",
      "modesSummary": "PKP/DB ICE • Arriva RE18 • NMBS/TER • P&O Ferry • HS1",
      "transfersSummary": "100% Rail + Foot-Passenger Ferry",
      "daysCount": 3,
      "nightsCount": 2,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "06:58 CET (EC 246)",
      "overnightSummary": "Aachen (DE) & Maastricht (NL) Hotels",
      "ferryOperator": "Calais → Dover (P&O Ferries Foot Passenger)",
      "ferrySummary": "1h 30m White Cliffs crossing",
      "transitHours": 18.25,
      "ferryHours": 3.5,
      "restHours": 37,
      "totalDoorToDoorHours": 58.75,
      "arrivalStation": "Hitchin Station (via St Pancras)",
      "arrivalTimeLabel": "~19:15 GMT",
      "arrivalDayOffset": 2,
      "baseCosts": {
        "continental": 215,
        "seaFerry": 42,
        "ukLocal": 52,
        "hotels": 235,
        "food": 95
      },
      "costRange": [
        550,
        740
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 5,
        "budget": 3
      },
      "summary": "Two deeply historic, super-walkable border cities just 50 minutes apart: Charlemagne's UNESCO Aachen Cathedral & gingerbread Printen market (Night 1), followed by Roman-era cobblestone Maastricht and its Magical Maastricht festival on Vrijthof square (Night 2).",
      "pros": [
        "Only 50 minutes of travel on Day 2 between Aachen and Maastricht — maximum sightseeing time",
        "Magical Maastricht (Vrijthof) stays open through Dec 29",
        "100% high-speed & regional trains — zero overnight buses"
      ],
      "cons": [
        "Day 1 from Warsaw to Aachen is ~11h 15m on trains (two easy transfers)",
        "2 hotel nights keep total budget around €469"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "06:58 CET EuroCity EC 246 from Warszawa Centralna."
        },
        {
          "name": "Aachen (Night 1)",
          "country": "Germany",
          "coords": [
            50.7678,
            6.0914
          ],
          "role": "Overnight Hotel 1",
          "note": "UNESCO Cathedral, thermal history & Printen Christmas market (through Dec 23); hotel ~€90."
        },
        {
          "name": "Maastricht (Night 2)",
          "country": "Netherlands",
          "coords": [
            50.8502,
            5.7056
          ],
          "role": "Overnight Hotel 2",
          "note": "Just 50 min from Aachen! Dominicanen bookstore church & Magical Maastricht; hotel ~€110."
        },
        {
          "name": "Calais-Ville & Port",
          "country": "France",
          "coords": [
            50.9665,
            1.8693
          ],
          "role": "Foot-Passenger Ferry",
          "note": "Morning train via Liège & Lille → FREE Balad'in → P&O 14:15 CET sailing."
        },
        {
          "name": "London St Pancras (Transfer)",
          "country": "United Kingdom",
          "coords": [
            51.5319,
            -0.1263
          ],
          "role": "Same-Station Transfer",
          "note": "Bus 66 + Southeastern HS1 arrives 16:51 GMT; walk downstairs to Thameslink."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "⚠ Arrives ~19:15 GMT Thu Dec 24 — dangerously close to ~20:00 last Hitchin trains! Consider Wed 22:00 Stena swap."
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.3767,
            9.741
          ],
          [
            50.943,
            6.958
          ],
          [
            50.7678,
            6.0914
          ],
          [
            50.8502,
            5.7056
          ],
          [
            50.624,
            5.566
          ],
          [
            50.835,
            4.336
          ],
          [
            50.636,
            3.07
          ],
          [
            50.951,
            1.852
          ],
          [
            50.9665,
            1.8693
          ]
        ],
        [
          [
            51.1279,
            1.3264
          ],
          [
            51.1255,
            1.3055
          ],
          [
            51.14,
            0.875
          ],
          [
            51.44,
            0.32
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            50.9665,
            1.8693
          ],
          [
            51.04,
            1.58
          ],
          [
            51.1279,
            1.3264
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Aachen",
          "mode": "rail",
          "modeLabel": "PKP EC + DB ICE",
          "duration": "11h 15m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.3767,
              9.741
            ],
            [
              50.943,
              6.958
            ],
            [
              50.7678,
              6.0914
            ]
          ]
        },
        {
          "from": "Aachen",
          "to": "Maastricht",
          "mode": "rail",
          "modeLabel": "Arriva RE18 Direct",
          "duration": "50m",
          "coords": [
            [
              50.7678,
              6.0914
            ],
            [
              50.8502,
              5.7056
            ]
          ]
        },
        {
          "from": "Maastricht",
          "to": "Calais Port",
          "mode": "rail",
          "modeLabel": "NMBS + TER + Balad'in",
          "duration": "3h 30m",
          "coords": [
            [
              50.8502,
              5.7056
            ],
            [
              50.624,
              5.566
            ],
            [
              50.835,
              4.336
            ],
            [
              50.636,
              3.07
            ],
            [
              50.951,
              1.852
            ],
            [
              50.9665,
              1.8693
            ]
          ]
        },
        {
          "from": "Calais",
          "to": "Dover",
          "mode": "sea",
          "modeLabel": "P&O Foot Ferry",
          "duration": "1h 30m",
          "coords": [
            [
              50.9665,
              1.8693
            ],
            [
              51.04,
              1.58
            ],
            [
              51.1279,
              1.3264
            ]
          ]
        },
        {
          "from": "Dover",
          "to": "St Pancras → Hitchin",
          "mode": "rail",
          "modeLabel": "Bus 66 + HS1 + Thameslink",
          "duration": "1h 55m",
          "coords": [
            [
              51.1279,
              1.3264
            ],
            [
              51.1255,
              1.3055
            ],
            [
              51.14,
              0.875
            ],
            [
              51.44,
              0.32
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Aachen)",
          "note": "EC + ICE Sparpreis Europa",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "SNCB / B-Europe (Aachen → Maastricht → Calais)",
          "note": "RE18 + Belgian/French rail",
          "url": "https://www.b-europe.com/EN"
        },
        {
          "label": "P&O Ferries (Calais → Dover Foot Passenger)",
          "note": "Online-only booking, 90m cutoff",
          "url": "https://www.poferries.com/en/routes/dover-to-calais"
        },
        {
          "label": "Southeastern / Thameslink (Dover → Hitchin)",
          "note": "HS1 + 33m Thameslink via St Pancras",
          "url": "https://www.southeasternrailway.co.uk"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 06:58 Train → Aachen Cathedral",
          "offsetDays": 0,
          "transitMeta": "~11h 15m EC + ICE (€74)",
          "operators": "PKP EC → DB ICE → Regional Express",
          "timeline": [
            {
              "time": "06:58 CET",
              "text": "Depart Warszawa Centralna; transfer via Berlin and Cologne Hbf."
            },
            {
              "time": "19:10 CET",
              "text": "Arrive Aachen Hbf; walk to the illuminated Rathaus & Cathedral Christmas market."
            }
          ],
          "highlight": "Warm spiced Printen biscuits and Charlemagne's octagonal Palatine Chapel."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Aachen → Maastricht (Or Swap to Stena 22:00!)",
          "offsetDays": 1,
          "transitMeta": "50 min Direct Regional (€9)",
          "operators": "Arriva RE18 Three-Country Train",
          "timeline": [
            {
              "time": "10:30 CET",
              "text": "Take the scenic RE18 regional train straight across the Dutch hills to Maastricht."
            },
            {
              "time": "Afternoon–Night",
              "text": "Visit Boekhandel Dominicanen (a 13th-century church turned bookstore), Meuse bridges & Magical Maastricht."
            }
          ],
          "highlight": "Practically a rest day with two distinct countries inside one afternoon."
        },
        {
          "dayTitle": "Day 3 (Thu Dec 24 Xmas Eve): Maastricht → 15:50 Ferry → Tight Hitchin",
          "offsetDays": 2,
          "transitMeta": "⚠ 4h 15m Rail + 1h 30m Ferry + 1h 55m UK Rail (Tight Cutoff!)",
          "operators": "NMBS/TER → P&O 15:50 → HS1 → Thameslink",
          "timeline": [
            {
              "time": "09:15 CET",
              "text": "Depart Maastricht → Liège → Brussels → Lille → Calais-Ville (~13:30 CET)."
            },
            {
              "time": "13:45 CET",
              "text": "Check in at Calais Port for P&O's 15:50 foot-passenger sailing (90-min cutoff = 14:20)."
            },
            {
              "time": "15:50 CET → 16:20 GMT",
              "text": "Sail Calais → Dover (~€42 peak). WARNING: Zero room for ferry delays on Christmas Eve!"
            },
            {
              "time": "17:15 → 19:15 GMT",
              "text": "HS1 to St Pancras (18:21) → Thameslink to Hitchin (~19:15 GMT — last Hitchin trains stop ~20:00!)."
            }
          ],
          "highlight": "RECOMMENDED SAFER FIX: Explore Maastricht on Wed Dec 23 afternoon, then take an 18:15 train to Rotterdam/Hook of Holland for Stena's Wed 22:00 sleeper → Hitchin 09:55 AM Dec 24!"
        }
      ],
      "arrivalHour24": 19.25,
      "dec22Status": {
        "level": "caution",
        "badge": "⚠ Tight Xmas Eve — Prefer Stena Swap!",
        "note": "Maastricht→Calais takes ~4h 15m, missing Thu Dec 24's 10:35 boat and landing Hitchin ~19:15 GMT (just ~45m before ~20:00 Christmas Eve last trains!). Safer fix: skip Night 2 in Maastricht and catch Wed Dec 23 22:00 Stena Line from Hook of Holland!"
      }
    },
    {
      "id": "erfurt-arras-ferry",
      "number": 9,
      "tags": [
        "rail"
      ],
      "name": "Erfurt Medieval Bridge, Arras & Channel Ferry",
      "badge": "Southern Corridor • Skips Berlin",
      "color": "#DB2777",
      "colorSoft": "rgba(219, 39, 119, 0.12)",
      "modesSummary": "PKP IC (Wrocław) • DB ICE • TGV/TER • P&O Ferry • HS1",
      "transfersSummary": "100% Rail (via Wrocław) + Foot-Passenger Ferry",
      "daysCount": 3,
      "nightsCount": 2,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "06:15 CET",
      "overnightSummary": "Erfurt (DE) & Arras (FR) Hotels",
      "ferryOperator": "Calais → Dover (P&O Ferries Foot Passenger)",
      "ferrySummary": "1h 30m White Cliffs crossing",
      "transitHours": 20.25,
      "ferryHours": 3.5,
      "restHours": 34,
      "totalDoorToDoorHours": 57.75,
      "arrivalStation": "Hitchin Station (via St Pancras)",
      "arrivalTimeLabel": "~14:10 GMT",
      "arrivalDayOffset": 2,
      "baseCosts": {
        "continental": 245,
        "seaFerry": 42,
        "ukLocal": 52,
        "hotels": 215,
        "food": 95
      },
      "costRange": [
        560,
        755
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 5,
        "budget": 2
      },
      "summary": "Takes the southern Polish rail line via Wrocław so you don't even pass through Berlin. Night 1 is in Erfurt (home to the inhabited medieval Krämerbrücke bridge), and Night 2 is in Arras — an architectural gem in northern France with two Flemish-Baroque squares and a market open through Dec 30.",
      "pros": [
        "Routes via Wrocław & Dresden — skips Berlin, Frankfurt, Amsterdam, and Paris entirely",
        "Arras's Grand'Place & Place des Héros are among Europe's prettiest hidden winter squares",
        "Direct 1h 20m morning TER train straight from Arras to Calais-Ville"
      ],
      "cons": [
        "Most expensive rail itinerary (~€490) due to multi-border ICE/TGV connections",
        "Day 2 across central Germany & Belgium takes ~7h 30m by train"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "06:15 CET morning train via Wrocław/Dresden (skips Berlin completely!)."
        },
        {
          "name": "Erfurt (Night 1)",
          "country": "Germany",
          "coords": [
            50.9725,
            11.0378
          ],
          "role": "Overnight Hotel 1",
          "note": "Famous Krämerbrücke medieval bridge & Cathedral Square market (through Dec 22); hotel ~€90."
        },
        {
          "name": "Arras (Night 2)",
          "country": "France",
          "coords": [
            50.287,
            2.781
          ],
          "role": "Overnight Hotel 2",
          "note": "Flemish-Baroque squares & Ville de Noël market (through Dec 30); hotel ~€95."
        },
        {
          "name": "Calais-Ville & Port",
          "country": "France",
          "coords": [
            50.9665,
            1.8693
          ],
          "role": "Foot-Passenger Ferry",
          "note": "Direct 1h 20m TER from Arras + FREE Balad'in shuttle to P&O."
        },
        {
          "name": "London St Pancras (Transfer)",
          "country": "United Kingdom",
          "coords": [
            51.5319,
            -0.1263
          ],
          "role": "Same-Station Transfer",
          "note": "Arrives 15:21 GMT via HS1; walk downstairs to Thameslink."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Direct Thameslink arrives Hitchin ~14:10 GMT Thu Dec 24 (6h before Christmas Eve rail shutdown)."
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            51.098,
            17.036
          ],
          [
            51.04,
            13.732
          ],
          [
            50.9725,
            11.0378
          ],
          [
            50.8,
            9.75
          ],
          [
            50.943,
            6.958
          ],
          [
            50.835,
            4.336
          ],
          [
            50.636,
            3.07
          ],
          [
            50.287,
            2.781
          ],
          [
            50.525,
            2.63
          ],
          [
            50.751,
            2.261
          ],
          [
            50.951,
            1.852
          ],
          [
            50.9665,
            1.8693
          ]
        ],
        [
          [
            51.1279,
            1.3264
          ],
          [
            51.1255,
            1.3055
          ],
          [
            51.14,
            0.875
          ],
          [
            51.44,
            0.32
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            50.9665,
            1.8693
          ],
          [
            51.04,
            1.58
          ],
          [
            51.1279,
            1.3264
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Erfurt",
          "mode": "rail",
          "modeLabel": "PKP IC (Wrocław) + DB",
          "duration": "9h 30m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              51.098,
              17.036
            ],
            [
              51.04,
              13.732
            ],
            [
              50.9725,
              11.0378
            ]
          ]
        },
        {
          "from": "Erfurt",
          "to": "Arras",
          "mode": "rail",
          "modeLabel": "DB ICE + TGV/TER",
          "duration": "7h 30m",
          "coords": [
            [
              50.9725,
              11.0378
            ],
            [
              50.8,
              9.75
            ],
            [
              50.943,
              6.958
            ],
            [
              50.835,
              4.336
            ],
            [
              50.636,
              3.07
            ],
            [
              50.287,
              2.781
            ]
          ]
        },
        {
          "from": "Arras",
          "to": "Calais Port",
          "mode": "rail",
          "modeLabel": "Direct SNCF TER + Balad'in",
          "duration": "1h 20m",
          "coords": [
            [
              50.287,
              2.781
            ],
            [
              50.525,
              2.63
            ],
            [
              50.751,
              2.261
            ],
            [
              50.951,
              1.852
            ],
            [
              50.9665,
              1.8693
            ]
          ]
        },
        {
          "from": "Calais",
          "to": "Dover",
          "mode": "sea",
          "modeLabel": "P&O Foot Ferry",
          "duration": "1h 30m",
          "coords": [
            [
              50.9665,
              1.8693
            ],
            [
              51.04,
              1.58
            ],
            [
              51.1279,
              1.3264
            ]
          ]
        },
        {
          "from": "Dover",
          "to": "St Pancras → Hitchin",
          "mode": "rail",
          "modeLabel": "Bus 66 + HS1 + Thameslink",
          "duration": "1h 55m",
          "coords": [
            [
              51.1279,
              1.3264
            ],
            [
              51.1255,
              1.3055
            ],
            [
              51.14,
              0.875
            ],
            [
              51.44,
              0.32
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "PKP Intercity (Warsaw → Wrocław)",
          "note": "Southern corridor (skips Berlin)",
          "url": "https://www.intercity.pl/en/"
        },
        {
          "label": "DB International (Wrocław/Dresden → Erfurt → Arras)",
          "note": "ICE + cross-border rail",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "SNCF Connect (Arras → Calais-Ville)",
          "note": "Direct 1h 20m TER train",
          "url": "https://www.sncf-connect.com/en-en"
        },
        {
          "label": "P&O Ferries (Calais → Dover Foot Passenger)",
          "note": "Online-only booking, 90m cutoff",
          "url": "https://www.poferries.com/en/routes/dover-to-calais"
        },
        {
          "label": "Southeastern / Thameslink (Dover → Hitchin)",
          "note": "HS1 + 33m Thameslink via St Pancras",
          "url": "https://www.southeasternrailway.co.uk"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 06:15 Southern Rail → Erfurt Final Market Night",
          "offsetDays": 0,
          "transitMeta": "~9h 30m PKP IC + DB (€60)",
          "operators": "PKP Intercity → Trilex/DB RE → DB ICE",
          "timeline": [
            {
              "time": "06:15 CET",
              "text": "Depart Warsaw southwest through Wrocław and Saxony (completely avoiding Berlin)."
            },
            {
              "time": "16:45 CET",
              "text": "Arrive Erfurt Hbf; explore the candlelit Krämerbrücke shop-bridge & Cathedral steps."
            }
          ],
          "highlight": "One of Germany's best-preserved medieval towns, glowing right before Christmas."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Erfurt → Arras Ville de Noël",
          "offsetDays": 1,
          "transitMeta": "~7h 30m ICE + TGV/TER (€78)",
          "operators": "DB ICE → NMBS/TGV → SNCF TER",
          "timeline": [
            {
              "time": "08:55 CET",
              "text": "Board ICE west via Kassel/Cologne (bypassing Frankfurt) and Brussels/Lille to Arras."
            },
            {
              "time": "16:30 CET",
              "text": "Arrive Arras; admire the illuminated Baroque gables of Place des Héros."
            }
          ],
          "highlight": "Feels like a quieter, French-Flemish miniature Bruges."
        },
        {
          "dayTitle": "Day 3 (Thu Dec 24 Xmas Eve): Easy 07:30 Arras TER → 10:35 Ferry → Hitchin",
          "offsetDays": 2,
          "transitMeta": "1h 15m Direct TER + 1h 30m Ferry + 1h 55m UK Rail",
          "operators": "SNCF TER → Balad'in → P&O 10:35 → HS1 → Thameslink",
          "timeline": [
            {
              "time": "07:30 CET",
              "text": "Relaxed direct SNCF TER from Arras straight into Calais-Ville (arr 08:45 CET)."
            },
            {
              "time": "08:50 CET",
              "text": "Balad'in shuttle / 8-min taxi to Calais Port before 09:05 strict P&O 10:35 check-in cutoff."
            },
            {
              "time": "10:35 CET → 11:05 GMT",
              "text": "Sail Calais → Dover (~€42 peak foot fare)."
            },
            {
              "time": "12:15 → 14:10 GMT",
              "text": "Bus 66 → Dover Priory → HS1 St Pancras (13:21) → 33m Thameslink arriving Hitchin ~14:10 GMT!"
            }
          ],
          "highlight": "Arras is one of the smartest Xmas Eve staging towns because you're only 75 minutes direct from Calais!"
        }
      ],
      "arrivalHour24": 14.2,
      "dec22Status": {
        "level": "available",
        "badge": "Xmas Eve Safe • Arras Is 1h 15m to Calais",
        "note": "Catch the final evening of Erfurt's Christmas Market on Tue Dec 22, sleep in Arras Wed Dec 23, and take an effortless 07:30 direct TER to Calais for Thu Dec 24's 10:35 AM P&O ferry → Hitchin ~14:10 GMT!"
      }
    },
    {
      "id": "rouen-dieppe-ferry",
      "number": 10,
      "tags": [
        "coach",
        "budget"
      ],
      "name": "Normandy Rouen Stroll & Dieppe Harbour → DFDS Ferry",
      "badge": "⚠ Fixed for Xmas Eve 07:00 DFDS Ferry",
      "color": "#4F46E5",
      "colorSoft": "rgba(79, 70, 229, 0.12)",
      "modesSummary": "Overnight FlixBus • TER • DFDS 4h Ferry • Southern • Thameslink",
      "transfersSummary": "Bus → Rouen → TER → DFDS → Southern → Tube → Thameslink",
      "daysCount": 3,
      "nightsCount": 2,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Zachodnia",
      "departureTimeLabel": "08:30 CET (Morning Bus)",
      "overnightSummary": "Coach Night + Dieppe Harbour Hotel (FR)",
      "ferryOperator": "Dieppe → Newhaven (DFDS 4h Foot Ferry)",
      "ferrySummary": "4h Normandy–Sussex sea crossing",
      "transitHours": 27,
      "ferryHours": 5.5,
      "restHours": 16.25,
      "totalDoorToDoorHours": 48.75,
      "arrivalStation": "Hitchin Station (via Victoria)",
      "arrivalTimeLabel": "~13:15 GMT",
      "arrivalDayOffset": 2,
      "baseCosts": {
        "continental": 185,
        "seaFerry": 55,
        "ukLocal": 48,
        "hotels": 115,
        "food": 68
      },
      "costRange": [
        400,
        555
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 3,
        "budget": 4
      },
      "summary": "FIXED for Christmas Eve's real DFDS timetable! On Dec 24, DFDS sails early from Dieppe (~07:00 CET) before Rouen's first morning train (06:46). So arrive Rouen Wed Dec 23 afternoon to see Monet's Gothic Cathedral, then ride the 1h evening TER to sleep right in Dieppe harbour — walking onto the 07:00 DFDS ferry to arrive Hitchin by ~13:15 GMT Thu Dec 24!",
      "pros": [
        "True 4-hour ocean ferry voyage on the Alabaster Coast (20% DFDS discount for students / under-26!)",
        "Rouen's half-timbered lanes & Gothic Cathedral look magical at Christmas",
        "Newhaven Harbour train station sits directly at the ferry exit — zero port buses needed in the UK"
      ],
      "cons": [
        "Dieppe–Newhaven only runs ~2–3 sailings per day — check winter timetable carefully",
        "Dieppe station to ferry terminal is a ~20-minute flat riverside walk (or quick €8 taxi)"
      ],
      "stops": [
        {
          "name": "Warszawa Zachodnia",
          "country": "Poland",
          "coords": [
            52.2196,
            20.9628
          ],
          "role": "Coach Departure",
          "note": "08:30 CET Tue Dec 22 morning FlixBus (via Paris/Lille) toward Normandy."
        },
        {
          "name": "Rouen (Overnight)",
          "country": "France",
          "coords": [
            49.4488,
            1.0939
          ],
          "role": "Scenic Hotel Stop",
          "note": "Arrive Rouen Wed Dec 23 midday; stroll Gothic Cathedral & old town, then take evening 1h TER to Dieppe!"
        },
        {
          "name": "Dieppe Ferry Terminal",
          "country": "France",
          "coords": [
            49.9278,
            1.0846
          ],
          "role": "DFDS Sea Port",
          "note": "SLEEP IN DIEPPE HARBOUR Wed night Dec 23! Walk onto DFDS ~07:00 CET Thu Dec 24 ferry (check-in 06:00)."
        },
        {
          "name": "Newhaven Harbour",
          "country": "United Kingdom",
          "coords": [
            50.7897,
            0.0566
          ],
          "role": "UK Rail & Port",
          "note": "Clear UK border; board Southern train right beside the terminal."
        },
        {
          "name": "London Victoria (Transfer)",
          "country": "United Kingdom",
          "coords": [
            51.4952,
            -0.1439
          ],
          "role": "Tube Transfer",
          "note": "Southern rail arrives ~17:35 GMT; hop on Victoria Line Tube (10 min) to King's Cross St Pancras."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Arrive Hitchin Station ~13:15 GMT Thu Dec 24 — nearly 7h before UK Christmas Eve rail shutdown!"
        }
      ],
      "coachSegments": [
        [
          [
            52.2196,
            20.9628
          ],
          [
            52.39,
            16.91
          ],
          [
            52.33,
            13.38
          ],
          [
            52.37,
            9.73
          ],
          [
            51.51,
            7.46
          ],
          [
            50.835,
            4.336
          ],
          [
            50.6365,
            3.0706
          ],
          [
            49.894,
            2.295
          ],
          [
            49.4488,
            1.0939
          ]
        ]
      ],
      "railSegments": [
        [
          [
            49.4488,
            1.0939
          ],
          [
            49.68,
            1.12
          ],
          [
            49.922,
            1.0775
          ],
          [
            49.9278,
            1.0846
          ]
        ],
        [
          [
            50.7897,
            0.0566
          ],
          [
            50.874,
            0.011
          ],
          [
            51,
            -0.105
          ],
          [
            51.4952,
            -0.1439
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "seaSegments": [
        [
          [
            49.9278,
            1.0846
          ],
          [
            50.35,
            0.56
          ],
          [
            50.7897,
            0.0566
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Rouen",
          "mode": "coach",
          "modeLabel": "Overnight FlixBus",
          "duration": "23h 00m",
          "coords": [
            [
              52.2196,
              20.9628
            ],
            [
              52.39,
              16.91
            ],
            [
              52.33,
              13.38
            ],
            [
              52.37,
              9.73
            ],
            [
              51.51,
              7.46
            ],
            [
              50.835,
              4.336
            ],
            [
              50.6365,
              3.0706
            ],
            [
              49.894,
              2.295
            ],
            [
              49.4488,
              1.0939
            ]
          ]
        },
        {
          "from": "Rouen",
          "to": "Dieppe Port",
          "mode": "rail",
          "modeLabel": "Direct SNCF TER",
          "duration": "45m",
          "coords": [
            [
              49.4488,
              1.0939
            ],
            [
              49.68,
              1.12
            ],
            [
              49.922,
              1.0775
            ],
            [
              49.9278,
              1.0846
            ]
          ]
        },
        {
          "from": "Dieppe",
          "to": "Newhaven",
          "mode": "sea",
          "modeLabel": "DFDS 4h Foot Ferry",
          "duration": "4h 00m",
          "coords": [
            [
              49.9278,
              1.0846
            ],
            [
              50.35,
              0.56
            ],
            [
              50.7897,
              0.0566
            ]
          ]
        },
        {
          "from": "Newhaven",
          "to": "Victoria → Hitchin",
          "mode": "rail",
          "modeLabel": "Southern + Tube + Thameslink",
          "duration": "2h 30m",
          "coords": [
            [
              50.7897,
              0.0566
            ],
            [
              50.874,
              0.011
            ],
            [
              51,
              -0.105
            ],
            [
              51.4952,
              -0.1439
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "FlixBus (Warsaw → Rouen)",
          "note": "Overnight coach via Belgium",
          "url": "https://www.flixbus.co.uk/"
        },
        {
          "label": "SNCF Connect (Rouen → Dieppe)",
          "note": "Direct 45-min TER train",
          "url": "https://www.sncf-connect.com/en-en"
        },
        {
          "label": "DFDS Seaways (Dieppe → Newhaven Foot Ferry)",
          "note": "4h ferry (20% student/U26 discount)",
          "url": "https://www.dfds.com/en-gb/passenger-ferries/ferry-crossings/ferries-to-uk/dieppe-newhaven"
        },
        {
          "label": "Southern Railway (Newhaven → Victoria → Hitchin)",
          "note": "Through-ticket incl. London Tube",
          "url": "https://www.southernrailway.com"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Morning Coach from Warsaw",
          "offsetDays": 0,
          "transitMeta": "Morning FlixBus (~25h to Rouen, ~€170 next-day)",
          "operators": "FlixBus (Warszawa Zachodnia → Rouen)",
          "timeline": [
            {
              "time": "08:30 CET",
              "text": "Depart Warszawa Zachodnia on morning FlixBus toward northern France/Normandy."
            },
            {
              "time": "Overnight",
              "text": "Travel overnight across Germany & Belgium into Normandy."
            }
          ],
          "highlight": "Prefer rail? Take Tue 04:58 EC 248 → Paris/Lille → Rouen, arriving Tue night (or Wed morning)."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Rouen Afternoon Stroll → Evening TER to Dieppe Hotel",
          "offsetDays": 1,
          "transitMeta": "Arrive Rouen ~10:30 CET + 1h Evening TER to Dieppe (€15)",
          "operators": "SNCF TER Nomad + Dieppe Harbourfront Hotel (€115)",
          "timeline": [
            {
              "time": "10:30–17:00 CET",
              "text": "Store bags near Rouen-Rive-Droite, explore Notre-Dame Cathedral, Gros-Horloge & timber-framed alleys."
            },
            {
              "time": "17:45 → 18:45 CET",
              "text": "Take 1-hour direct TER Nomad train to Dieppe so you're already beside the ferry port!"
            },
            {
              "time": "Evening",
              "text": "Enjoy Normandy seafood dinner by Dieppe harbour and sleep 10 min from DFDS Gare Maritime."
            }
          ],
          "highlight": "WHY THIS CHANGE MATTERS: Rouen's first morning TER leaves at 06:46 (arr 07:46) — too late for DFDS's ~07:00 Christmas Eve sailing!"
        },
        {
          "dayTitle": "Day 3 (Thu Dec 24 Xmas Eve): DFDS 07:00 Ferry → Newhaven → Hitchin",
          "offsetDays": 2,
          "transitMeta": "4h DFDS Ferry + 2h 30m UK Rail (Early Xmas Eve Arrival!)",
          "operators": "DFDS → Southern Rail → London Bridge → Direct Thameslink",
          "timeline": [
            {
              "time": "06:00 CET",
              "text": "Easy walk/5-min taxi from Dieppe hotel to DFDS terminal (check-in closes 45–60 min pre-sailing)."
            },
            {
              "time": "07:00 CET → 10:00 GMT",
              "text": "Sail 4 hours across the Channel on DFDS (~€55 peak; 20% student/youth discount available)."
            },
            {
              "time": "10:40 → 13:15 GMT",
              "text": "Newhaven Town → Lewes → London Bridge → direct Thameslink straight to Hitchin (~13:15 GMT — nearly 7h before Christmas Eve rail shutdown!)."
            }
          ],
          "highlight": "Check exact tidal departure time on dfds.com tonight (winter Dec 24 slot runs ~06:00–07:00 CET)."
        }
      ],
      "arrivalHour24": 13.25,
      "dec22Status": {
        "level": "adapted",
        "badge": "⚠ Xmas Eve Fix: Sleep in Dieppe, Not Rouen!",
        "note": "CRITICAL TIMETABLE FIX: On Thu Dec 24, DFDS Dieppe→Newhaven sails early (~07:00 CET) BEFORE Rouen's first 06:46 TER train! Stroll Rouen Wed afternoon, take evening TER to Dieppe harbour hotel, and walk straight onto the 07:00 ferry → Hitchin ~13:15 GMT."
      }
    },
    {
      "id": "canterbury-uk-overnight",
      "number": 11,
      "tags": [
        "coach",
        "budget"
      ],
      "name": "UK-Side Overnight in Medieval Canterbury",
      "badge": "Zero Xmas Eve Ferry Risk • UK Sleep!",
      "color": "#059669",
      "colorSoft": "rgba(5, 150, 105, 0.12)",
      "modesSummary": "Overnight FlixBus • TER • P&O Evening Ferry • HS1 Train",
      "transfersSummary": "Bus → TER → Evening Ferry → Canterbury Hotel → HS1",
      "daysCount": 3,
      "nightsCount": 2,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Zachodnia",
      "departureTimeLabel": "08:45 CET (Morning Bus)",
      "overnightSummary": "Coach Night + Canterbury Hotel (UK)",
      "ferryOperator": "Calais → Dover (P&O Evening Foot Ferry)",
      "ferrySummary": "1h 30m evening ferry (sleep in UK!)",
      "transitHours": 25.25,
      "ferryHours": 3.5,
      "restHours": 13.5,
      "totalDoorToDoorHours": 42.25,
      "arrivalStation": "Hitchin Station (via St Pancras)",
      "arrivalTimeLabel": "~10:15 GMT",
      "arrivalDayOffset": 2,
      "baseCosts": {
        "continental": 145,
        "seaFerry": 42,
        "ukLocal": 53,
        "hotels": 120,
        "food": 65
      },
      "costRange": [
        365,
        500
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 4,
        "budget": 4
      },
      "summary": "Clear the English Channel a full day early! Cross France and the Dover Strait on Day 2 afternoon, then sleep inside the ancient walls of Canterbury — famous for its UNESCO Cathedral, cobbled lanes, and cozy English pubs — before a calm morning HS1 + Thameslink connection reaching Hitchin by ~10:40 GMT.",
      "pros": [
        "Zero ferry or border risk on Dec 22 — you are already in England the night before",
        "Waking up in cobbled Canterbury with a traditional English breakfast and calm ride to Hitchin",
        "Arrives Hitchin Station at ~10:40 GMT"
      ],
      "cons": [
        "Day 2 moves briskly from Lille/Calais onto the afternoon ferry to reach Canterbury by dinner",
        "Winter evening Channel crossings have twilight/night views instead of bright midday cliffs"
      ],
      "stops": [
        {
          "name": "Warszawa Zachodnia",
          "country": "Poland",
          "coords": [
            52.2196,
            20.9628
          ],
          "role": "Coach Departure",
          "note": "08:45 CET Tue Dec 22 morning FlixBus from Warszawa Zachodnia toward Lille/Brussels."
        },
        {
          "name": "Calais-Ville & Port",
          "country": "France",
          "coords": [
            50.9665,
            1.8693
          ],
          "role": "Afternoon Ferry",
          "note": "TER from Lille → FREE Balad'in shuttle → P&O 16:55 CET ferry."
        },
        {
          "name": "Canterbury (Overnight)",
          "country": "United Kingdom",
          "coords": [
            51.2802,
            1.0789
          ],
          "role": "UK Cathedral Hotel",
          "note": "20 min by train from Dover Priory; UNESCO Cathedral walls & festive lights; hotel ~€100."
        },
        {
          "name": "London St Pancras (Transfer)",
          "country": "United Kingdom",
          "coords": [
            51.5319,
            -0.1263
          ],
          "role": "Same-Station Transfer",
          "note": "55-min HS1 arrives 09:51 GMT; walk downstairs to Thameslink."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Arrive Hitchin Station ~10:15 GMT Thu Dec 24 morning — zero Christmas Eve pressure!"
        }
      ],
      "coachSegments": [
        [
          [
            52.2196,
            20.9628
          ],
          [
            52.39,
            16.91
          ],
          [
            52.33,
            13.38
          ],
          [
            52.37,
            9.73
          ],
          [
            51.51,
            7.46
          ],
          [
            50.835,
            4.336
          ],
          [
            50.6365,
            3.0706
          ]
        ]
      ],
      "railSegments": [
        [
          [
            50.6365,
            3.0706
          ],
          [
            50.751,
            2.261
          ],
          [
            50.951,
            1.852
          ],
          [
            50.9665,
            1.8693
          ]
        ],
        [
          [
            51.1279,
            1.3264
          ],
          [
            51.1255,
            1.3055
          ],
          [
            51.2802,
            1.0789
          ],
          [
            51.44,
            0.32
          ],
          [
            51.5319,
            -0.1263
          ],
          [
            51.9018,
            -0.207
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "seaSegments": [
        [
          [
            50.9665,
            1.8693
          ],
          [
            51.04,
            1.58
          ],
          [
            51.1279,
            1.3264
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Lille",
          "mode": "coach",
          "modeLabel": "Overnight FlixBus",
          "duration": "21h 30m",
          "coords": [
            [
              52.2196,
              20.9628
            ],
            [
              52.39,
              16.91
            ],
            [
              52.33,
              13.38
            ],
            [
              52.37,
              9.73
            ],
            [
              51.51,
              7.46
            ],
            [
              50.835,
              4.336
            ],
            [
              50.6365,
              3.0706
            ]
          ]
        },
        {
          "from": "Lille",
          "to": "Calais Port",
          "mode": "rail",
          "modeLabel": "Direct SNCF TER + Balad'in",
          "duration": "1h 15m",
          "coords": [
            [
              50.6365,
              3.0706
            ],
            [
              50.751,
              2.261
            ],
            [
              50.951,
              1.852
            ],
            [
              50.9665,
              1.8693
            ]
          ]
        },
        {
          "from": "Calais",
          "to": "Dover",
          "mode": "sea",
          "modeLabel": "P&O Evening Foot Ferry",
          "duration": "1h 30m",
          "coords": [
            [
              50.9665,
              1.8693
            ],
            [
              51.04,
              1.58
            ],
            [
              51.1279,
              1.3264
            ]
          ]
        },
        {
          "from": "Dover",
          "to": "Canterbury",
          "mode": "rail",
          "modeLabel": "Bus 66 + Southeastern",
          "duration": "35m",
          "coords": [
            [
              51.1279,
              1.3264
            ],
            [
              51.1255,
              1.3055
            ],
            [
              51.2802,
              1.0789
            ]
          ]
        },
        {
          "from": "Canterbury",
          "to": "St Pancras → Hitchin",
          "mode": "rail",
          "modeLabel": "HS1 + Thameslink",
          "duration": "1h 40m",
          "coords": [
            [
              51.2802,
              1.0789
            ],
            [
              51.44,
              0.32
            ],
            [
              51.5319,
              -0.1263
            ],
            [
              51.9018,
              -0.207
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "FlixBus (Warsaw → Lille)",
          "note": "Overnight westbound coach",
          "url": "https://www.flixbus.co.uk/"
        },
        {
          "label": "SNCF Connect (Lille → Calais-Ville)",
          "note": "Direct 1h 15m TER train",
          "url": "https://www.sncf-connect.com/en-en"
        },
        {
          "label": "P&O Ferries (Calais → Dover Evening Ferry)",
          "note": "Online-only booking, 90m cutoff",
          "url": "https://www.poferries.com/en/routes/dover-to-calais"
        },
        {
          "label": "Southeastern / Thameslink (Dover → Canterbury → Hitchin)",
          "note": "HS1 + 33m Thameslink via St Pancras",
          "url": "https://www.southeasternrailway.co.uk"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Morning Coach from Warsaw",
          "offsetDays": 0,
          "transitMeta": "Morning FlixBus (~22h to Lille, ~€125 next-day)",
          "operators": "FlixBus (Warszawa Zachodnia → Lille Europe)",
          "timeline": [
            {
              "time": "08:45 CET",
              "text": "Depart Warszawa Zachodnia on morning FlixBus toward northern France/Belgium."
            },
            {
              "time": "Overnight",
              "text": "Cross Poland & Germany overnight arriving Lille Wed morning."
            }
          ],
          "highlight": "All-rail swap: Take Tue 04:58 EC 248 to Lille/Ghent instead of coach (adds ~€65)."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Lille Lunch → 19:00 P&O Ferry → Canterbury UK Hotel",
          "offsetDays": 1,
          "transitMeta": "1h 15m TER + 1h 30m P&O Ferry + 35m Dover→Canterbury",
          "operators": "SNCF TER → Balad'in → P&O 19:00 → Bus 66 → Southeastern",
          "timeline": [
            {
              "time": "09:30–15:30 CET",
              "text": "Arrive Lille; relax, grab French lunch & stroll Vieux-Lille."
            },
            {
              "time": "15:45 → 17:00 CET",
              "text": "Direct TER Lille Flandres → Calais-Ville (~€20), then Balad'in/taxi to Calais Port before 17:30 cutoff!"
            },
            {
              "time": "19:00 CET → 19:30 GMT",
              "text": "Evening P&O foot-passenger ferry (~€42 peak) across the Channel; clear UK border in Dover."
            },
            {
              "time": "20:15 → 21:00 GMT",
              "text": "Bus 66 to Dover Priory + 20-min train to Canterbury East; check into cozy UK hotel (€120)."
            }
          ],
          "highlight": "Going to sleep already inside the UK on Dec 23 eliminates every Christmas Eve ferry & border risk!"
        },
        {
          "dayTitle": "Day 3 (Thu Dec 24 Xmas Eve): Canterbury Cathedral Walk → Hitchin 10:15 AM",
          "offsetDays": 2,
          "transitMeta": "55m HS1 + 33m Thameslink (~€43)",
          "operators": "Southeastern HS1 → St Pancras → Direct Thameslink",
          "timeline": [
            {
              "time": "07:45 GMT",
              "text": "Crisp Christmas Eve walk past Canterbury Cathedral & medieval Westgate Towers."
            },
            {
              "time": "08:30 → 09:26 GMT",
              "text": "High-Speed 1 train Canterbury West → London St Pancras International."
            },
            {
              "time": "09:42 → 10:15 GMT",
              "text": "Walk downstairs inside St Pancras for direct 33-min Thameslink straight to Hitchin Station!"
            }
          ],
          "highlight": "Arrives Hitchin at 10:15 AM on Christmas Eve — nearly 10 hours before UK trains stop!"
        }
      ],
      "arrivalHour24": 10.25,
      "dec22Status": {
        "level": "best",
        "badge": "Zero Xmas Eve Ferry Risk • UK Overnight",
        "note": "Cross the Channel on Wed Dec 23 evening (19:00 P&O), sleep in medieval Canterbury ALREADY INSIDE THE UK, and glide into Hitchin at 10:15 AM on Christmas Eve — immune to Dec 24 ferry cutoffs!"
      }
    },
    {
      "id": "delft-daytime-stena",
      "number": 12,
      "tags": [
        "rail",
        "sleeper",
        "tomorrow-best"
      ],
      "name": "Delft Canal Hotel + Stena DAYTIME Ferry (No Cabin Needed!)",
      "badge": "NEW Backup • Zero Cabin Sold-Out Risk",
      "color": "#0284C7",
      "colorSoft": "rgba(2, 132, 199, 0.12)",
      "modesSummary": "PKP EC 246/48 • DB ICE • Delft Hotel • Stena 14:15 Day Ferry • Cambridge → Hitchin",
      "transfersSummary": "Relaxed Tue AM Train → Delft Hotel → Daylight Sea Ferry → Hitchin Wed",
      "daysCount": 2,
      "nightsCount": 1,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "06:58 CET (EC 246)",
      "overnightSummary": "Delft Canal Hotel (Tue Night Dec 22)",
      "ferryOperator": "Hook of Holland → Harwich (Stena 14:15 DAYTIME Ferry)",
      "ferrySummary": "6h 30m North Sea daylight crossing (NO cabin required!)",
      "transitHours": 16.5,
      "ferryHours": 8,
      "restHours": 16,
      "totalDoorToDoorHours": 40.5,
      "arrivalStation": "Hitchin Station (via Cambridge)",
      "arrivalTimeLabel": "~22:45 GMT",
      "arrivalHour24": 22.75,
      "arrivalDayOffset": 1,
      "baseCosts": {
        "continental": 180,
        "seaFerry": 98,
        "ukLocal": 22,
        "hotels": 125,
        "food": 70
      },
      "costRange": [
        425,
        580
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 5,
        "budget": 4
      },
      "dec22Status": {
        "level": "best",
        "badge": "NEW Alternative • No Cabin Needed!",
        "note": "Built specifically in case Stena overnight cabins are sold out tonight! Leave Tue at a civilized 06:58 (or 08:58), sleep in gorgeous Delft Tue night, sail Wed Dec 23 at 14:15 in daylight (no mandatory cabin!), and reach Hitchin Wed night skipping London!"
      },
      "summary": "The #1 last-minute problem on Dec 22–23 is sold-out overnight ferry cabins — and this brand-new alternative eliminates that risk completely! Leave Warsaw at a comfortable 06:58 (or 08:58) Tue morning, sleep overnight in picturesque Delft (avoiding Amsterdam), enjoy a relaxed Dutch canal morning, then board Stena Line's 14:15 DAYTIME superferry on Wed Dec 23 (no cabin required!) straight to Harwich → Cambridge → Hitchin!",
      "pros": [
        "Immune to sold-out overnight cabins — daytime 14:15 Stena crossing only needs a standard foot/Rail&Sail ticket!",
        "Civilized 06:58 or 08:58 Tue morning departure from Warszawa Centralna (no 04:58 alarm!)",
        "Full cozy hotel night + morning stroll in candlelit Delft without entering Amsterdam",
        "Skips London completely via Harwich → Cambridge → Hitchin on Wed Dec 23 (normal UK rail evening)"
      ],
      "cons": [
        "Late evening arrival into Hitchin (~22:45 GMT Wed Dec 23 — verify evening Harwich→Cambridge connection)",
        "Only works on Wed Dec 23 (do NOT take the 14:15 boat on Christmas Eve Dec 24 because evening UK trains close early!)"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "06:58 CET EC 246 (or 08:58 EC 48) — comfortable morning start!"
        },
        {
          "name": "Berlin Hbf (Transfer)",
          "country": "Germany",
          "coords": [
            52.5251,
            13.3694
          ],
          "role": "Platform Change",
          "note": "12:07 CET arrival; switch onto westbound DB ICE/IC toward Netherlands."
        },
        {
          "name": "Delft (Overnight Hotel)",
          "country": "Netherlands",
          "coords": [
            52.0067,
            4.3563
          ],
          "role": "Scenic Hotel Night",
          "note": "Arrive ~21:00 Tue Dec 22; sleep in historic Delft & explore canals Wed morning!"
        },
        {
          "name": "Hoek van Holland Haven",
          "country": "Netherlands",
          "coords": [
            51.9746,
            4.1292
          ],
          "role": "Daytime Ferry Port",
          "note": "RET Metro Line B arrives ~12:50; board Stena Line 14:15 CET daytime superferry (NO cabin needed!)."
        },
        {
          "name": "Harwich International",
          "country": "United Kingdom",
          "coords": [
            51.9465,
            1.2537
          ],
          "role": "UK Rail & Ferry Port",
          "note": "Dock 19:45 GMT Wed Dec 23; clear UK Border Force & step onto evening Greater Anglia train."
        },
        {
          "name": "Cambridge (Transfer)",
          "country": "United Kingdom",
          "coords": [
            52.1942,
            0.1376
          ],
          "role": "UK Rail Hub",
          "note": "Switch onto direct evening Great Northern train (~35 min) straight to Hitchin."
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Arrive ~22:45 GMT Wed Dec 23 — skips London completely!"
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.3767,
            9.741
          ],
          [
            52.09,
            5.11
          ],
          [
            51.9244,
            4.4692
          ],
          [
            52.0067,
            4.3563
          ],
          [
            51.9244,
            4.4692
          ],
          [
            51.9746,
            4.1292
          ]
        ],
        [
          [
            51.9465,
            1.2537
          ],
          [
            52.051,
            1.144
          ],
          [
            52.1942,
            0.1376
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            51.9746,
            4.1292
          ],
          [
            51.97,
            2.7
          ],
          [
            51.9465,
            1.2537
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Delft",
          "mode": "rail",
          "modeLabel": "PKP EC 246 + DB ICE/IC",
          "duration": "14h 00m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.3767,
              9.741
            ],
            [
              52.09,
              5.11
            ],
            [
              51.9244,
              4.4692
            ],
            [
              52.0067,
              4.3563
            ]
          ]
        },
        {
          "from": "Delft",
          "to": "Hook of Holland",
          "mode": "rail",
          "modeLabel": "NS + RET Metro B",
          "duration": "45m",
          "coords": [
            [
              52.0067,
              4.3563
            ],
            [
              51.9244,
              4.4692
            ],
            [
              51.9746,
              4.1292
            ]
          ]
        },
        {
          "from": "Hook of Holland",
          "to": "Harwich",
          "mode": "sea",
          "modeLabel": "Stena 14:15 Day Ferry (No Cabin!)",
          "duration": "6h 30m",
          "coords": [
            [
              51.9746,
              4.1292
            ],
            [
              51.97,
              2.7
            ],
            [
              51.9465,
              1.2537
            ]
          ]
        },
        {
          "from": "Harwich",
          "to": "Cambridge → Hitchin",
          "mode": "rail",
          "modeLabel": "Greater Anglia + Great Northern",
          "duration": "2h 30m",
          "coords": [
            [
              51.9465,
              1.2537
            ],
            [
              52.051,
              1.144
            ],
            [
              52.1942,
              0.1376
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Delft Rail)",
          "note": "EC 246 (06:58) / EC 48 (08:58)",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "FlixBus (Budget Tue 04:35 AM Bus Alt)",
          "note": "Warsaw → Rotterdam (~€115)",
          "url": "https://www.flixbus.co.uk/"
        },
        {
          "label": "Stena Line Rail & Sail (14:15 Day Ferry)",
          "note": "NO cabin required on Wed Dec 23!",
          "url": "https://www.stenaline.co.uk/rail-and-sail/to-holland"
        },
        {
          "label": "Great Northern (Cambridge → Hitchin)",
          "note": "Evening 35-min direct train",
          "url": "https://www.greatnorthernrail.com"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 06:58 Train → Overnight in Delft",
          "offsetDays": 0,
          "transitMeta": "14h 00m Rail (~€180 next-day) + Delft Hotel (€125)",
          "operators": "PKP EC 246 → DB ICE/IC → NS Sprinter to Delft",
          "timeline": [
            {
              "time": "06:58 CET",
              "text": "Depart Warszawa Centralna on EC 246 (or 08:58 EC 48!) to Berlin Hbf (12:07 CET)."
            },
            {
              "time": "12:30 → 20:48 CET",
              "text": "Westbound DB ICE/IC via Hannover/Utrecht to Rotterdam Centraal, then 13-min NS train to Delft."
            },
            {
              "time": "21:10 CET",
              "text": "Check into your Delft hotel (~€125) and enjoy a calm evening walk beside illuminated brick canals."
            }
          ],
          "highlight": "Budget swap: Catch Tue 04:35 CET morning FlixBus Warsaw → Rotterdam (~€115) if next-day DB tickets spike."
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Delft Morning → Stena 14:15 Day Ferry → Hitchin",
          "offsetDays": 1,
          "transitMeta": "45m Metro + 6h 30m Daylight Ferry + 2h 30m UK Rail",
          "operators": "RET Metro B → Stena Line 14:15 → Greater Anglia → Great Northern",
          "timeline": [
            {
              "time": "08:30–11:45 CET",
              "text": "Relaxed morning coffee, Dutch pancakes & Vermeer square walk in Delft!"
            },
            {
              "time": "12:00 CET",
              "text": "NS + RET Metro Line B straight to Hoek van Holland Haven (check-in opens 12:30, closes 13:30)."
            },
            {
              "time": "14:15 CET → 19:45 GMT",
              "text": "Sail across the North Sea in daylight (~€98 Rail & Sail — NO cabin required! Optional Stena Plus lounge +€24)."
            },
            {
              "time": "20:18 → 22:45 GMT",
              "text": "Greater Anglia Harwich → Ipswich → Cambridge + direct Great Northern arriving Hitchin ~22:45 GMT Wed Dec 23!"
            }
          ],
          "highlight": "WARNING: Only use the 14:15 daytime crossing on Wed Dec 23 — on Christmas Eve (Dec 24), UK trains stop around ~20:00 before this ferry's connections finish!"
        }
      ]
    },
    {
      "id": "utrecht-dfds-newcastle",
      "number": 13,
      "tags": [
        "rail",
        "sleeper"
      ],
      "name": "Utrecht Canals + DFDS IJmuiden–Newcastle → Direct ECML to Hitchin",
      "badge": "NEW North Sea Backup • Skips London!",
      "color": "#4F46E5",
      "colorSoft": "rgba(79, 70, 229, 0.12)",
      "modesSummary": "PKP EC 246/48 • DB ICE • Utrecht Hotel • DFDS Overnight Ferry • LNER ECML → Hitchin",
      "transfersSummary": "Tue AM Rail → Utrecht → DFDS Newcastle Ferry → Straight South to Hitchin!",
      "daysCount": 3,
      "nightsCount": 2,
      "recommendedDepDate": "2026-12-22",
      "departureStation": "Warszawa Centralna",
      "departureTimeLabel": "06:58 CET (EC 246)",
      "overnightSummary": "Utrecht Hotel (Tue) + DFDS Cabin (Wed)",
      "ferryOperator": "IJmuiden → Newcastle (DFDS 16h 45m; or P&O Rotterdam→Hull)",
      "ferrySummary": "16h 45m North Sea mini-cruise ferry",
      "transitHours": 16.5,
      "ferryHours": 18,
      "restHours": 21,
      "totalDoorToDoorHours": 55.5,
      "arrivalStation": "Hitchin Station (via East Coast Main Line)",
      "arrivalTimeLabel": "~13:30 GMT",
      "arrivalHour24": 13.5,
      "arrivalDayOffset": 2,
      "baseCosts": {
        "continental": 180,
        "seaFerry": 190,
        "ukLocal": 68,
        "hotels": 125,
        "food": 85
      },
      "costRange": [
        555,
        760
      ],
      "ratings": {
        "scenic": 5,
        "comfort": 5,
        "budget": 2
      },
      "dec22Status": {
        "level": "available",
        "badge": "NEW Backup • Direct Down Hitchin's ECML!",
        "note": "Ultimate backup if Stena Harwich & P&O Calais are full tonight! Sail Wed Dec 23 17:30 DFDS IJmuiden→Newcastle (or P&O Rotterdam→Hull 20:30), then ride LNER straight down the East Coast Main Line to Hitchin by ~13:30 GMT Christmas Eve!"
      },
      "summary": "A brilliant Hitchin-specific alternative if both Hook of Holland–Harwich and Calais–Dover sell out tonight! Because Hitchin sits directly on Britain's East Coast Main Line (ECML), arriving via northern England by overnight North Sea cruise-ferry (DFDS IJmuiden → Newcastle or P&O Rotterdam → Hull) lets you ride fast LNER trains straight south to Peterborough/Stevenage → Hitchin by ~13:30 GMT on Christmas Eve — zero London transfers!",
      "pros": [
        "Complete backup corridor if Stena Harwich & P&O Calais are sold out tonight",
        "DFDS North Sea ships (KING/PRINCESS SEAWAYS) offer restaurants, bars, cinema & private en-suite cabins",
        "Newcastle/Hull feed directly south onto Hitchin's own East Coast Main Line — zero London Underground!",
        "Arrives Hitchin ~13:30 GMT on Thu Dec 24 (6.5+ hours before UK Christmas Eve rail shutdown)"
      ],
      "cons": [
        "Longer sea crossing (16h 45m) & higher last-minute UK LNER + ferry cabin cost (~€648)",
        "Requires DFDS port coach transfer from Amsterdam Centraal (no overnight stay in Amsterdam — sleep in Utrecht!)"
      ],
      "stops": [
        {
          "name": "Warszawa Centralna",
          "country": "Poland",
          "coords": [
            52.2288,
            21.0033
          ],
          "role": "Train Departure",
          "note": "06:58 CET EC 246 (or 08:58 EC 48) toward Berlin Hbf."
        },
        {
          "name": "Utrecht (Night 1 Hotel)",
          "country": "Netherlands",
          "coords": [
            52.0907,
            5.1214
          ],
          "role": "Scenic Canal Hotel",
          "note": "Arrive ~19:42 Tue Dec 22; enjoy Oudegracht sunken canals & avoid staying in Amsterdam!"
        },
        {
          "name": "IJmuiden Ferry Terminal",
          "country": "Netherlands",
          "coords": [
            52.4622,
            4.5675
          ],
          "role": "DFDS North Sea Port",
          "note": "25m train Utrecht→Amsterdam + DFDS shuttle coach; strict 16:45 check-in for 17:30 Wed Dec 23 sailing."
        },
        {
          "name": "Newcastle (North Shields)",
          "country": "United Kingdom",
          "coords": [
            55.001,
            -1.448
          ],
          "role": "UK Ferry Port",
          "note": "Dock 09:15 GMT Thu Dec 24; DFDS shuttle coach right to Newcastle Central Station."
        },
        {
          "name": "Peterborough / Stevenage (ECML)",
          "country": "United Kingdom",
          "coords": [
            52.575,
            -0.2505
          ],
          "role": "Quick ECML Change",
          "note": "Fast LNER down the East Coast Main Line → 1 stop Great Northern into Hitchin!"
        },
        {
          "name": "Hitchin Station (Finish)",
          "country": "United Kingdom",
          "coords": [
            51.9532,
            -0.2646
          ],
          "role": "Final Destination",
          "note": "Arrive ~13:30 GMT Thu Dec 24 — 6.5h before UK Christmas Eve rail shutdown!"
        }
      ],
      "railSegments": [
        [
          [
            52.2288,
            21.0033
          ],
          [
            52.408,
            16.912
          ],
          [
            52.5251,
            13.3694
          ],
          [
            52.3767,
            9.741
          ],
          [
            52.0907,
            5.1214
          ],
          [
            52.379,
            4.9
          ],
          [
            52.4622,
            4.5675
          ]
        ],
        [
          [
            55.001,
            -1.448
          ],
          [
            54.9685,
            -1.617
          ],
          [
            53.958,
            -1.093
          ],
          [
            52.575,
            -0.2505
          ],
          [
            51.9532,
            -0.2646
          ]
        ]
      ],
      "coachSegments": [],
      "seaSegments": [
        [
          [
            52.4622,
            4.5675
          ],
          [
            53.75,
            1.8
          ],
          [
            55.001,
            -1.448
          ]
        ]
      ],
      "legs": [
        {
          "from": "Warsaw",
          "to": "Utrecht",
          "mode": "rail",
          "modeLabel": "PKP EC 246 + DB ICE/IC",
          "duration": "12h 44m",
          "coords": [
            [
              52.2288,
              21.0033
            ],
            [
              52.408,
              16.912
            ],
            [
              52.5251,
              13.3694
            ],
            [
              52.3767,
              9.741
            ],
            [
              52.0907,
              5.1214
            ]
          ]
        },
        {
          "from": "Utrecht",
          "to": "IJmuiden Port",
          "mode": "rail",
          "modeLabel": "NS Train + DFDS Shuttle",
          "duration": "1h 15m",
          "coords": [
            [
              52.0907,
              5.1214
            ],
            [
              52.379,
              4.9
            ],
            [
              52.4622,
              4.5675
            ]
          ]
        },
        {
          "from": "IJmuiden",
          "to": "Newcastle",
          "mode": "sea",
          "modeLabel": "DFDS Overnight Cruise-Ferry",
          "duration": "16h 45m",
          "coords": [
            [
              52.4622,
              4.5675
            ],
            [
              53.75,
              1.8
            ],
            [
              55.001,
              -1.448
            ]
          ]
        },
        {
          "from": "Newcastle",
          "to": "ECML → Hitchin",
          "mode": "rail",
          "modeLabel": "Shuttle + LNER + Great Northern",
          "duration": "3h 15m",
          "coords": [
            [
              55.001,
              -1.448
            ],
            [
              54.9685,
              -1.617
            ],
            [
              53.958,
              -1.093
            ],
            [
              52.575,
              -0.2505
            ],
            [
              51.9532,
              -0.2646
            ]
          ]
        }
      ],
      "bookingLinks": [
        {
          "label": "DB International (Warsaw → Utrecht)",
          "note": "EC 246 (06:58) / EC 48 (08:58)",
          "url": "https://int.bahn.de/en"
        },
        {
          "label": "DFDS (Amsterdam IJmuiden → Newcastle)",
          "note": "Wed Dec 23 17:30 sailing + cabin",
          "url": "https://www.dfds.com/en-gb/passenger-ferries/ferry-crossings/ferries-to-uk/amsterdam-newcastle"
        },
        {
          "label": "P&O Backup (Rotterdam Europoort → Hull)",
          "note": "Wed Dec 23 20:30 final pre-Xmas boat",
          "url": "https://www.poferries.com/en/routes/hull-to-rotterdam"
        },
        {
          "label": "LNER / National Rail (Newcastle → Hitchin)",
          "note": "Fast ECML direct south via Peterborough",
          "url": "https://www.lner.co.uk/"
        }
      ],
      "itinerary": [
        {
          "dayTitle": "Day 1 (Tue Dec 22): Warsaw 06:58 Train → Utrecht Canals",
          "offsetDays": 0,
          "transitMeta": "12h 44m Rail (~€180 next-day) + Utrecht Hotel (€125)",
          "operators": "PKP EC 246 → DB ICE/IC to Utrecht Centraal",
          "timeline": [
            {
              "time": "06:58 CET",
              "text": "Depart Warszawa Centralna on EC 246 (arr Berlin 12:07; or 08:58 EC 48)."
            },
            {
              "time": "12:30 → 19:42 CET",
              "text": "Westbound ICE/IC straight to Utrecht Centraal."
            },
            {
              "time": "20:00 CET",
              "text": "Check into canal-side Utrecht hotel (€125) and enjoy cozy Oudegracht wharf cafes — zero Amsterdam crowds!"
            }
          ],
          "highlight": "Utrecht sits perfectly positioned for BOTH IJmuiden (DFDS) and Rotterdam Europoort (P&O Hull backup)!"
        },
        {
          "dayTitle": "Day 2 (Wed Dec 23): Utrecht Morning → DFDS 17:30 North Sea Ferry",
          "offsetDays": 1,
          "transitMeta": "1h 15m Port Transfer + 16h 45m Cruise-Ferry (~€190)",
          "operators": "NS Train → DFDS Port Coach → DFDS Seaways Cabin",
          "timeline": [
            {
              "time": "09:30–14:00 CET",
              "text": "Explore Utrecht's Dom Tower, historic alleys & Christmas lights."
            },
            {
              "time": "14:30 CET",
              "text": "25-min NS train to Amsterdam Centraal + DFDS shuttle coach to IJmuiden (check-in closes strictly 16:45!)."
            },
            {
              "time": "17:30 CET",
              "text": "Sail out on DFDS overnight cruise-ferry (mandatory private en-suite cabin; onboard buffet, bar & duty-free)."
            }
          ],
          "highlight": "P&O Backup: Rotterdam Europoort → Hull also runs its final pre-Christmas overnight sailing Wed Dec 23 at 20:30 (arr Hull 08:45 Thu Dec 24)!"
        },
        {
          "dayTitle": "Day 3 (Thu Dec 24 Xmas Eve): Newcastle 09:15 → LNER South → Hitchin 13:30",
          "offsetDays": 2,
          "transitMeta": "3h 15m Shuttle + LNER + Great Northern (~€68)",
          "operators": "DFDS Shuttle → LNER (ECML) → Great Northern",
          "timeline": [
            {
              "time": "09:15 GMT",
              "text": "Dock North Shields (Newcastle); clear UK Border Force and take DFDS shuttle to Newcastle Central Station."
            },
            {
              "time": "10:30 → 12:55 GMT",
              "text": "Fast LNER train south down the scenic East Coast Main Line via York to Peterborough (or Stevenage)."
            },
            {
              "time": "13:05 → 13:30 GMT",
              "text": "Quick hop onto Great Northern arriving Hitchin Station ~13:30 GMT Christmas Eve — 6.5 hours before rail shutdown!"
            }
          ],
          "highlight": "Zero London transfers — you travel north-to-south straight into Hitchin!"
        }
      ]
    }
  ],
  "checklistItems": [
    {
      "id": "book-ferry-first-tonight",
      "tag": "URGENT TONIGHT (DEC 21)",
      "urgent": true,
      "title": "Lock In Your Ferry Cabin / Foot Slot FIRST Tonight!",
      "detail": "Leaving tomorrow morning (Tue Dec 22): check live Stena cabin (Opt 1/6) or P&O foot-passenger (Opt 2/3/5/7/9/11) availability BEFORE buying train tickets. If Stena overnight cabins are sold out, switch immediately to Option 12 (Delft Hotel + Wed 14:15 Daytime Stena — zero cabin needed!)."
    },
    {
      "id": "xmas-eve-cutoffs",
      "tag": "DEC 24 HARD CUTOFF",
      "urgent": true,
      "title": "Christmas Eve (Thu Dec 24) UK Rail & Ferry Shutdowns",
      "detail": "UK trains (Great Northern, Thameslink, HS1, LNER) wind down from 17:00 and STOP around ~20:00 on Dec 24 (zero trains Dec 25 & no Hitchin trains Dec 26!). On Dec 24, catch P&O's 10:35 AM boat (not afternoon!), Stena's Wed Dec 23 22:00 boat (arr 06:30 Dec 24), or sleep in Dieppe for DFDS 07:00."
    },
    {
      "id": "trc-uk-visa",
      "tag": "BORDER DOCS",
      "urgent": true,
      "title": "Passport + Physical UK Visa + EU Temporary Residence Card (TRC)",
      "detail": "No £20 UK ETA needed since you hold a valid UK Visa. Carry your physical Polish TRC card for Schengen exit/re-entry at Calais, Dieppe, IJmuiden, or Hoek van Holland."
    },
    {
      "id": "po-foot-rules",
      "tag": "FERRY RULE",
      "urgent": true,
      "title": "P&O Calais Foot Passengers: Online-Only + Strict 90-Min Check-In",
      "detail": "Only P&O carries foot passengers on Calais–Dover (~10:35, ~15:50, ~19:00; online booking only, NO walk-up tickets!). Check-in closes strictly 90 minutes before sailing with zero exceptions."
    },
    {
      "id": "port-shuttles",
      "tag": "LAST-MILE ACCESS",
      "urgent": false,
      "title": "Save Port Shuttle Details Offline (Balad'in / Metro B / Bus 66)",
      "detail": "Hoek van Holland: RET Metro Line B (contactless tap). Calais: Free Balad'in Mon–Sat (or €14 taxi if cutting it close). Dover: Stagecoach Bus 66 (~£3) outside terminal to Dover Priory. IJmuiden/Newcastle: DFDS shuttle coach."
    },
    {
      "id": "transit-apps",
      "tag": "APPS & POWER",
      "urgent": false,
      "title": "DB Navigator, PKP/Intercity, FlixBus, National Rail + UK Type-G Plug",
      "detail": "Keep offline PDFs of all tickets + power bank for long EC/ICE legs + UK 3-pin Type-G adapter for Stena/UK trains."
    }
  ],
  "photos": {
    "warsaw": {
      "src": "images/warsaw.jpg",
      "title": "Warsaw — Starting Point",
      "caption": "Warsaw skyline around Warszawa Centralna & Palace of Culture before your westbound journey.",
      "credit": "Wikimedia Commons"
    },
    "hitchin": {
      "src": "images/hitchin.jpg",
      "title": "Hitchin — Final Destination",
      "caption": "Hitchin Market Place & St Mary's Church in Hertfordshire — a short walk from Hitchin Station.",
      "credit": "Wikimedia Commons"
    },
    "cambridge": {
      "src": "images/cambridge.jpg",
      "title": "Cambridge — East Anglia Rail Hub",
      "caption": "Options 1 & 6 connect straight via Cambridge (bypassing London completely) before a 35-min hop to Hitchin.",
      "credit": "Wikimedia Commons"
    },
    "stpancras": {
      "src": "images/stpancras.jpg",
      "title": "London St Pancras International",
      "caption": "HS1 trains from Dover arrive directly upstairs; Thameslink direct trains to Hitchin depart downstairs (33 min).",
      "credit": "Wikimedia Commons"
    },
    "dover_cliffs": {
      "src": "images/dover_cliffs.jpg",
      "title": "White Cliffs of Dover from the Sea",
      "caption": "The iconic view greeting foot passengers standing on the upper deck approaching Dover Eastern Docks.",
      "credit": "Wikimedia Commons"
    },
    "stena_exterior": {
      "src": "images/stena_exterior.jpg",
      "title": "Stena Hollandica — North Sea Superferry",
      "caption": "Exterior view of Stena Line's massive superferry operating Hook of Holland ↔ Harwich International.",
      "credit": "Wikimedia Commons"
    },
    "stena_cabin": {
      "src": "images/stena_cabin.jpg",
      "title": "Stena Britannica — Private En-Suite Cabin",
      "caption": "Inside an actual Stena Line cabin on the Hook of Holland ↔ Harwich sister vessel (bed, desk & private shower).",
      "credit": "Wikimedia Commons"
    },
    "po_exterior": {
      "src": "images/po_exterior.jpg",
      "title": "MS P&O Pioneer — Calais ↔ Dover Superferry",
      "caption": "P&O's new double-ended hybrid ferry operating the 90-minute English Channel foot-passenger route.",
      "credit": "Wikimedia Commons"
    },
    "dfds_exterior": {
      "src": "images/dfds_exterior.jpg",
      "title": "MS Côte d'Albâtre — Dieppe ↔ Newhaven Ferry",
      "caption": "DFDS's classic Normandy ferry operating the scenic 4-hour Dieppe ↔ Newhaven Channel crossing.",
      "credit": "Wikimedia Commons"
    },
    "ferry_top_deck": {
      "src": "images/ferry_top_deck.jpg",
      "title": "Ferry Exterior — Open Top Sun Deck",
      "caption": "What the outside top deck of a cross-Channel ferry looks like for sea-air walks & cliff photography.",
      "credit": "Wikimedia Commons"
    },
    "ferry_lounge": {
      "src": "images/ferry_lounge.jpg",
      "title": "Ferry Interior — Panorama Lounge & Seats",
      "caption": "Typical cushioned lounge armchairs and panoramic windows inside modern English Channel ferries.",
      "credit": "Wikimedia Commons"
    },
    "ferry_cafe": {
      "src": "images/ferry_cafe.jpg",
      "title": "Ferry Interior — Café & Dining Deck",
      "caption": "Relaxed café tables and hot-meal dining space onboard cross-Channel passenger ferries.",
      "credit": "Wikimedia Commons"
    },
    "flixbus": {
      "src": "images/flixbus.jpg",
      "title": "Long-Distance Double-Decker Coach",
      "caption": "Modern European intercity coach (reclining seats, Wi-Fi, power outlets) used on overnight legs.",
      "credit": "Wikimedia Commons"
    },
    "ice_train": {
      "src": "images/ice_train.jpg",
      "title": "DB ICE High-Speed Train",
      "caption": "Quiet, spacious EuroCity & ICE intercity trains linking Warsaw across Germany, Benelux & France.",
      "credit": "Wikimedia Commons"
    },
    "delft": {
      "src": "images/delft.jpg",
      "title": "Delft, Netherlands — Canal Dinner Stop",
      "caption": "Historic brick spires & tree-lined canals 15 min from Rotterdam — authentic Holland without Amsterdam crowds.",
      "credit": "Wikimedia Commons"
    },
    "bruges": {
      "src": "images/bruges.jpg",
      "title": "Bruges, Belgium — Winter Glow Canals",
      "caption": "UNESCO medieval rooftops, canals, and the Belfry hosting Europe's Winter Glow light festival.",
      "credit": "Wikimedia Commons"
    },
    "goslar": {
      "src": "images/goslar.jpg",
      "title": "Goslar, Harz Mountains (Germany)",
      "caption": "UNESCO timber-framed town & Imperial Palace hosting the pine-forest Weihnachtswald Christmas market.",
      "credit": "Wikimedia Commons"
    },
    "ghent": {
      "src": "images/ghent.jpg",
      "title": "Ghent, Belgium — Graslei Waterfront",
      "caption": "Illuminated medieval guildhalls along the Leie riverfront during Gentse Winterfeesten.",
      "credit": "Wikimedia Commons"
    },
    "lille": {
      "src": "images/lille.jpg",
      "title": "Lille, France — Vieille Bourse & Vieux-Lille",
      "caption": "Ornate Flemish-Baroque architecture beside Place Rihour's Marché de Noël (open through Dec 30).",
      "credit": "Wikimedia Commons"
    },
    "bremen": {
      "src": "images/bremen.jpg",
      "title": "Bremen, Germany — Blue-Hour Market Square",
      "caption": "UNESCO Town Hall, Cathedral & medieval Schnoor lanes glowing during Schlachte-Zauber.",
      "credit": "Wikimedia Commons"
    },
    "utrecht": {
      "src": "images/utrecht.jpg",
      "title": "Utrecht, Netherlands — Oudegracht Canals",
      "caption": "Unique two-level sunken canal wharves & historic cafés — 40 min from Rotterdam, skipping Amsterdam.",
      "credit": "Wikimedia Commons"
    },
    "munster": {
      "src": "images/munster.jpg",
      "title": "Münster, Germany — Historic Center",
      "caption": "Pedestrian-friendly old town with medieval Prinzipalmarkt arcades and five cozy Christmas markets.",
      "credit": "Wikimedia Commons"
    },
    "antwerp": {
      "src": "images/antwerp.jpg",
      "title": "Antwerpen-Centraal — The Railway Cathedral",
      "caption": "Walk straight out of Europe's most breathtaking railway station into Antwerp's Baroque old town.",
      "credit": "Wikimedia Commons"
    },
    "aachen": {
      "src": "images/aachen.jpg",
      "title": "Aachen, Germany — Charlemagne's Cathedral",
      "caption": "UNESCO Imperial Cathedral surrounded by Aachen's famous Printen gingerbread Christmas market.",
      "credit": "Wikimedia Commons"
    },
    "maastricht": {
      "src": "images/maastricht.jpg",
      "title": "Maastricht, Netherlands — Meuse River Sunset",
      "caption": "Cobblestone Roman heritage & Magical Maastricht festival on Vrijthof square (open through Dec 29).",
      "credit": "Wikimedia Commons"
    },
    "erfurt": {
      "src": "images/erfurt.jpg",
      "title": "Erfurt, Germany — Krämerbrücke Bridge",
      "caption": "Europe's longest bridge lined with inhabited medieval timber-framed houses & artisan shops.",
      "credit": "Wikimedia Commons"
    },
    "arras": {
      "src": "images/arras.jpg",
      "title": "Arras, France — Flemish-Baroque Squares",
      "caption": "Grand'Place & Belfry hosting Arras's Ville de Noël Christmas market (open through Dec 30).",
      "credit": "Wikimedia Commons"
    },
    "rouen": {
      "src": "images/rouen.jpg",
      "title": "Rouen, Normandy — Half-Timbered Old Town",
      "caption": "Monet's Gothic Cathedral, medieval wooden façades & festive Norman markets (45 min from Dieppe ferry).",
      "credit": "Wikimedia Commons"
    },
    "canterbury": {
      "src": "images/canterbury.jpg",
      "title": "Canterbury, England — Cathedral City",
      "caption": "Cobbled medieval city walls and UNESCO Cathedral just 20 min from Dover — calm start to Dec 22.",
      "credit": "Wikimedia Commons"
    }
  }
};

/* Attach curated 6-photo visual galleries and clear-cut per-stretch choices to all 13 routes */
(function enrichRoutesWithVisualsAndChoices() {
  const URLS = {
    db: "https://int.bahn.de/en",
    pkp: "https://www.intercity.pl/en/",
    flix: "https://www.flixbus.co.uk/",
    sindbad: "https://www.sindbad.pl/en",
    stena: "https://www.stenaline.co.uk/rail-and-sail/to-holland",
    ret: "https://www.ret.nl/en",
    po: "https://www.poferries.com/en/routes/dover-to-calais",
    poHull: "https://www.poferries.com/en/routes/hull-to-rotterdam",
    dfds: "https://www.dfds.com/en-gb/passenger-ferries/ferry-crossings/ferries-to-uk/dieppe-newhaven",
    dfdsNcl: "https://www.dfds.com/en-gb/passenger-ferries/ferry-crossings/ferries-to-uk/amsterdam-newcastle",
    beurope: "https://www.b-europe.com/EN",
    sncf: "https://www.sncf-connect.com/en-en",
    eurostar: "https://www.eurostar.com",
    gn: "https://www.greatnorthernrail.com",
    se: "https://www.southeasternrailway.co.uk",
    tl: "https://www.thameslinkrailway.com",
    southern: "https://www.southernrailway.com",
    lner: "https://www.lner.co.uk/"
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
    "canterbury-uk-overnight": ["lille", "po_exterior", "ferry_lounge", "canterbury", "stpancras", "hitchin"],
    "delft-daytime-stena": ["warsaw", "delft", "stena_exterior", "ferry_lounge", "cambridge", "hitchin"],
    "utrecht-dfds-newcastle": ["warsaw", "utrecht", "dfds_exterior", "ferry_lounge", "ice_train", "hitchin"]
  };

  function stenaSeaChoices(isDaytime) {
    if (isDaytime) {
      return [
        { badge: "Included in Plan", isPrimary: true, title: "Stena Line 14:15 DAYTIME Rail & Sail (No Cabin Needed!)", duration: "6h 30m (Wed Dec 23 14:15 CET → 19:45 GMT)", priceNote: "~€98 peak (incl. UK rail to Cambridge)", detail: "Zero cabin sold-out risk! Enjoy panoramic sea lounges, café & open deck in daylight (Wed Dec 23 only — NOT Dec 24!).", url: URLS.stena },
        { badge: "Comfort Upgrade", isPrimary: false, title: "Stena Plus Lounge or Discounted Day Cabin", duration: "6h 30m daytime crossing", priceNote: "+€24 lounge / +€35 day cabin", detail: "Complimentary drinks, snacks & quiet sea-view armchairs, or a private day cabin for a nap.", url: URLS.stena }
      ];
    }
    return [
      { badge: "Included in Plan", isPrimary: true, title: "Stena Line Overnight Inside Cabin (Dutchflyer Rail & Sail)", duration: "8h 30m (22:00 CET → 06:30 GMT)", priceNote: "~€195 Dec 22–23 peak (incl. Cambridge train)", detail: "Mandatory private en-suite cabin on night sailings (sails Tue Dec 22 & Wed Dec 23 — NOT Christmas Eve night!).", url: URLS.stena },
      { badge: "If Cabins Sold Out", isPrimary: false, title: "Switch to Option 12: Sleep in Delft + Wed 14:15 Day Ferry", duration: "6h 30m Wed Dec 23 daylight crossing", priceNote: "~€98 ferry (no cabin needed!)", detail: "Instant zero-cabin backup if tonight's overnight cabins are already booked out.", url: URLS.stena },
      { badge: "Comfort Upgrade", isPrimary: false, title: "Outside Sea-View Cabin or Comfort Class", duration: "8h 30m overnight", priceNote: "+€25 – €55 over inside cabin", detail: "Adds a North Sea window view, extra floor space, and optional Stena Plus lounge access.", url: URLS.stena }
    ];
  }

  function poSeaChoices(showEurostarNote) {
    const arr = [
      { badge: "Included in Plan", isPrimary: true, title: "P&O Foot Passenger — Standard Lounges & Top Deck", duration: "1h 30m (+90m strict check-in)", priceNote: "~€38 – €46 Dec 23–24 peak (online only)", detail: "Approx 3 foot sailings/day (~10:35, ~15:50, ~19:00). On Dec 24 take the 10:35 AM boat so you beat UK evening rail closures!", url: URLS.po },
      { badge: "Comfort Upgrade", isPrimary: false, title: "P&O Club Lounge Upgrade", duration: "1h 30m crossing", priceNote: "+€18 – €24 onboard/online", detail: "Quieter forward-facing panorama armchairs with complimentary hot drinks, wine & pastries.", url: URLS.po }
    ];
    if (showEurostarNote) {
      arr.push({ badge: "Sold-Out / Storm Backup", isPrimary: false, title: "Eurostar Direct Channel Tunnel (Lille / Brussels → St Pancras)", duration: "1h 22m (Lille) / 2h 00m (Brussels)", priceNote: "~€195 – €350 last-minute Dec 23–24", detail: "Fastest storm-proof option straight into St Pancras (last Dec 24 train departs afternoon ~16:00 CET!).", url: URLS.eurostar });
    }
    return arr;
  }

  function harwichToHitchinChoices() {
    return [
      { badge: "Included in Plan", isPrimary: true, title: "Harwich → Cambridge (Dutchflyer) → Great Northern to Hitchin", duration: "2h 30m", priceNote: "~€14 extra (Harwich–Cambridge included!)", detail: "Skips London completely! Ride across East Anglia to Cambridge, then 35 min direct to Hitchin.", url: URLS.gn },
      { badge: "Alternative", isPrimary: false, title: "Harwich → London Liverpool St → Tube → King's Cross → Hitchin", duration: "~2h 50m", priceNote: "~€24 extra (Tube + Thameslink)", detail: "Alternative routing via Liverpool Street if an Ipswich–Cambridge train is disrupted.", url: URLS.tl }
    ];
  }

  function doverToHitchinChoices() {
    return [
      { badge: "Included in Plan", isPrimary: true, title: "Bus 66 → Southeastern HS1 → St Pancras → Direct Thameslink", duration: "1h 55m total", priceNote: "~€52 peak combined (~£3 Bus + €32 HS1 + €17 TL)", detail: "Same-station change inside St Pancras (walk downstairs to Thameslink Platforms A/B — zero Tube!).", url: URLS.se },
      { badge: "Faster Transfer", isPrimary: false, title: "Port Taxi to Dover Priory + King's Cross Fast Great Northern", duration: "1h 40m total", priceNote: "+€12 – €15 vs Bus 66", detail: "5-min taxi rank right outside Dover terminal (£12–£15) if cutting close to a Christmas Eve train.", url: URLS.gn }
    ];
  }

  function legPhotoKey(routeId, leg) {
    const dest = (leg.to || "").toLowerCase();
    if (leg.mode === "sea") {
      if (dest.includes("harwich")) return "stena_exterior";
      if (dest.includes("newhaven") || dest.includes("newcastle")) return "dfds_exterior";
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
    if (dest.includes("dieppe") || dest.includes("ijmuiden")) return "dfds_exterior";
    if (dest.includes("hook")) return "stena_exterior";
    if (dest.includes("calais")) return "dover_cliffs";
    return leg.mode === "coach" ? "flixbus" : "ice_train";
  }

  function buildLegChoices(route, leg, idx) {
    const dest = (leg.to || "").toLowerCase();
    if (leg.mode === "sea") {
      if (dest.includes("harwich")) return stenaSeaChoices(route.id === "delft-daytime-stena");
      if (dest.includes("newcastle")) {
        return [
          { badge: "Included in Plan", isPrimary: true, title: "DFDS Amsterdam (IJmuiden) → Newcastle Overnight Cabin", duration: "16h 45m (Wed Dec 23 17:30 → Thu Dec 24 09:15 GMT)", priceNote: "~€190 peak (mandatory en-suite cabin)", detail: "Full North Sea cruise-ferry with restaurants, bars & cabin; lands right on Hitchin's East Coast Main Line corridor!", url: URLS.dfdsNcl },
          { badge: "Alternative Port", isPrimary: false, title: "P&O Rotterdam Europoort → Hull Overnight Cabin", duration: "12h 15m (Wed Dec 23 20:30 → Thu Dec 24 08:45 GMT)", priceNote: "~€195 – €340 peak (mandatory cabin)", detail: "Final pre-Christmas departure runs Wed Dec 23 20:30; Hull → Doncaster/Peterborough → Hitchin (~2h 45m).", url: URLS.poHull }
        ];
      }
      if (dest.includes("newhaven")) {
        return [
          { badge: "Included in Plan", isPrimary: true, title: "DFDS Early Christmas Eve Sailing (~07:00 CET) + Lounge", duration: "4h 00m (Thu Dec 24 ~07:00 CET → ~10:00 GMT)", priceNote: "~€55 peak (20% student/youth discount)", detail: "Sleep in Dieppe Wed night so you walk straight onto the early Christmas Eve boat (check exact tidal time on dfds.com).", url: URLS.dfds },
          { badge: "Comfort Upgrade", isPrimary: false, title: "DFDS Private 4-Hour Day Cabin", duration: "4h 00m crossing", priceNote: "+€30 – €45 cabin add-on", detail: "Catch up on morning sleep in a private en-suite bed before docking at Newhaven.", url: URLS.dfds }
        ];
      }
      if (route.id === "direct-coach-ferry") {
        return [
          { badge: "Included in Plan", isPrimary: true, title: "Coach-on-Ferry Passenger Deck (Included in Coach Fare)", duration: "1h 30m Channel crossing", priceNote: "€0 extra (bundled in coach ticket)", detail: "Step off the coach on the ferry deck for 90 min of sea air, café breakfast & restrooms.", url: URLS.flix },
          { badge: "Direct No-Transfer Alt", isPrimary: false, title: "Sindbad Direct Afternoon Coach (15:45/16:00 CET)", duration: "~28h direct door-to-Victoria", priceNote: "~€165 – €195 next-day peak", detail: "If you prefer zero coach transfers, wait for the afternoon direct coach from Warszawa Zachodnia.", url: URLS.sindbad }
        ];
      }
      return poSeaChoices(route.id === "lille-christmas-ferry" || route.id === "all-rail-harz-ghent" || route.id === "bruges-foot-ferry");
    }

    if (dest.includes("hitchin")) {
      if (dest.includes("cambridge")) return harwichToHitchinChoices();
      if (dest.includes("ecml")) {
        return [
          { badge: "Included in Plan", isPrimary: true, title: "DFDS Shuttle → LNER (ECML) → Peterborough/Stevenage → Hitchin", duration: "3h 15m (arrives ~13:30 GMT Thu Dec 24)", priceNote: "~€68 peak combined", detail: "Fast direct south down the East Coast Main Line straight to Hitchin — zero London transfers!", url: URLS.lner },
          { badge: "Hull Backup", isPrimary: false, title: "Hull Trains / LNER (If Using P&O Rotterdam → Hull)", duration: "~2h 45m to Hitchin (via Stevenage/Grantham)", priceNote: "~€55 – €75", detail: "Hull Trains runs straight south to Stevenage (just 1 stop / 6 min from Hitchin!).", url: URLS.lner }
        ];
      }
      if (dest.includes("victoria") || leg.from.toLowerCase().includes("victoria")) {
        return [
          { badge: "Included in Plan", isPrimary: true, title: "Southern / Victoria Line → King's Cross St Pancras → Hitchin", duration: leg.duration, priceNote: route.id === "rouen-dieppe-ferry" ? "~€48 through-ticket" : "~€30 Tube + Train", detail: "Direct Thameslink from London Bridge (Newhaven route) or Victoria Line + 33m train to Hitchin.", url: route.id === "rouen-dieppe-ferry" ? URLS.southern : URLS.tl },
          { badge: "Heavy Luggage Option", isPrimary: false, title: "Taxi Victoria → King's Cross + Great Northern Fast", duration: leg.duration, priceNote: "+€15 vs Tube", detail: "Avoids Underground stairs with suitcases; fast trains to Hitchin run every 15–20 min.", url: URLS.gn }
        ];
      }
      if (leg.from.toLowerCase().includes("canterbury")) {
        return [
          { badge: "Included in Plan", isPrimary: true, title: "Canterbury West HS1 (55m) → St Pancras → Thameslink (33m)", duration: "1h 40m total (arrives ~10:15 GMT Dec 24!)", priceNote: "~€43 combined", detail: "Book 'Canterbury West → Hitchin' through-ticket; arrives 10h before Christmas Eve rail shutdown!", url: URLS.se },
          { badge: "Budget Alternative", isPrimary: false, title: "Slower Southeastern Mainline via London Bridge + Thameslink", duration: "~2h 15m", priceNote: "Saves ~€8 – €12", detail: "Cheaper non-HS1 train from Canterbury East into London Bridge + direct Thameslink north.", url: URLS.tl }
        ];
      }
      return doverToHitchinChoices();
    }

    if (idx === 0) {
      if (route.id === "direct-coach-ferry") {
        return [
          { badge: "Morning Departure", isPrimary: true, title: "FlixBus Morning Departure (~08:30 CET, 1 Transfer)", duration: "~27h 40m to Calais/London", priceNote: "~€165 – €205 next-day peak", detail: "Leaves Tue Dec 22 morning with 1 connection (Berlin/Antwerp) arriving Hitchin Wed afternoon (~14:40 GMT).", url: URLS.flix },
          { badge: "Zero-Transfer Backup", isPrimary: false, title: "Sindbad / FlixBus Direct Afternoon Coach (15:45–16:00 CET)", duration: "~28h direct to Victoria", priceNote: "~€175 – €210 next-day peak", detail: "Zero bus changes straight from Warszawa Zachodnia onto the ferry & into London Victoria (~19:30 Wed).", url: URLS.sindbad }
        ];
      }
      if (leg.mode === "coach") {
        return [
          { badge: "Included in Plan", isPrimary: true, title: "Tue Dec 22 Morning FlixBus (Warszawa Zachodnia → " + leg.to + ")", duration: leg.duration, priceNote: "~€125 – €170 next-day peak", detail: "Morning departure (~08:30–08:45 CET) from Warszawa Zachodnia — book tonight as Dec 22 seats fill fast.", url: URLS.flix },
          { badge: "All-Rail Upgrade", isPrimary: false, title: "Tue 04:58 EC 248 + DB ICE Trains to " + leg.to, duration: "~14h – 16h daytime", priceNote: "+€50 – €85 over coach", detail: "Skip the overnight bus completely; spacious seats, dining car & same-evening hotel arrival.", url: URLS.db }
        ];
      }
      return [
        { badge: "Included in Plan", isPrimary: true, title: "PKP EC 248 (04:58) / EC 246 (06:58) + DB ICE → " + leg.to, duration: leg.duration, priceNote: "~€165 – €210 next-day DB fare", detail: "Book as ONE through-ticket on int.bahn.de so EU rail passenger rights cover you if any connection is delayed.", url: route.id === "erfurt-arras-ferry" ? URLS.pkp : URLS.db },
        { badge: "Budget Swap", isPrimary: false, title: "Tue Morning FlixBus (Warszawa Zachodnia → " + leg.to + ")", duration: "~16h – 22h", priceNote: "~€110 – €145 (saves ~€50–€70)", detail: "Good fallback if next-day DB Flexpreis exceeds €210 tonight.", url: URLS.flix }
      ];
    }

    if (dest.includes("hook of holland")) {
      return [
        { badge: "Included in Plan", isPrimary: true, title: "NS Train + RET Metro Line B → Hoek van Holland Haven", duration: leg.duration, priceNote: "~€5 – €10 (tap contactless card!)", detail: "Metro Line B stops directly outside the Stena Line terminal entrance.", url: URLS.ret },
        { badge: "Alternative", isPrimary: false, title: "Taxi / Uber from Delft or Rotterdam to Port", duration: "25 min", priceNote: "~€40 – €55", detail: "Fast door-to-terminal fallback if running close to ferry check-in.", url: URLS.ret }
      ];
    }

    if (dest.includes("ijmuiden")) {
      return [
        { badge: "Included in Plan", isPrimary: true, title: "NS Train Utrecht → Amsterdam Centraal + DFDS Port Coach", duration: "1h 15m total (arrive by 16:30 CET)", priceNote: "~€18 combined", detail: "Direct DFDS shuttle coach runs from De Ruijterkade behind Amsterdam Centraal straight to IJmuiden terminal.", url: URLS.dfdsNcl },
        { badge: "Alternative", isPrimary: false, title: "Direct Taxi Utrecht / Haarlem → IJmuiden Terminal", duration: "45 min", priceNote: "~€70 – €90", detail: "Zero transfers straight to DFDS check-in (strict 16:45 cutoff!).", url: URLS.dfdsNcl }
      ];
    }

    if (dest.includes("calais")) {
      return [
        { badge: "Included in Plan", isPrimary: true, title: leg.modeLabel + " (" + leg.from + " → Calais-Ville) + Balad'in", duration: leg.duration, priceNote: "~€20 – €38 (Balad'in €0)", detail: "Free Balad'in shuttle runs Mon–Sat daytime; leave extra buffer for P&O's strict 90-min check-in cutoff!", url: leg.from === "Lille" || leg.from === "Arras" ? URLS.sncf : URLS.beurope },
        { badge: "Fast Christmas Eve Backup", isPrimary: false, title: "Taxi from Calais-Ville Station to Ferry Terminal", duration: "8 min", priceNote: "~€12 – €15", detail: "Highly recommended on Dec 24 morning so you never miss the 09:05 check-in cutoff for the 10:35 boat!", url: URLS.sncf }
      ];
    }

    if (dest.includes("dieppe")) {
      return [
        { badge: "Included in Plan", isPrimary: true, title: "Evening SNCF TER (Rouen → Dieppe) + Harbour Hotel", duration: "1h 00m train (evening Dec 23!)", priceNote: "~€15", detail: "MUST take evening Dec 23 train so you're already in Dieppe for DFDS's ~07:00 Christmas Eve ferry!", url: URLS.sncf },
        { badge: "Port Access", isPrimary: false, title: "5-Min Taxi or 20-Min Walk to DFDS Gare Maritime", duration: "5–20 min", priceNote: "~€8 – €10 taxi", detail: "Easy early-morning hop across Dieppe harbor for 06:00 check-in.", url: URLS.dfds }
      ];
    }

    if (dest.includes("canterbury")) {
      return [
        { badge: "Included in Plan", isPrimary: true, title: "Stagecoach Bus 66 + Southeastern Train (Dover → Canterbury)", duration: "35m total", priceNote: "~€10 combined", detail: "Direct 20-min evening train from Dover Priory straight into Canterbury East.", url: URLS.se },
        { badge: "Alternative", isPrimary: false, title: "Direct Taxi Dover Port → Canterbury Hotel", duration: "25 min", priceNote: "~£40 – £50", detail: "Door-to-door comfort after the evening Channel crossing.", url: URLS.se }
      ];
    }

    if (dest.includes("victoria")) {
      return [
        { badge: "Included in Plan", isPrimary: true, title: "Stay on Coach (Dover → London Victoria)", duration: leg.duration, priceNote: "Included in Warsaw–London ticket", detail: "Re-board after ferry docking and ride into Victoria Coach Station.", url: URLS.flix },
        { badge: "Traffic Note", isPrimary: false, title: "Allow Buffer Before Hitchin Train", duration: "2h 30m – 3h 00m", priceNote: "Pre-Christmas M20 traffic", detail: "Buy a flexible single ticket from St Pancras to Hitchin on the day — trains run every 15–30 min.", url: URLS.tl }
      ];
    }

    return [
      { badge: "Included in Plan", isPrimary: true, title: leg.modeLabel + " (" + leg.from + " → " + leg.to + ")", duration: leg.duration, priceNote: "Next-day / Flexpreis Rail", detail: "Direct or 1-change intercity rail straight into the historic center.", url: leg.from === "Aachen" ? URLS.beurope : URLS.db },
      { badge: "Seat Tip", isPrimary: false, title: "Book Mandatory / Optional Seat Reservation (+€5.50)", duration: leg.duration, priceNote: "~€5.50 on DB Navigator", detail: "Essential on Dec 22–23 peak pre-Christmas ICE trains across Germany & Belgium!", url: URLS.db }
    ];
  }

  TRIP_DATA.routes.forEach((route) => {
    route.gallery = routeGalleries[route.id] || ["warsaw", "po_exterior", "ferry_top_deck", "ferry_lounge", "dover_cliffs", "hitchin"];
    (route.legs || []).forEach((leg, idx) => {
      leg.photo = legPhotoKey(route.id, leg);
      if (leg.mode === "sea") {
        if ((leg.to || "").toLowerCase().includes("harwich")) {
          leg.extraPhotos = route.id === "delft-daytime-stena"
            ? ["stena_exterior", "ferry_lounge", "ferry_top_deck"]
            : ["stena_exterior", "stena_cabin", "ferry_top_deck"];
        } else if ((leg.to || "").toLowerCase().includes("newhaven") || (leg.to || "").toLowerCase().includes("newcastle")) {
          leg.extraPhotos = ["dfds_exterior", "ferry_top_deck", "ferry_lounge"];
        } else {
          leg.extraPhotos = ["po_exterior", "ferry_top_deck", "ferry_lounge", "ferry_cafe"];
        }
      }
      leg.choices = buildLegChoices(route, leg, idx);
    });
  });
})();
