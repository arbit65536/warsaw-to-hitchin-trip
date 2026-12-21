/* Active Plan: Vienna & Austria -> Hitchin Interactive App */
(() => {
  const state = {
    currency: "EUR",
    selectedTripId: VIENNA_DATA.wednesdayDayTrips[0].id
  };

  let map = null;
  let routeGroup = null;
  let activePopup = null;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatEur(eurAmount) {
    const fx = VIENNA_DATA.exchangeRates[state.currency] || VIENNA_DATA.exchangeRates.EUR;
    const val = Math.round(eurAmount * fx.rate);
    return state.currency === "PLN" ? `${val} ${fx.symbol}` : `${fx.symbol}${val}`;
  }

  function formatGbp(gbpAmount) {
    const eur = gbpAmount / VIENNA_DATA.exchangeRates.GBP.rate;
    return formatEur(eur);
  }

  function renderHeroKpis() {
    const ltn = document.getElementById("viennaKpiLuton");
    const stn = document.getElementById("viennaKpiStn");
    if (ltn) ltn.textContent = formatGbp(42);
    if (stn) stn.textContent = formatGbp(26);
  }

  function renderStayCompare() {
    const el = document.getElementById("stayCompareGrid");
    if (!el) return;
    el.innerHTML = VIENNA_DATA.stayOptions
      .map(
        (opt) => `
          <article class="stay-option-card ${opt.recommended ? "is-recommended" : ""}">
            <div class="route-card-top">
              <span class="route-tag" style="color:${opt.recommended ? "#0f766e" : "#1d4ed8"};">${esc(opt.nightsLabel)}</span>
              <span class="route-badge" style="background:${opt.recommended ? "rgba(15,118,110,0.12)" : "rgba(29,78,216,0.12)"};color:${opt.recommended ? "#0f766e" : "#1d4ed8"};">${esc(opt.badge)}</span>
            </div>
            <h3>${esc(opt.title)}</h3>
            <div class="mode-pill" style="margin-bottom:0.55rem;">✈ ${esc(opt.flightSummary)} (${esc(formatGbp(opt.flightPriceGbp))})</div>
            <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:0.65rem;"><em>${esc(opt.altFlightSummary)}</em></p>

            <div class="p2-banner-stats" style="margin-bottom:0.75rem;">
              <div><span>Est. Remaining Cost (excl. EC 103)</span><strong>~${esc(formatEur(opt.estAddedCostEur))}</strong></div>
              <div><span>Reach Hitchin</span><strong>${esc(opt.hitchinArrival)}</strong></div>
              <div><span>Hotels + Flight + Transfers</span><strong>${esc(formatEur(opt.breakdown.hotelsEur))} + ${esc(formatEur(opt.breakdown.flightEur))} + ${esc(formatEur(opt.breakdown.transfersEur))}</strong></div>
              <div><span>Grand Total (incl. EC 103)</span><strong>~${esc(formatEur(opt.estAddedCostEur + VIENNA_DATA.confirmedTrain.paidEstimateEur))}</strong></div>
            </div>

            <div class="pc-box pc-pros" style="margin-bottom:0.55rem;">
              <h4>Why Pick This</h4>
              <ul>${opt.whyPick.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            </div>
            <div class="pc-box pc-cons">
              <h4>Watch Out</h4>
              <ul>${opt.watchOut.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderTuesdayPlan() {
    const photosEl = document.getElementById("tuesdayPhotos");
    const gridEl = document.getElementById("tuesdayTimelineGrid");

    if (photosEl) {
      photosEl.innerHTML = ["karlskirche", "vienna_prunksaal"]
        .map((key) => {
          const p = VIENNA_DATA.photos[key];
          return `
            <div class="gallery-card" data-photo-key="${esc(key)}" tabindex="0" role="button">
              <img class="gallery-thumb" src="${esc(p.src)}" alt="${esc(p.title)}" loading="lazy" />
              <div class="gallery-meta">
                <strong>${esc(p.title)}</strong>
                <p>${esc(p.caption)}</p>
              </div>
            </div>
          `;
        })
        .join("");
      bindPhotoTriggers(photosEl);
    }

    if (gridEl) {
      gridEl.innerHTML = VIENNA_DATA.tuesdayTimeline
        .map(
          (step, idx) => `
            <article class="day-card" style="--route-color:#0f766e;">
              <div class="day-card-head">
                <h4>${idx + 1}. ${esc(step.title)}</h4>
                <span class="arrival-pill arrival-on-time">${esc(step.time)}</span>
              </div>
              <div class="day-meta">${esc(step.mode)}</div>
              <p style="font-size:0.84rem;color:var(--text-muted);line-height:1.5;">${esc(step.detail)}</p>
            </article>
          `
        )
        .join("");
    }
  }

  function renderWedCards() {
    const container = document.getElementById("wedCardsContainer");
    if (!container) return;

    container.innerHTML = VIENNA_DATA.wednesdayDayTrips
      .map((trip) => {
        const isSelected = state.selectedTripId === trip.id;
        return `
          <article
            class="route-card ${isSelected ? "selected" : ""}"
            data-trip-id="${esc(trip.id)}"
            style="--route-color:${trip.color}; --route-soft:${trip.colorSoft};"
            tabindex="0"
            role="button"
            aria-pressed="${isSelected ? "true" : "false"}"
          >
            <div class="route-card-top">
              <span class="route-tag">Wed Option ${trip.number}</span>
              <span class="route-badge">${esc(trip.badge)}</span>
            </div>
            <h3>${esc(trip.name)}</h3>
            <div class="mode-pill">${esc(trip.trainOperator)}</div>
            <div class="route-metrics">
              <div class="metric-item">
                <span>One-Way Train</span>
                <strong>${esc(trip.trainTimeOneWay.split("(")[0].trim())}</strong>
              </div>
              <div class="metric-item">
                <span>Est. Return</span>
                <strong>~${esc(formatEur(trip.returnCostEur))}</strong>
              </div>
              <div class="metric-item">
                <span>Wed Dec 23</span>
                <strong>Open ✓</strong>
              </div>
            </div>
            <div class="status-strip status-best" style="margin-top:0.55rem;">
              <strong>Weather &amp; Scenery:</strong> ${esc(trip.weatherNote)}
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".route-card").forEach((card) => {
      const id = card.dataset.tripId;
      const pick = () => selectTrip(id, { zoomTo: true });
      card.addEventListener("click", pick);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }

  function renderWedDetail() {
    const box = document.getElementById("wedDetailBox");
    if (!box) return;
    const trip =
      VIENNA_DATA.wednesdayDayTrips.find((t) => t.id === state.selectedTripId) ||
      VIENNA_DATA.wednesdayDayTrips[0];
    const p = VIENNA_DATA.photos[trip.photo];

    box.innerHTML = `
      <div style="--route-color:${trip.color}; --route-soft:${trip.colorSoft};">
        <div class="itinerary-banner">
          <div>
            <span class="route-badge" style="margin-bottom:0.4rem;display:inline-block;">Wed Dec 23 · Option ${trip.number} • ${esc(trip.badge)}</span>
            <h3>${esc(trip.name)}</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);">${esc(trip.summary)}</p>
          </div>
          <div class="p2-banner-stats">
            <div><span>Train from Wien Hbf</span><strong>${esc(trip.trainTimeOneWay)}</strong></div>
            <div><span>Est. Return Fare</span><strong>~${esc(formatEur(trip.returnCostEur))}</strong></div>
            <div><span>Opening Hours</span><strong>${esc(trip.openHours)}</strong></div>
            <div><span>Dec 23 Forecast</span><strong>${esc(trip.weatherNote)}</strong></div>
          </div>
        </div>

        <div class="vienna-detail-split">
          ${
            p
              ? `
            <div class="gallery-card" data-photo-key="${esc(trip.photo)}" tabindex="0" role="button">
              <img class="gallery-thumb" src="${esc(p.src)}" alt="${esc(p.title)}" loading="lazy" />
              <div class="gallery-meta">
                <strong>${esc(p.title)}</strong>
                <p>${esc(p.caption)}</p>
              </div>
            </div>
          `
              : ""
          }

          <div class="day-card" style="--route-color:${trip.color};">
            <div class="day-card-head">
              <h4>Concrete Wed Dec 23 Timeline</h4>
              <span class="arrival-pill arrival-on-time">Wed, Dec 23</span>
            </div>
            <div class="day-meta">${esc(trip.trainOperator)}</div>
            <ul class="timeline-list">
              ${trip.schedule
                .map((s) => `<li><span class="timeline-time">${esc(s.time)}</span>${esc(s.text)}</li>`)
                .join("")}
            </ul>
            <div class="booking-pill-row" style="margin-top:0.8rem;">
              ${trip.bookingLinks
                .map(
                  (lnk) =>
                    `<a href="${esc(lnk.url)}" target="_blank" rel="noopener noreferrer" class="booking-link-pill">${esc(lnk.label)} &nearr;</a>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    bindPhotoTriggers(box);
  }

  function initMap() {
    const el = document.getElementById("viennaMap");
    if (!el || typeof L === "undefined") return;

    const esriStreet = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Tiles &copy; Esri", maxZoom: 18 }
    );
    const osmStandard = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    });
    const esriTopo = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Tiles &copy; Esri", maxZoom: 18 }
    );
    const openTopo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenTopoMap",
      maxZoom: 17
    });

    map = L.map("viennaMap", {
      center: [48.1, 15.6],
      zoom: 7,
      minZoom: 6,
      maxZoom: 18,
      layers: [esriStreet]
    });

    L.control
      .layers(
        {
          "Esri World Street": esriStreet,
          "OpenStreetMap": osmStandard,
          "Esri World Topo": esriTopo,
          "OpenTopoMap": openTopo
        },
        null,
        { position: "topright" }
      )
      .addTo(map);

    routeGroup = L.layerGroup().addTo(map);

    // Hub marker for Wien Hbf
    const hubIcon = L.divIcon({
      className: "",
      html: `<div class="hub-pin-wrap"><span class="hub-pin-dot">V</span><span class="hub-pin-label">Wien Hbf</span></div>`,
      iconSize: [110, 30],
      iconAnchor: [14, 15]
    });
    L.marker([48.1851, 16.3765], { icon: hubIcon, zIndexOffset: 1000 })
      .addTo(map)
      .bindPopup("<strong>Wien Hbf (Vienna Central)</strong><br/>EC 103 Polonia arrives Tue Dec 22 at 13:49 CET!");

    // Airport markers
    const airportPin = (code, label, desc, coords) => {
      const icon = L.divIcon({
        className: "",
        html: `<div class="major-city-marker"><span class="major-city-dot" style="background:#0f766e;"></span><span class="major-city-label">✈ ${code}</span></div>`,
        iconSize: [70, 18],
        iconAnchor: [4, 9]
      });
      L.marker(coords, { icon, zIndexOffset: 700 })
        .addTo(map)
        .bindPopup(`<strong>${esc(label)}</strong><br/>${esc(desc)}`);
    };
    airportPin("VIE", "Vienna Airport (VIE)", "Wed 16:55 Ryanair → Stansted (£96)", [48.1103, 16.5697]);
    airportPin("BTS", "Bratislava Airport (BTS)", "Thu 09:15 Wizz Air → Luton (£42) | 11:40 Ryanair → Stansted (£26)", [48.1702, 17.2127]);

    setTimeout(() => {
      if (map) map.invalidateSize();
    }, 150);
  }

  function renderMapRoutes(fitAll = true) {
    if (!map || !routeGroup) return;
    routeGroup.clearLayers();
    const allCoords = [[48.1851, 16.3765], [48.1702, 17.2127]];

    VIENNA_DATA.wednesdayDayTrips.forEach((trip) => {
      const isSelected = state.selectedTripId === trip.id;
      trip.routeCoords.forEach((c) => allCoords.push(c));

      const vis = L.polyline(trip.routeCoords, {
        color: trip.color,
        weight: isSelected ? 6 : 3.5,
        opacity: isSelected ? 0.96 : 0.45,
        interactive: false
      }).addTo(routeGroup);

      const hit = L.polyline(trip.routeCoords, {
        color: trip.color,
        weight: 18,
        opacity: 0.001,
        interactive: true
      }).addTo(routeGroup);

      hit.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectTrip(trip.id, { popupLatLng: e.latlng, zoomTo: false });
      });

      const pin = L.divIcon({
        className: "",
        html: `<div class="custom-pin" style="background:${trip.color};${isSelected ? "transform:scale(1.18);" : ""}">${trip.number}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      L.marker(trip.coords, { icon: pin, zIndexOffset: isSelected ? 900 : 500 })
        .addTo(routeGroup)
        .bindTooltip(`${trip.number}. ${trip.name} (${trip.trainTimeOneWay.split("(")[0].trim()})`, { direction: "top" })
        .on("click", () => selectTrip(trip.id, { popupLatLng: trip.coords, zoomTo: false }));
    });

    if (fitAll) {
      map.fitBounds(L.latLngBounds(allCoords), { padding: [45, 45], maxZoom: 10 });
    }
  }

  function selectTrip(id, opts = {}) {
    const trip = VIENNA_DATA.wednesdayDayTrips.find((t) => t.id === id);
    if (!trip) return;
    state.selectedTripId = id;
    renderWedCards();
    renderWedDetail();
    renderMapRoutes(false);

    if (opts.zoomTo && map) {
      map.fitBounds(L.latLngBounds(trip.routeCoords), { padding: [55, 55], maxZoom: 10 });
    }

    if (map) {
      const anchor = opts.popupLatLng || trip.coords;
      activePopup = L.popup({ className: "route-time-widget-popup", offset: [0, -8] })
        .setLatLng(anchor)
        .setContent(`
          <div class="stretch-widget" style="--route-color:${trip.color};">
            <div class="stretch-widget-head" style="color:${trip.color};">Wed Dec 23 · Option ${trip.number}</div>
            <div class="stretch-widget-title">${esc(trip.name)}</div>
            <div class="stretch-widget-totals">
              <div><strong>${esc(trip.trainTimeOneWay.split("(")[0].trim())}</strong><span class="stretch-widget-sub">One-way from Wien Hbf</span></div>
              <div style="text-align:right;"><strong>~${esc(formatEur(trip.returnCostEur))}</strong><span class="stretch-widget-sub">Est. return</span></div>
            </div>
            <div class="p2-widget-meta">${esc(trip.weatherNote)}</div>
          </div>
        `)
        .openOn(map);
    }
  }

  function renderAirportGuide() {
    const el = document.getElementById("airportTransferGuide");
    const linksEl = document.getElementById("viennaOfficialLinks");
    const bts = VIENNA_DATA.airportTransfers.bratislava;

    if (el) {
      el.innerHTML = `
        <div class="holiday-alert-box" style="background:#ecfdf5;border-color:#6ee7b7;border-left-color:#059669;color:#065f46;">
          <strong>${esc(bts.title)}</strong> — ${esc(bts.verdict)}
          <ul style="margin:0.45rem 0 0;padding-left:1.2rem;">
            ${bts.details.map((d) => `<li style="margin-top:0.25rem;">${esc(d)}</li>`).join("")}
          </ul>
        </div>
        <div class="gems-grid">
          ${VIENNA_DATA.airportTransfers.ukFinalLeg
            .map(
              (leg, idx) => `
                <article class="gem-card" style="--route-color:#0f766e;--route-soft:rgba(15,118,110,0.12);">
                  <span class="gem-num">${idx + 1}</span>
                  <div>
                    <h5>${esc(leg.airport)}</h5>
                    <p style="font-weight:600;color:#0f766e;margin-bottom:0.35rem;">${esc(leg.bestFor)}</p>
                    <ul style="margin:0;padding-left:1.1rem;font-size:0.82rem;color:var(--text-muted);">
                      ${leg.options.map((o) => `<li style="margin-top:0.25rem;">${esc(o)}</li>`).join("")}
                    </ul>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      `;
    }

    if (linksEl) {
      linksEl.innerHTML = VIENNA_DATA.officialLinks
        .map(
          (lnk) => `
            <a href="${esc(lnk.url)}" target="_blank" rel="noopener noreferrer" class="booking-card-link" style="--route-color:#0f766e;">
              <strong>${esc(lnk.label)} &nearr;</strong>
              <span>${esc(lnk.note)}</span>
            </a>
          `
        )
        .join("");
    }
  }

  function openLightbox(key) {
    const p = VIENNA_DATA.photos[key];
    const modal = document.getElementById("photoLightbox");
    if (!p || !modal) return;
    document.getElementById("lightboxImg").src = p.src;
    document.getElementById("lightboxImg").alt = p.title;
    document.getElementById("lightboxTitle").textContent = p.title;
    document.getElementById("lightboxDesc").textContent = p.caption;
    document.getElementById("lightboxCredit").textContent = `Photo source: ${p.credit}`;
    modal.hidden = false;
  }

  function closeLightbox() {
    const modal = document.getElementById("photoLightbox");
    if (modal) modal.hidden = true;
  }

  function bindPhotoTriggers(root) {
    root.querySelectorAll("[data-photo-key]").forEach((el) => {
      const open = () => openLightbox(el.dataset.photoKey);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function bindControls() {
    document.querySelectorAll("#viennaCurrencyToggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currency = btn.dataset.currency;
        document.querySelectorAll("#viennaCurrencyToggle button").forEach((b) => b.classList.toggle("active", b === btn));
        renderHeroKpis();
        renderStayCompare();
        renderWedCards();
        renderWedDetail();
      });
    });

    const resetBtn = document.getElementById("viennaResetMapBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (activePopup && map) map.closePopup(activePopup);
        renderMapRoutes(true);
      });
    }

    const modal = document.getElementById("photoLightbox");
    const closeBtn = document.getElementById("lightboxCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindControls();
    initMap();
    renderHeroKpis();
    renderStayCompare();
    renderTuesdayPlan();
    renderWedCards();
    renderWedDetail();
    renderMapRoutes(true);
    renderAirportGuide();
  });
})();
