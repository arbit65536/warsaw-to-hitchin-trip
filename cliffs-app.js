/* Weekday Chalk Cliffs & Coastal Day Trips (Dec 28–31, 2026) Interactive App */
(() => {
  const state = {
    currency: "GBP",
    railcard: false,
    dateFilter: "all",
    modeFilter: "all",
    sortBy: "default",
    selectedId: null,
    detailId: CLIFFS_DATA.options[0].id
  };

  let map = null;
  let routesLayerGroup = null;
  let midpointLayerGroup = null;
  let activeWidgetPopup = null;

  const DATE_LABELS = {
    dec28: "Mon 28",
    dec29: "Tue 29",
    dec30: "Wed 30",
    dec31: "Thu 31"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getDiyGbp(opt) {
    const mult = state.railcard && opt.railcardEligible ? 0.72 : 1;
    return Math.round(opt.diyReturnGbp * mult);
  }

  function formatMoney(gbp) {
    const fx = CLIFFS_DATA.exchangeRates[state.currency] || CLIFFS_DATA.exchangeRates.GBP;
    const converted = Math.round(gbp * fx.rate);
    return state.currency === "PLN" ? `${converted} ${fx.symbol}` : `${fx.symbol}${converted}`;
  }

  function formatDurationShort(mins) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m ? `${h}h ${m}m` : `${h}h`;
  }

  function getOptionById(id) {
    return CLIFFS_DATA.options.find((o) => o.id === id) || null;
  }

  function getVisibleOptions() {
    let list = CLIFFS_DATA.options.filter((opt) => {
      if (state.dateFilter !== "all" && !opt.bestDates.includes(state.dateFilter)) {
        return false;
      }
      if (state.modeFilter === "tour-best") {
        return opt.recommendedMode === "tour" || opt.recommendedMode === "both";
      }
      if (state.modeFilter === "diy-easy") {
        return opt.recommendedMode === "diy" || opt.id === "white-cliffs-dover" || opt.id === "seven-sisters";
      }
      if (state.modeFilter === "easy-walk") {
        return opt.difficulty === "easy" || opt.difficulty === "easy-mod";
      }
      return true;
    });

    if (state.sortBy === "time-asc") {
      list = [...list].sort((a, b) => a.oneWayMinutes - b.oneWayMinutes);
    } else if (state.sortBy === "diy-asc") {
      list = [...list].sort((a, b) => getDiyGbp(a) - getDiyGbp(b));
    } else if (state.sortBy === "tour-asc") {
      list = [...list].sort((a, b) => a.tourGbp - b.tourGbp);
    }
    return list;
  }

  function getRouteMidpoint(coords) {
    if (!coords || coords.length === 0) return CLIFFS_DATA.hubs.london.coords;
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
    let target = total * 0.62;
    for (const s of segs) {
      if (target <= s.len || s.len === 0) {
        const t = s.len === 0 ? 0.5 : target / s.len;
        return [s.a[0] + (s.b[0] - s.a[0]) * t, s.a[1] + (s.b[1] - s.a[1]) * t];
      }
      target -= s.len;
    }
    return coords[Math.floor(coords.length / 2)];
  }

  /* 1. Weekday Daylight & Engineering Calendar */
  function renderCalendar() {
    const container = document.getElementById("cliffsCalendarStrip");
    if (!container) return;

    container.innerHTML = CLIFFS_DATA.weekdayCalendar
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
            <p class="cal-rail"><strong>${escapeHtml(day.sunset)}</strong> &bull; ${escapeHtml(day.railStatus)}</p>
            <p class="cal-advice">${escapeHtml(day.advice)}</p>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".cal-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.date;
        state.dateFilter = state.dateFilter === key ? "all" : key;
        if (state.selectedId && !getVisibleOptions().some((o) => o.id === state.selectedId)) {
          state.selectedId = null;
          closeWidgetPopup();
        }
        renderAll();
      });
    });
  }

  /* 2. Interactive Leaflet Map (Zero API Keys / No CARTO) */
  function initMap() {
    const mapEl = document.getElementById("cliffsMap");
    if (!mapEl || typeof L === "undefined") return;

    const esriStreet = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri — Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, TomTom",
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
      attribution: "Map data: &copy; OpenStreetMap contributors, SRTM | Style: &copy; OpenTopoMap",
      maxZoom: 17
    });

    map = L.map("cliffsMap", {
      center: [51.2, -0.35],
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

    // Hitchin Base Marker
    const hitchinIcon = L.divIcon({
      className: "",
      html: `<div class="hub-pin-wrap"><span class="hub-pin-dot">H</span><span class="hub-pin-label">Hitchin Base</span></div>`,
      iconSize: [120, 30],
      iconAnchor: [14, 15]
    });
    L.marker(CLIFFS_DATA.hubs.hitchin.coords, { icon: hitchinIcon, zIndexOffset: 1000 })
      .addTo(map)
      .bindPopup(
        `<div class="stretch-widget">
          <div class="stretch-widget-head" style="color:#0f766e;">Your Base</div>
          <div class="stretch-widget-title">${escapeHtml(CLIFFS_DATA.hubs.hitchin.name)}</div>
          <p style="font-size:12px;color:#334155;margin:0;">${escapeHtml(CLIFFS_DATA.hubs.hitchin.note)}</p>
        </div>`,
        { className: "route-time-widget-popup" }
      );

    // Central London Hub Marker
    const londonIcon = L.divIcon({
      className: "",
      html: `<div class="hub-pin-wrap"><span class="hub-pin-dot" style="background:#1e293b;">L</span><span class="hub-pin-label">London (St Pancras / Victoria)</span></div>`,
      iconSize: [215, 30],
      iconAnchor: [14, 15]
    });
    L.marker(CLIFFS_DATA.hubs.london.coords, { icon: londonIcon, zIndexOffset: 950 })
      .addTo(map)
      .bindPopup(
        `<div class="stretch-widget">
          <div class="stretch-widget-head" style="color:#1e293b;">Tour &amp; HS1 Hub</div>
          <div class="stretch-widget-title">${escapeHtml(CLIFFS_DATA.hubs.london.name)}</div>
          <p style="font-size:12px;color:#334155;margin:0;">${escapeHtml(CLIFFS_DATA.hubs.london.note)}</p>
        </div>`,
        { className: "route-time-widget-popup" }
      );

    map.on("click", () => {
      if (state.selectedId) {
        state.selectedId = null;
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

  function openOptionWidget(opt, latlng) {
    if (!map) return;
    const anchor = latlng || getRouteMidpoint(opt.routeCoords);
    const html = `
      <div class="stretch-widget" style="--route-color:${opt.color}; --route-soft:${opt.colorSoft};">
        <div class="stretch-widget-head" style="color:${opt.color};">Option ${opt.number} • ${escapeHtml(opt.badge)}</div>
        <div class="stretch-widget-title">${escapeHtml(opt.name)}</div>
        <div class="stretch-widget-totals">
          <div>
            <strong>${escapeHtml(formatDurationShort(opt.oneWayMinutes))}</strong>
            <span class="stretch-widget-sub">One-way from London</span>
          </div>
          <div style="text-align:right;">
            <strong>DIY ${escapeHtml(formatMoney(getDiyGbp(opt)))} / Tour ${escapeHtml(formatMoney(opt.tourGbp))}</strong>
            <span class="stretch-widget-sub">${escapeHtml(opt.daylightWindow)}</span>
          </div>
        </div>
        <div class="p2-widget-meta">
          <div><strong>Walk level:</strong> ${escapeHtml(opt.difficultyLabel)}</div>
          <div><strong>Winter rule:</strong> ${escapeHtml(opt.cliffCutoff)}</div>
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

    const visible = getVisibleOptions();
    const boundsCoords = [CLIFFS_DATA.hubs.london.coords, CLIFFS_DATA.hubs.hitchin.coords];

    visible.forEach((opt) => {
      const isSelected = state.selectedId === opt.id;
      const hasSelection = Boolean(state.selectedId);
      const opacity = hasSelection ? (isSelected ? 0.96 : 0.24) : 0.84;
      const weight = isSelected ? 6 : 3.8;
      const dashArray = opt.recommendedMode === "tour" ? "8, 7" : null;

      opt.routeCoords.forEach((c) => boundsCoords.push(c));

      const visibleLine = L.polyline(opt.routeCoords, {
        color: opt.color,
        weight,
        opacity,
        dashArray,
        lineCap: "round",
        lineJoin: "round",
        interactive: false
      }).addTo(routesLayerGroup);

      const hitLine = L.polyline(opt.routeCoords, {
        color: opt.color,
        weight: 18,
        opacity: 0.001,
        interactive: true
      }).addTo(routesLayerGroup);

      hitLine.on("mouseover", () => {
        if (state.selectedId !== opt.id) {
          visibleLine.setStyle({ weight: 5.5, opacity: 0.98 });
        }
      });

      hitLine.on("mouseout", () => {
        if (state.selectedId !== opt.id) {
          visibleLine.setStyle({ weight: 3.8, opacity: state.selectedId ? 0.24 : 0.84 });
        }
      });

      hitLine.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectOption(opt.id, { scrollCard: true, popupLatLng: e.latlng, zoomTo: false });
      });

      const pinIcon = L.divIcon({
        className: "",
        html: `<div class="custom-pin ${isSelected ? "pin-selected" : ""}" style="background:${opt.color};${isSelected ? "transform:scale(1.18);box-shadow:0 0 0 4px rgba(15,23,42,0.22);" : ""}">${opt.number}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker(opt.coords, {
        icon: pinIcon,
        zIndexOffset: isSelected ? 800 : 400
      }).addTo(routesLayerGroup);

      marker.bindTooltip(`${opt.number}. ${opt.name} (${formatDurationShort(opt.oneWayMinutes)})`, {
        direction: "top",
        offset: [0, -14]
      });

      marker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectOption(opt.id, { scrollCard: true, popupLatLng: opt.coords, zoomTo: false });
      });

      if (isSelected) {
        const mid = getRouteMidpoint(opt.routeCoords);
        const badgeIcon = L.divIcon({
          className: "",
          html: `<div class="stretch-time-badge stretch-active" style="--route-color:${opt.color}; --route-soft:${opt.colorSoft};">${escapeHtml(formatDurationShort(opt.oneWayMinutes))} • DIY ${escapeHtml(formatMoney(getDiyGbp(opt)))} / Tour ${escapeHtml(formatMoney(opt.tourGbp))}</div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0]
        });
        L.marker(mid, { icon: badgeIcon, interactive: false, zIndexOffset: 900 }).addTo(midpointLayerGroup);
      }
    });

    if (fitBounds && boundsCoords.length >= 2) {
      map.fitBounds(L.latLngBounds(boundsCoords), { padding: [38, 38], maxZoom: 10 });
    }
  }

  /* 3. Left-Side Option Cards */
  function renderCards() {
    const container = document.getElementById("cliffsCardsContainer");
    if (!container) return;

    const visible = getVisibleOptions();
    if (visible.length === 0) {
      container.innerHTML = `<div class="card" style="padding:1.25rem;">No coastlines match the current filters. Click "Show All 6 Coastlines" to reset.</div>`;
      return;
    }

    container.innerHTML = visible
      .map((opt) => {
        const isSelected = state.selectedId === opt.id;
        const datesText = opt.bestDates.map((d) => DATE_LABELS[d] || d).join(" • ");

        const expandedHtml = isSelected
          ? `
            <div class="route-card-expanded">
              <p class="p2-card-summary">${escapeHtml(opt.summary)}</p>
              <div class="p2-card-holiday-mini"><strong>Walk &amp; Daylight Tip:</strong> ${escapeHtml(opt.walkingTip)}</div>
              <div class="card-booking-links">
                <span class="card-booking-title">Quick Booking &amp; Timetable Links</span>
                <div class="booking-pill-row">
                  ${opt.bookingLinks
                    .map(
                      (lnk) =>
                        `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="booking-link-pill" onclick="event.stopPropagation()">${escapeHtml(lnk.label)} &nearr;</a>`
                    )
                    .join("")}
                </div>
              </div>
              <button type="button" class="jump-itinerary-btn" data-jump-opt="${opt.id}">
                Open Guided Tour vs DIY Timeline &amp; Photos &darr;
              </button>
            </div>
          `
          : "";

        return `
          <article
            class="route-card ${isSelected ? "selected" : ""}"
            data-opt-id="${opt.id}"
            style="--route-color:${opt.color}; --route-soft:${opt.colorSoft};"
            tabindex="0"
            role="button"
            aria-pressed="${isSelected ? "true" : "false"}"
          >
            <div class="route-card-top">
              <span class="route-tag">Option ${opt.number} • ${escapeHtml(opt.region.split("•")[0].trim())}</span>
              <span class="route-badge">${escapeHtml(opt.badge)}</span>
            </div>
            <h3>${escapeHtml(opt.name)}</h3>
            <div class="mode-pill">${escapeHtml(opt.modeLabel)} &bull; ${escapeHtml(opt.difficultyLabel)}</div>

            <div class="route-metrics">
              <div class="metric-item">
                <span>From London</span>
                <strong>${escapeHtml(formatDurationShort(opt.oneWayMinutes))}</strong>
              </div>
              <div class="metric-item">
                <span>DIY Return</span>
                <strong>${escapeHtml(formatMoney(getDiyGbp(opt)))}</strong>
              </div>
              <div class="metric-item">
                <span>Guided Tour</span>
                <strong>~${escapeHtml(formatMoney(opt.tourGbp))}</strong>
              </div>
            </div>

            <div class="status-strip status-${opt.statusLevel}">
              <strong>${escapeHtml(opt.daylightWindow)}</strong> &bull; Best: ${escapeHtml(datesText)}<br />
              ${escapeHtml(opt.statusText)}
            </div>

            ${expandedHtml}
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".route-card").forEach((card) => {
      const id = card.dataset.optId;
      card.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest(".jump-itinerary-btn")) return;
        if (state.selectedId === id) {
          state.selectedId = null;
          closeWidgetPopup();
          renderCards();
          renderMapRoutes(false);
        } else {
          selectOption(id, { scrollCard: false, zoomTo: true });
        }
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectOption(id, { scrollCard: false, zoomTo: true });
        }
      });
    });

    container.querySelectorAll(".jump-itinerary-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.detailId = btn.dataset.jumpOpt;
        renderDetailSection();
        const target = document.getElementById("cliffsDetailSection");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function selectOption(id, opts = {}) {
    const opt = getOptionById(id);
    if (!opt) return;

    state.selectedId = id;
    state.detailId = id;

    renderCards();
    renderMapRoutes(false);
    renderDetailSection();

    if (opts.zoomTo && map) {
      map.fitBounds(L.latLngBounds(opt.routeCoords), { padding: [52, 52], maxZoom: 10 });
    }

    openOptionWidget(opt, opts.popupLatLng || getRouteMidpoint(opt.routeCoords));

    if (opts.scrollCard) {
      const cardEl = document.querySelector(`.route-card[data-opt-id="${id}"]`);
      if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /* 4. Detailed Guided Tour vs DIY Explorer */
  function renderDetailSection() {
    const tabsEl = document.getElementById("cliffsDetailTabs");
    const contentEl = document.getElementById("cliffsDetailContent");
    if (!tabsEl || !contentEl) return;

    tabsEl.innerHTML = CLIFFS_DATA.options
      .map((o) => {
        const shortName = o.name.split(":")[0].split("&")[0].trim();
        return `
          <button
            type="button"
            class="itinerary-tab ${o.id === state.detailId ? "active" : ""}"
            data-detail-id="${o.id}"
            style="--tab-color:${o.color};"
          >
            ${o.number}. ${escapeHtml(shortName)}
          </button>
        `;
      })
      .join("");

    tabsEl.querySelectorAll(".itinerary-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.detailId = btn.dataset.detailId;
        renderDetailSection();
      });
    });

    const opt = getOptionById(state.detailId) || CLIFFS_DATA.options[0];
    const bestDatesText = opt.bestDates.map((d) => DATE_LABELS[d] || d).join(", ");

    const photosHtml = (opt.photos || [])
      .map((key) => {
        const p = CLIFFS_DATA.photos[key];
        if (!p) return "";
        return `
          <div class="gallery-card" data-photo-key="${escapeHtml(key)}" style="--route-color:${opt.color};" tabindex="0" role="button">
            <img class="gallery-thumb" src="${escapeHtml(p.src)}" alt="${escapeHtml(p.title)}" loading="lazy" />
            <div class="gallery-meta">
              <strong>${escapeHtml(p.title)}</strong>
              <p>${escapeHtml(p.desc)}</p>
              <span class="photo-zoom-hint">Click to enlarge</span>
            </div>
          </div>
        `;
      })
      .join("");

    const tourRecommended = opt.recommendedMode === "tour";
    const diyRecommended = opt.recommendedMode === "diy";

    contentEl.innerHTML = `
      <div class="itinerary-banner" style="--route-color:${opt.color}; --route-soft:${opt.colorSoft};">
        <div>
          <span class="route-tag">Option ${opt.number} • ${escapeHtml(opt.region)}</span>
          <h3>${escapeHtml(opt.name)}</h3>
          <p>${escapeHtml(opt.summary)}</p>
        </div>
        <div class="p2-banner-stats">
          <div><span>One-Way</span><strong>${escapeHtml(opt.oneWayLabel)}</strong></div>
          <div><span>Daylight Walk</span><strong>${escapeHtml(opt.daylightWindow)}</strong></div>
          <div><span>Walk Effort</span><strong>${escapeHtml(opt.difficultyLabel)}</strong></div>
          <div><span>Best Weekdays</span><strong>${escapeHtml(bestDatesText)}</strong></div>
        </div>
      </div>

      <div class="holiday-alert-box">
        <strong>Dec 28–31 Rail &amp; Daylight Alert:</strong> ${escapeHtml(opt.statusText)}<br />
        <strong>Walking Tip:</strong> ${escapeHtml(opt.walkingTip)}
      </div>

      <!-- Side-by-Side Guided Tour vs DIY Public Transport -->
      <div class="tour-vs-diy-grid">
        <div class="stay-option-card ${tourRecommended ? "is-recommended" : ""}">
          <div class="route-card-top" style="margin-bottom:0.45rem;">
            <span class="route-tag" style="color:${opt.color};">Path A • Pre-Planned Guided Tour</span>
            <span class="route-badge">${tourRecommended ? "Recommended Here" : `~${formatMoney(opt.tourGbp)} pp`}</span>
          </div>
          <h3>${escapeHtml(opt.guidedTour.verdict)}</h3>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:0.7rem;">
            <strong>Operators:</strong> ${escapeHtml(opt.guidedTour.operators)}
          </p>
          <div class="cliff-kv-list">
            <div><span>Departure:</span> <strong>${escapeHtml(opt.guidedTour.departure)}</strong></div>
            <div><span>Return:</span> <strong>${escapeHtml(opt.guidedTour.returnTime)}</strong></div>
            <div><span>Est. Price:</span> <strong>${escapeHtml(opt.guidedTour.priceRange)}</strong></div>
          </div>
          <ul class="cliff-bullet-list">
            ${opt.guidedTour.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>

        <div class="stay-option-card ${diyRecommended ? "is-recommended" : ""}">
          <div class="route-card-top" style="margin-bottom:0.45rem;">
            <span class="route-tag" style="color:${opt.color};">Path B • DIY Car-Free Train &amp; Bus</span>
            <span class="route-badge">${diyRecommended ? "Best Value Here" : `~${formatMoney(getDiyGbp(opt))} return`}</span>
          </div>
          <h3>${escapeHtml(opt.diyPlan.verdict)}</h3>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:0.7rem;">
            <strong>Route:</strong> ${escapeHtml(opt.diyPlan.route)}
          </p>
          <div class="cliff-kv-list">
            <div><span>Est. Cost:</span> <strong>${escapeHtml(opt.diyPlan.priceNote)}</strong></div>
            <div><span>Transit Alert:</span> <strong>${escapeHtml(opt.diyPlan.transitWarning)}</strong></div>
          </div>
          <div class="cliff-timeline">
            ${opt.diyPlan.timeline
              .map(
                (step) => `
                  <div class="cliff-timeline-row">
                    <span class="cliff-time-pill" style="background:${opt.colorSoft};color:${opt.color};">${escapeHtml(step.time)}</span>
                    <span>${escapeHtml(step.step)}</span>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      </div>

      ${photosHtml ? `<h4 style="margin:1.3rem 0 0.65rem;">Coastal Views &amp; Landmarks (Click Any Photo)</h4><div class="photo-gallery p2-photo-grid">${photosHtml}</div>` : ""}

      <div class="booking-links-panel" style="margin-top:1.25rem;">
        <h4>Verified Tour &amp; Public Transport Booking Links</h4>
        <div class="booking-pill-row">
          ${opt.bookingLinks
            .map(
              (lnk) =>
                `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="booking-link-pill">${escapeHtml(lnk.label)} &nearr;</a>`
            )
            .join("")}
        </div>
      </div>
    `;

    contentEl.querySelectorAll(".gallery-card").forEach((card) => {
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

  /* 5. Photo Lightbox */
  function openLightbox(key) {
    const p = CLIFFS_DATA.photos[key];
    const box = document.getElementById("photoLightbox");
    if (!p || !box) return;
    document.getElementById("lightboxImg").src = p.src;
    document.getElementById("lightboxImg").alt = p.title;
    document.getElementById("lightboxTitle").textContent = p.title;
    document.getElementById("lightboxDesc").textContent = p.desc;
    document.getElementById("lightboxCredit").textContent = p.credit || "";
    box.hidden = false;
  }

  function closeLightbox() {
    const box = document.getElementById("photoLightbox");
    if (box) box.hidden = true;
  }

  function wireControls() {
    document.querySelectorAll("#cliffsCurrencyToggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currency = btn.dataset.currency;
        document.querySelectorAll("#cliffsCurrencyToggle button").forEach((b) =>
          b.classList.toggle("active", b.dataset.currency === state.currency)
        );
        renderCards();
        renderDetailSection();
        renderMapRoutes(false);
        if (state.selectedId) {
          const opt = getOptionById(state.selectedId);
          if (opt) openOptionWidget(opt);
        }
      });
    });

    const railcardToggle = document.getElementById("cliffsRailcardToggle");
    if (railcardToggle) {
      railcardToggle.addEventListener("change", () => {
        state.railcard = railcardToggle.checked;
        renderCards();
        renderDetailSection();
        renderMapRoutes(false);
        if (state.selectedId) {
          const opt = getOptionById(state.selectedId);
          if (opt) openOptionWidget(opt);
        }
      });
    }

    document.querySelectorAll("#cliffsModeFilterPills button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modeFilter = btn.dataset.mode;
        document.querySelectorAll("#cliffsModeFilterPills button").forEach((b) =>
          b.classList.toggle("active", b.dataset.mode === state.modeFilter)
        );
        if (state.selectedId && !getVisibleOptions().some((o) => o.id === state.selectedId)) {
          state.selectedId = null;
          closeWidgetPopup();
        }
        renderCards();
        renderMapRoutes(true);
      });
    });

    const sortSelect = document.getElementById("cliffsSortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sortBy = sortSelect.value;
        renderCards();
      });
    }

    const resetBtn = document.getElementById("cliffsResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.dateFilter = "all";
        state.modeFilter = "all";
        state.sortBy = "default";
        state.selectedId = null;
        if (sortSelect) sortSelect.value = "default";
        document.querySelectorAll("#cliffsModeFilterPills button").forEach((b) =>
          b.classList.toggle("active", b.dataset.mode === "all")
        );
        closeWidgetPopup();
        renderAll();
      });
    }

    const closeBtn = document.getElementById("lightboxCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    const lightbox = document.getElementById("photoLightbox");
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  function renderAll() {
    renderCalendar();
    renderCards();
    renderMapRoutes(true);
    renderDetailSection();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMap();
    wireControls();
    renderAll();
  });
})();
