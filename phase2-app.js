/* Phase 2: What to Do from Hitchin (Dec 23–27, 2026) Interactive App */
(() => {
  const state = {
    currency: "GBP",
    railcard: false,
    dateFilter: "all",
    sortBy: "default",
    selectedTripId: null,
    activeScheduleId: PHASE2_DATA.suggestedSchedules[0].id,
    detailTripId: PHASE2_DATA.dayTrips[0].id
  };

  let map = null;
  let routesLayerGroup = null;
  let midpointLayerGroup = null;
  let activeWidgetPopup = null;
  let routeVisuals = {};

  const DATE_LABELS = {
    dec23: "Dec 23",
    dec24: "Dec 24",
    dec25: "Dec 25",
    dec26: "Dec 26",
    dec27: "Dec 27"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAdjustedGbp(trip) {
    if (!trip.returnGbp) return 0;
    const mult = state.railcard && trip.railcardEligible ? 0.667 : 1;
    return Math.round(trip.returnGbp * mult);
  }

  function formatFare(trip) {
    const gbp = getAdjustedGbp(trip);
    if (gbp === 0) return "Free / Walk";
    const fx = PHASE2_DATA.exchangeRates[state.currency] || PHASE2_DATA.exchangeRates.GBP;
    const converted = Math.round(gbp * fx.rate);
    return state.currency === "PLN" ? `${converted} ${fx.symbol}` : `${fx.symbol}${converted}`;
  }

  function formatDurationShort(mins) {
    if (mins < 60) return `${mins}m`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m ? `${h}h ${m}m` : `${h}h`;
  }

  function getVisibleTrips() {
    let list = PHASE2_DATA.dayTrips.filter((trip) => {
      if (state.dateFilter === "all") return true;
      return trip.bestDates.includes(state.dateFilter);
    });

    if (state.sortBy === "time-asc") {
      list = [...list].sort((a, b) => a.oneWayMinutes - b.oneWayMinutes);
    } else if (state.sortBy === "cost-asc") {
      list = [...list].sort((a, b) => getAdjustedGbp(a) - getAdjustedGbp(b) || a.oneWayMinutes - b.oneWayMinutes);
    }
    return list;
  }

  function getTripById(id) {
    return PHASE2_DATA.dayTrips.find((t) => t.id === id) || null;
  }

  function getRouteMidpoint(coords) {
    if (!coords || coords.length === 0) return PHASE2_DATA.hub.coords;
    if (coords.length === 1) return coords[0];
    let total = 0;
    const segs = [];
    for (let i = 0; i < coords.length - 1; i++) {
      const dLat = coords[i + 1][0] - coords[i][0];
      const dLng = coords[i + 1][1] - coords[i][1];
      const len = Math.hypot(dLat, dLng);
      segs.push({ a: coords[i], b: coords[i + 1], len });
      total += len;
    }
    let target = total * 0.55;
    for (const s of segs) {
      if (target <= s.len || s.len === 0) {
        const t = s.len === 0 ? 0.5 : target / s.len;
        return [s.a[0] + (s.b[0] - s.a[0]) * t, s.a[1] + (s.b[1] - s.a[1]) * t];
      }
      target -= s.len;
    }
    return coords[Math.floor(coords.length / 2)];
  }

  /* 1. Holiday Calendar Strip */
  function renderHolidayCalendar() {
    const container = document.getElementById("holidayCalendarStrip");
    if (!container) return;

    container.innerHTML = PHASE2_DATA.holidayCalendar
      .map((day) => {
        const isActive = state.dateFilter === day.dateKey;
        return `
          <button
            type="button"
            class="cal-card cal-${day.level} ${isActive ? "is-active" : ""}"
            data-date="${day.dateKey}"
            aria-pressed="${isActive ? "true" : "false"}"
          >
            <div class="cal-card-top">
              <strong>${escapeHtml(day.label)}</strong>
              <span class="cal-pill cal-pill-${day.level}">${escapeHtml(day.tag)}</span>
            </div>
            <p class="cal-rail">${escapeHtml(day.railStatus)}</p>
            <p class="cal-advice">${escapeHtml(day.advice)}</p>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".cal-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.date;
        state.dateFilter = state.dateFilter === key ? "all" : key;
        syncDateFilterPills();
        if (state.selectedTripId) {
          const visible = getVisibleTrips();
          if (!visible.some((t) => t.id === state.selectedTripId)) {
            state.selectedTripId = null;
          }
        }
        renderAll();
      });
    });
  }

  function syncDateFilterPills() {
    document.querySelectorAll("#p2DateFilterPills button").forEach((b) => {
      b.classList.toggle("active", b.dataset.date === state.dateFilter);
    });
  }

  /* 2. Interactive Leaflet Map */
  function initMap() {
    const mapEl = document.getElementById("phase2Map");
    if (!mapEl || typeof L === "undefined") return;

    const esriStreet = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri — Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom",
        maxZoom: 18
      }
    );

    const osmStandard = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    });

    const esriTopo = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri",
        maxZoom: 18
      }
    );

    const openTopo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      attribution: "Map data: &copy; OpenStreetMap contributors, SRTM | Map style: &copy; OpenTopoMap",
      maxZoom: 17
    });

    map = L.map("phase2Map", {
      center: [51.62, -0.45],
      zoom: 8,
      minZoom: 6,
      maxZoom: 18,
      layers: [esriStreet],
      scrollWheelZoom: true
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

    routesLayerGroup = L.layerGroup().addTo(map);
    midpointLayerGroup = L.layerGroup().addTo(map);

    // Subtle reference marker for London St Pancras / Central London
    const londonIcon = L.divIcon({
      className: "",
      html: `<div class="major-city-marker"><span class="major-city-dot"></span><span class="major-city-label">London (St Pancras / Bridge)</span></div>`,
      iconSize: [165, 18],
      iconAnchor: [5, 9]
    });
    L.marker([51.5319, -0.1263], { icon: londonIcon, interactive: false, zIndexOffset: 200 }).addTo(map);

    // Prominent Hitchin Base Hub Marker
    const hubIcon = L.divIcon({
      className: "",
      html: `<div class="hub-pin-wrap"><span class="hub-pin-dot">H</span><span class="hub-pin-label">Hitchin Base</span></div>`,
      iconSize: [120, 30],
      iconAnchor: [14, 15]
    });
    L.marker(PHASE2_DATA.hub.coords, { icon: hubIcon, zIndexOffset: 1000 })
      .addTo(map)
      .bindPopup(
        `<div class="stretch-widget">
          <div class="stretch-widget-head" style="color:#0f766e;">Your Phase 2 Base</div>
          <div class="stretch-widget-title">${escapeHtml(PHASE2_DATA.hub.name)}</div>
          <p style="font-size:12px;color:#334155;margin:0;">${escapeHtml(PHASE2_DATA.hub.note)}</p>
        </div>`,
        { className: "route-time-widget-popup" }
      );

    map.on("click", () => {
      if (state.selectedTripId) {
        state.selectedTripId = null;
        closeWidgetPopup();
        renderCards();
        renderMapRoutes(false);
      }
    });

    setTimeout(() => {
      if (map) map.invalidateSize();
    }, 150);
  }

  function closeWidgetPopup() {
    if (activeWidgetPopup && map) {
      map.closePopup(activeWidgetPopup);
      activeWidgetPopup = null;
    }
  }

  function openTripWidget(trip, latlng) {
    if (!map) return;
    const anchor = latlng || getRouteMidpoint(trip.routeCoords);
    const bestDatesText = trip.bestDates.map((d) => DATE_LABELS[d] || d).join(", ");
    const topGem = trip.gems && trip.gems[0] ? trip.gems[0].title : "";

    const html = `
      <div class="stretch-widget" style="--route-color:${trip.color}; --route-soft:${trip.colorSoft};">
        <div class="stretch-widget-head" style="color:${trip.color};">Option ${trip.number} • ${escapeHtml(trip.badge)}</div>
        <div class="stretch-widget-title">${escapeHtml(trip.name)}</div>
        <div class="stretch-widget-totals">
          <div>
            <strong>${escapeHtml(trip.oneWayLabel)}</strong>
            <span class="stretch-widget-sub">${escapeHtml(trip.transitSummary)}</span>
          </div>
          <div style="text-align:right;">
            <strong>${escapeHtml(formatFare(trip))}</strong>
            <span class="stretch-widget-sub">Est. return</span>
          </div>
        </div>
        <div class="p2-widget-meta">
          <div><strong>Best dates:</strong> ${escapeHtml(bestDatesText)}</div>
          <div><strong>Highlight:</strong> ${escapeHtml(topGem)}</div>
        </div>
      </div>
    `;

    activeWidgetPopup = L.popup({
      className: "route-time-widget-popup",
      offset: [0, -8],
      closeButton: true,
      autoPan: true
    })
      .setLatLng(anchor)
      .setContent(html)
      .openOn(map);
  }

  function renderMapRoutes(fitBounds = true) {
    if (!map || !routesLayerGroup || !midpointLayerGroup) return;
    routesLayerGroup.clearLayers();
    midpointLayerGroup.clearLayers();
    routeVisuals = {};

    const visibleTrips = getVisibleTrips();
    const boundsCoords = [PHASE2_DATA.hub.coords];

    visibleTrips.forEach((trip) => {
      const isSelected = state.selectedTripId === trip.id;
      const hasSelection = Boolean(state.selectedTripId);
      const opacity = hasSelection ? (isSelected ? 0.96 : 0.25) : 0.82;
      const weight = isSelected ? 6 : 3.8;
      const dashArray = trip.mode === "rail" ? null : "7, 7";

      trip.routeCoords.forEach((c) => boundsCoords.push(c));

      const visibleLine = L.polyline(trip.routeCoords, {
        color: trip.color,
        weight,
        opacity,
        dashArray,
        lineCap: "round",
        lineJoin: "round",
        interactive: false
      }).addTo(routesLayerGroup);

      const hitLine = L.polyline(trip.routeCoords, {
        color: trip.color,
        weight: 18,
        opacity: 0.001,
        interactive: true
      }).addTo(routesLayerGroup);

      hitLine.on("mouseover", () => {
        if (state.selectedTripId !== trip.id) {
          visibleLine.setStyle({ weight: 5.5, opacity: 0.98 });
        }
      });

      hitLine.on("mouseout", () => {
        if (state.selectedTripId !== trip.id) {
          const dimmed = Boolean(state.selectedTripId);
          visibleLine.setStyle({ weight: 3.8, opacity: dimmed ? 0.25 : 0.82 });
        }
      });

      hitLine.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectTrip(trip.id, { scrollCard: true, popupLatLng: e.latlng, zoomTo: false });
      });

      const pinIcon = L.divIcon({
        className: "",
        html: `<div class="custom-pin ${isSelected ? "pin-selected" : ""}" style="background:${trip.color};${isSelected ? "transform:scale(1.18);box-shadow:0 0 0 4px rgba(15,23,42,0.22);" : ""}">${trip.number}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker(trip.coords, {
        icon: pinIcon,
        zIndexOffset: isSelected ? 800 : 400
      }).addTo(routesLayerGroup);

      marker.bindTooltip(`${trip.number}. ${trip.name.split("—")[0].trim()} (${formatDurationShort(trip.oneWayMinutes)})`, {
        direction: "top",
        offset: [0, -14]
      });

      marker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectTrip(trip.id, { scrollCard: true, popupLatLng: trip.coords, zoomTo: false });
      });

      if (isSelected) {
        const mid = getRouteMidpoint(trip.routeCoords);
        const badgeIcon = L.divIcon({
          className: "",
          html: `<div class="stretch-time-badge stretch-active" style="--route-color:${trip.color}; --route-soft:${trip.colorSoft};">${escapeHtml(formatDurationShort(trip.oneWayMinutes))} • ${escapeHtml(formatFare(trip))}</div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0]
        });
        L.marker(mid, { icon: badgeIcon, interactive: false, zIndexOffset: 900 }).addTo(midpointLayerGroup);
      }

      routeVisuals[trip.id] = { visibleLine, hitLine, marker };
    });

    if (fitBounds && boundsCoords.length >= 2) {
      map.fitBounds(L.latLngBounds(boundsCoords), { padding: [42, 42], maxZoom: 11 });
    }
  }

  /* 3. Left-Side Destination Cards */
  function renderCards() {
    const container = document.getElementById("p2CardsContainer");
    if (!container) return;

    const visibleTrips = getVisibleTrips();
    if (visibleTrips.length === 0) {
      container.innerHTML = `<div class="card" style="padding:1.25rem;">No destinations match this filter. Click "Show All 8 Places" to reset.</div>`;
      return;
    }

    container.innerHTML = visibleTrips
      .map((trip) => {
        const isSelected = state.selectedTripId === trip.id;
        const datesText = trip.bestDates.map((d) => DATE_LABELS[d] || d).join(" • ");
        const isHolidaySafe = trip.bestDates.includes("dec25") || trip.bestDates.includes("dec26");
        const isXmasEveOk = trip.bestDates.includes("dec24");

        let statusClass = "arrival-on-time";
        let statusLabel = trip.openSummary;
        if (!isHolidaySafe && !isXmasEveOk) {
          statusClass = "arrival-late";
        }

        const expandedHtml = isSelected
          ? `
            <div class="route-card-expanded">
              <p class="p2-card-summary">${escapeHtml(trip.summary)}</p>
              <div class="p2-card-holiday-mini"><strong>Holiday Timing:</strong> ${escapeHtml(trip.holidayNote)}</div>
              <div class="p2-card-gems-preview">
                <span class="card-booking-title">Top Museums &amp; Hidden Gems</span>
                <ul>
                  ${trip.gems
                    .slice(0, 3)
                    .map((g) => `<li><strong>${escapeHtml(g.title)}:</strong> ${escapeHtml(g.detail)}</li>`)
                    .join("")}
                </ul>
              </div>
              <div class="card-booking-links">
                <span class="card-booking-title">Verified Rail &amp; Museum Links</span>
                <div class="booking-pill-row">
                  ${trip.bookingLinks
                    .map(
                      (lnk) =>
                        `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="booking-link-pill" onclick="event.stopPropagation()">${escapeHtml(lnk.label)} &nearr;</a>`
                    )
                    .join("")}
                </div>
              </div>
              <button type="button" class="jump-itinerary-btn" data-jump-trip="${trip.id}">
                Open Full Photos &amp; Hidden Gems Guide &darr;
              </button>
            </div>
          `
          : "";

        return `
          <article
            class="route-card ${isSelected ? "selected" : ""}"
            data-trip-id="${trip.id}"
            style="--route-color:${trip.color}; --route-soft:${trip.colorSoft};"
            tabindex="0"
            role="button"
            aria-pressed="${isSelected ? "true" : "false"}"
          >
            <div class="route-card-top">
              <span class="route-tag">Option ${trip.number} • ${trip.mode === "rail" ? "Train" : trip.mode === "bus" ? "Local Bus" : "Local Walk"}</span>
              <span class="route-badge">${escapeHtml(trip.badge)}</span>
            </div>
            <h3>${escapeHtml(trip.name)}</h3>
            <div class="mode-pill">${escapeHtml(trip.transitSummary)}</div>

            <div class="route-metrics">
              <div class="metric-item">
                <span>One-Way</span>
                <strong>${escapeHtml(trip.oneWayLabel)}</strong>
              </div>
              <div class="metric-item">
                <span>Est. Return</span>
                <strong>${escapeHtml(formatFare(trip))}</strong>
              </div>
              <div class="metric-item">
                <span>Best Days</span>
                <strong>${escapeHtml(datesText)}</strong>
              </div>
            </div>

            <div class="route-arrival-row">
              <span class="arrival-pill ${statusClass}">${escapeHtml(statusLabel)}</span>
            </div>

            ${expandedHtml}
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".route-card").forEach((card) => {
      const id = card.dataset.tripId;
      card.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest(".jump-itinerary-btn")) return;
        if (state.selectedTripId === id) {
          state.selectedTripId = null;
          closeWidgetPopup();
          renderCards();
          renderMapRoutes(false);
        } else {
          selectTrip(id, { scrollCard: false, zoomTo: true });
        }
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectTrip(id, { scrollCard: false, zoomTo: true });
        }
      });
    });

    container.querySelectorAll(".jump-itinerary-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.jumpTrip;
        state.detailTripId = id;
        renderDetailSection();
        const target = document.getElementById("p2DetailSection");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function selectTrip(tripId, opts = {}) {
    const trip = getTripById(tripId);
    if (!trip) return;

    state.selectedTripId = tripId;
    state.detailTripId = tripId;

    renderCards();
    renderMapRoutes(false);
    renderDetailSection();

    if (opts.zoomTo && map) {
      map.fitBounds(L.latLngBounds(trip.routeCoords), { padding: [55, 55], maxZoom: 11 });
    }

    openTripWidget(trip, opts.popupLatLng || getRouteMidpoint(trip.routeCoords));

    if (opts.scrollCard) {
      const cardEl = document.querySelector(`.route-card[data-trip-id="${tripId}"]`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  /* 4. Ready-Made Dec 23–27 Itineraries */
  function renderSchedules() {
    const tabsEl = document.getElementById("scheduleTabs");
    const contentEl = document.getElementById("scheduleContent");
    if (!tabsEl || !contentEl) return;

    tabsEl.innerHTML = PHASE2_DATA.suggestedSchedules
      .map(
        (sched) => `
          <button
            type="button"
            class="itinerary-tab ${sched.id === state.activeScheduleId ? "active" : ""}"
            data-sched-id="${sched.id}"
            style="--tab-color:#0f766e;"
          >
            ${escapeHtml(sched.name)}
          </button>
        `
      )
      .join("");

    tabsEl.querySelectorAll(".itinerary-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeScheduleId = btn.dataset.schedId;
        renderSchedules();
      });
    });

    const active =
      PHASE2_DATA.suggestedSchedules.find((s) => s.id === state.activeScheduleId) ||
      PHASE2_DATA.suggestedSchedules[0];

    contentEl.innerHTML = `
      <p class="schedule-tagline">${escapeHtml(active.tagline)}</p>
      <div class="schedule-days-grid">
        ${active.days
          .map((d) => {
            const trip = getTripById(d.tripId);
            const color = trip ? trip.color : "#0f766e";
            const soft = trip ? trip.colorSoft : "rgba(15,118,110,0.12)";
            const fare = trip ? formatFare(trip) : "";
            const time = trip ? trip.oneWayLabel : "";
            return `
              <button
                type="button"
                class="schedule-day-card"
                data-trip-id="${escapeHtml(d.tripId)}"
                style="--route-color:${color}; --route-soft:${soft};"
              >
                <div class="schedule-day-head">
                  <span class="schedule-date-badge">${escapeHtml(d.date)}</span>
                  <span class="schedule-fare-mini">${escapeHtml(fare)}</span>
                </div>
                <h4>${escapeHtml(d.title)}</h4>
                <p>${escapeHtml(d.note)}</p>
                <span class="schedule-card-foot">${escapeHtml(time)} &bull; Click to inspect &rarr;</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;

    contentEl.querySelectorAll(".schedule-day-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tripId = btn.dataset.tripId;
        state.dateFilter = "all";
        syncDateFilterPills();
        renderHolidayCalendar();
        selectTrip(tripId, { scrollCard: false, zoomTo: true });
        const target = document.getElementById("p2DetailSection");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* 5. Detailed Destination & Hidden Gems Explorer */
  function renderDetailSection() {
    const tabsEl = document.getElementById("p2DetailTabs");
    const contentEl = document.getElementById("p2DetailContent");
    if (!tabsEl || !contentEl) return;

    tabsEl.innerHTML = PHASE2_DATA.dayTrips
      .map((t) => {
        const shortName = t.name.split("—")[0].trim();
        return `
          <button
            type="button"
            class="itinerary-tab ${t.id === state.detailTripId ? "active" : ""}"
            data-detail-id="${t.id}"
            style="--tab-color:${t.color};"
          >
            ${t.number}. ${escapeHtml(shortName)}
          </button>
        `;
      })
      .join("");

    tabsEl.querySelectorAll(".itinerary-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.detailTripId = btn.dataset.detailId;
        renderDetailSection();
      });
    });

    const trip = getTripById(state.detailTripId) || PHASE2_DATA.dayTrips[0];
    const bestDatesText = trip.bestDates.map((d) => DATE_LABELS[d] || d).join(", ");
    const photosHtml = (trip.photos || [])
      .map((key) => {
        const p = PHASE2_DATA.photos[key];
        if (!p) return "";
        return `
          <div class="gallery-card" data-photo-key="${escapeHtml(key)}" style="--route-color:${trip.color};" tabindex="0" role="button">
            <img class="gallery-thumb" src="${escapeHtml(p.src)}" alt="${escapeHtml(p.title)}" loading="lazy" />
            <div class="gallery-meta">
              <strong>${escapeHtml(p.title)}</strong>
              <p>${escapeHtml(p.caption)}</p>
            </div>
          </div>
        `;
      })
      .join("");

    contentEl.innerHTML = `
      <div class="p2-detail-wrap" style="--route-color:${trip.color}; --route-soft:${trip.colorSoft};">
        <div class="itinerary-banner">
          <div>
            <span class="route-badge" style="margin-bottom:0.4rem;display:inline-block;">Option ${trip.number} • ${escapeHtml(trip.badge)}</span>
            <h3>${escapeHtml(trip.name)}</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);">${escapeHtml(trip.summary)}</p>
          </div>
          <div class="p2-banner-stats">
            <div><span>From Hitchin Station</span><strong>${escapeHtml(trip.transitSummary)}</strong></div>
            <div><span>One-Way Time</span><strong>${escapeHtml(trip.oneWayLabel)}</strong></div>
            <div><span>Est. Return Fare</span><strong>${escapeHtml(formatFare(trip))}${state.railcard && trip.railcardEligible ? " (Railcard)" : ""}</strong></div>
            <div><span>Best Open Days</span><strong>${escapeHtml(bestDatesText)}</strong></div>
          </div>
        </div>

        <div class="holiday-alert-box">
          <strong>Dec 23–27 Holiday Opening &amp; Rail Note:</strong> ${escapeHtml(trip.holidayNote)}
        </div>

        ${
          photosHtml
            ? `
          <div class="itinerary-gallery-wrap">
            <div class="subsection-head">
              <h4>Scenic &amp; Museum Preview</h4>
              <span>Click any photo to zoom full-screen</span>
            </div>
            <div class="itinerary-gallery p2-photo-grid">
              ${photosHtml}
            </div>
          </div>
        `
            : ""
        }

        <div class="subsection-head">
          <h4>Handpicked Museums &amp; Hidden Gems</h4>
          <span>Curated for walkable public-transport day trips</span>
        </div>
        <div class="gems-grid">
          ${trip.gems
            .map(
              (gem, idx) => `
                <article class="gem-card">
                  <span class="gem-num">${idx + 1}</span>
                  <div>
                    <h5>${escapeHtml(gem.title)}</h5>
                    <p>${escapeHtml(gem.detail)}</p>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>

        <div class="booking-links-panel" style="margin-top:1.25rem;margin-bottom:0;">
          <h4>Verified Ticket &amp; Museum Official Links</h4>
          <div class="booking-links-grid">
            ${trip.bookingLinks
              .map(
                (lnk) => `
                  <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="booking-card-link">
                    <strong>${escapeHtml(lnk.label)} &nearr;</strong>
                    <span>${escapeHtml(lnk.url.replace(/^https?:\/\//, ""))}</span>
                  </a>
                `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    contentEl.querySelectorAll(".gallery-card[data-photo-key]").forEach((card) => {
      const open = () => openLightbox(card.dataset.photoKey);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* 6. Photo Lightbox */
  function openLightbox(photoKey) {
    const photo = PHASE2_DATA.photos[photoKey];
    const modal = document.getElementById("photoLightbox");
    if (!photo || !modal) return;
    document.getElementById("lightboxImg").src = photo.src;
    document.getElementById("lightboxImg").alt = photo.title;
    document.getElementById("lightboxTitle").textContent = photo.title;
    document.getElementById("lightboxDesc").textContent = photo.caption;
    document.getElementById("lightboxCredit").textContent = `Photo source: ${photo.credit}`;
    modal.hidden = false;
  }

  function closeLightbox() {
    const modal = document.getElementById("photoLightbox");
    if (modal) modal.hidden = true;
  }

  function bindGlobalControls() {
    document.querySelectorAll("#p2CurrencyToggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currency = btn.dataset.currency;
        document.querySelectorAll("#p2CurrencyToggle button").forEach((b) => b.classList.toggle("active", b === btn));
        renderAll(false);
      });
    });

    const railcardToggle = document.getElementById("railcardToggle");
    if (railcardToggle) {
      railcardToggle.addEventListener("change", () => {
        state.railcard = railcardToggle.checked;
        renderAll(false);
      });
    }

    document.querySelectorAll("#p2DateFilterPills button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dateFilter = btn.dataset.date;
        syncDateFilterPills();
        if (state.selectedTripId && !getVisibleTrips().some((t) => t.id === state.selectedTripId)) {
          state.selectedTripId = null;
          closeWidgetPopup();
        }
        renderAll(true);
      });
    });

    const sortSelect = document.getElementById("p2SortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sortBy = sortSelect.value;
        renderCards();
      });
    }

    const resetBtn = document.getElementById("p2ResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.dateFilter = "all";
        state.sortBy = "default";
        state.selectedTripId = null;
        if (sortSelect) sortSelect.value = "default";
        syncDateFilterPills();
        closeWidgetPopup();
        renderAll(true);
      });
    }

    const lightbox = document.getElementById("photoLightbox");
    const closeBtn = document.getElementById("lightboxCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  function renderAll(fitMap = true) {
    renderHolidayCalendar();
    renderCards();
    renderMapRoutes(fitMap);
    renderSchedules();
    renderDetailSection();
    if (state.selectedTripId) {
      const selected = getTripById(state.selectedTripId);
      if (selected && activeWidgetPopup && map && map.hasLayer(activeWidgetPopup)) {
        openTripWidget(selected, activeWidgetPopup.getLatLng());
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindGlobalControls();
    initMap();
    renderAll(true);
  });
})();
