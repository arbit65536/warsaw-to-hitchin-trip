(function () {
  "use strict";

  const CHECKLIST_STORAGE_KEY = "w2l_public_transit_checklist_2026_v1";

  const state = {
    currency: "EUR",
    bookingTier: "lastMinute",
    travelers: 1,
    departureDate: "2026-12-22",
    activeFilter: "all",
    sortBy: "default",
    selectedRouteId: null, // null = show all visible routes on map
    selectedLegIdx: null,
    itineraryRouteId: TRIP_DATA.routes[0].id
  };

  let map = null;
  const routeLayers = {};
  let stretchLabelsLayer = null;
  let activeStretchPopup = null;
  let costChart = null;
  let timeChart = null;

  function formatMoney(eurAmount) {
    const cfg = TRIP_DATA.exchangeRates[state.currency];
    const converted = Math.round(eurAmount * cfg.rate);
    return `${cfg.symbol}${converted.toLocaleString("en-US")}`;
  }

  function addDaysIso(isoDate, offsetDays) {
    const [y, m, d] = isoDate.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
    return dt.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "UTC"
    });
  }

  function getArrivalStatus(route) {
    const [y, m, d] = state.departureDate.split("-").map(Number);
    const arrival = new Date(Date.UTC(y, m - 1, d + route.arrivalDayOffset));
    const arrDay = arrival.getUTCDate();
    const arrMonth = arrival.getUTCMonth() + 1;
    const hr = typeof route.arrivalHour24 === "number" ? route.arrivalHour24 : 15;

    if (arrMonth === 12 && arrDay >= 25) {
      return { cssClass: "arrival-blocked", suffix: "✕ NO UK Rail/Ferries (Xmas Day!)" };
    }
    if (arrMonth === 12 && arrDay === 24) {
      if (route.id === "delft-daytime-stena" || hr >= 17.5) {
        return { cssClass: "arrival-late", suffix: "⚠ Tight/Past Dec 24 ~20:00 Rail Cutoff" };
      }
      return { cssClass: "arrival-on-time", suffix: "✓ Safe Xmas Eve" };
    }
    return { cssClass: "arrival-on-time", suffix: "✓ Full UK Rail" };
  }

  function computeRouteCosts(route) {
    const tierMult = TRIP_DATA.bookingTiers[state.bookingTier].multiplier;
    const rooms = Math.ceil(state.travelers / 2);

    const continental = Math.round(route.baseCosts.continental * state.travelers * tierMult);
    const seaFerry = route.stenaCabinCost
      ? Math.round((route.stenaBaseRailSail * state.travelers + route.stenaCabinCost * rooms) * tierMult)
      : Math.round(route.baseCosts.seaFerry * state.travelers * tierMult);
    const ukLocal = Math.round(route.baseCosts.ukLocal * state.travelers * tierMult);
    const hotels = Math.round(route.baseCosts.hotels * rooms * tierMult);
    const food = Math.round(route.baseCosts.food * state.travelers);

    const total = continental + seaFerry + ukLocal + hotels + food;
    const perPerson = Math.round(total / state.travelers);

    return { continental, seaFerry, ukLocal, hotels, food, total, perPerson };
  }

  function ratingDots(score) {
    return "●".repeat(score) + "○".repeat(5 - score);
  }

  function updateHeroKpis() {
    const coachRoute = TRIP_DATA.routes.find((r) => r.id === "direct-coach-ferry") || TRIP_DATA.routes[3];
    const sleeperRoute = TRIP_DATA.routes.find((r) => r.id === "dutchflyer-sleeper") || TRIP_DATA.routes[0];
    const daytimeRoute = TRIP_DATA.routes.find((r) => r.id === "delft-daytime-stena") || TRIP_DATA.routes[11];

    const coachCosts = computeRouteCosts(coachRoute);
    const sleeperCosts = computeRouteCosts(sleeperRoute);
    const daytimeCosts = daytimeRoute ? computeRouteCosts(daytimeRoute) : sleeperCosts;

    const elLow = document.getElementById("kpiLowestCost");
    const elSleep = document.getElementById("kpiSleeperCost");
    const elDay = document.getElementById("kpiDaytimeCost");
    if (elLow) elLow.textContent = formatMoney(coachCosts.total);
    if (elSleep) elSleep.textContent = formatMoney(sleeperCosts.total);
    if (elDay) elDay.textContent = formatMoney(daytimeCosts.total);

    const tierLabel = TRIP_DATA.bookingTiers[state.bookingTier].label;
    document.getElementById("costChartHint").textContent =
      `${state.travelers} ${state.travelers === 1 ? "traveler" : "travelers"} • ${tierLabel}`;
  }

  function getFilteredRoutes() {
    if (state.activeFilter === "all") return TRIP_DATA.routes;
    return TRIP_DATA.routes.filter((r) => (r.tags || []).includes(state.activeFilter));
  }

  function getSortedRoutes(routesList) {
    const list = [...routesList];
    if (state.sortBy === "cost-asc") {
      return list.sort((a, b) => computeRouteCosts(a).total - computeRouteCosts(b).total || a.number - b.number);
    }
    if (state.sortBy === "cost-desc") {
      return list.sort((a, b) => computeRouteCosts(b).total - computeRouteCosts(a).total || a.number - b.number);
    }
    if (state.sortBy === "time-asc") {
      return list.sort((a, b) => a.totalDoorToDoorHours - b.totalDoorToDoorHours || a.number - b.number);
    }
    if (state.sortBy === "time-desc") {
      return list.sort((a, b) => b.totalDoorToDoorHours - a.totalDoorToDoorHours || a.number - b.number);
    }
    if (state.sortBy === "transit-asc") {
      return list.sort((a, b) => (a.transitHours + a.ferryHours) - (b.transitHours + b.ferryHours) || a.number - b.number);
    }
    return list.sort((a, b) => a.number - b.number);
  }

  function initMap() {
    map = L.map("tripMap", {
      center: [51.35, 10.2],
      zoom: 5,
      minZoom: 4,
      maxZoom: 18,
      scrollWheelZoom: true
    });

    const esriStreet = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri &mdash; Source: Esri, HERE, Garmin, OpenStreetMap contributors",
        maxZoom: 18
      }
    );

    const osmStandard = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    });

    const esriTopo = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, FAO, NOAA, USGS",
        maxZoom: 18
      }
    );

    const openTopo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
      attribution: 'Map data: &copy; OpenStreetMap contributors, SRTM | Style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
      maxZoom: 17
    });

    esriStreet.addTo(map);

    const majorCitiesLayer = L.layerGroup();
    (TRIP_DATA.majorCities || []).forEach((city) => {
      const icon = L.divIcon({
        className: "",
        html: `<div class="major-city-marker"><span class="major-city-dot"></span><span class="major-city-label">${city.name}</span></div>`,
        iconSize: [90, 18],
        iconAnchor: [4, 9]
      });
      L.marker(city.coords, { icon, zIndexOffset: -500 })
        .bindPopup(`<strong>${city.name}</strong> (${city.country})<br/><span style="font-size:12px;color:#475569;">Major Europe/UK reference city</span>`)
        .addTo(majorCitiesLayer);
    });
    majorCitiesLayer.addTo(map);

    const excludedCitiesLayer = L.layerGroup();
    TRIP_DATA.excludedCities.forEach((city) => {
      const icon = L.divIcon({
        className: "",
        html: `<div class="skipped-city-badge">✕ ${city.name} (No Stay)</div>`,
        iconSize: [126, 22],
        iconAnchor: [63, 11]
      });
      L.marker(city.coords, { icon, zIndexOffset: -200 })
        .bindPopup(`<strong>${city.name}</strong><br/>${city.note}`)
        .addTo(excludedCitiesLayer);
    });
    excludedCitiesLayer.addTo(map);

    L.control.layers(
      {
        "Esri World Street (Clean Europe & UK)": esriStreet,
        "OpenStreetMap (Detailed Rail & Ferry)": osmStandard,
        "Esri World Topo (Relief & Cities)": esriTopo,
        "OpenTopoMap (Scenic Terrain)": openTopo
      },
      {
        "Major Europe & UK Cities": majorCitiesLayer,
        "Excluded Overnight Cities": excludedCitiesLayer
      },
      { collapsed: true }
    ).addTo(map);

    L.control.scale({ metric: true, imperial: true }).addTo(map);
    stretchLabelsLayer = L.layerGroup().addTo(map);

    TRIP_DATA.routes.forEach((route) => {
      const group = L.featureGroup();
      const lines = [];

      (route.legs || []).forEach((leg, legIdx) => {
        const dashArray = leg.mode === "coach" ? "3, 6" : leg.mode === "sea" ? "9, 7" : null;
        const visiblePoly = L.polyline(leg.coords, {
          color: route.color,
          weight: 4.5,
          dashArray,
          opacity: 0.9
        }).addTo(group);

        // Wide invisible hit-target polyline so clicking anywhere along a line works effortlessly
        const hitPoly = L.polyline(leg.coords, {
          color: route.color,
          weight: 18,
          opacity: 0,
          interactive: true
        }).addTo(group);

        hitPoly.on("mouseover", () => {
          if (!state.selectedRouteId || state.selectedRouteId === route.id) {
            visiblePoly.setStyle({ weight: 7.2 });
          }
        });

        hitPoly.on("mouseout", () => {
          const isActive = state.selectedRouteId === route.id;
          const isLegActive = isActive && state.selectedLegIdx === legIdx;
          visiblePoly.setStyle({
            weight: isLegActive ? 7.2 : isActive ? 5.2 : leg.mode === "rail" ? 4.5 : 3.8
          });
        });

        hitPoly.on("click", (e) => {
          L.DomEvent.stopPropagation(e);
          selectRoute(route.id, { fromMap: true, legIdx, clickLatLng: e.latlng });
        });

        lines.push({ poly: visiblePoly, hitPoly, kind: leg.mode, legIdx });
      });

      const markers = route.stops.map((stop, idx) => {
        const pinIcon = L.divIcon({
          className: "",
          html: `<div class="custom-pin" style="background:${route.color}">${idx + 1}</div>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13]
        });

        const marker = L.marker(stop.coords, { icon: pinIcon }).bindPopup(
          `<div style="min-width:195px">
            <div style="font-size:11px;font-weight:700;color:${route.color};text-transform:uppercase;">Option ${route.number} • ${stop.role}</div>
            <div style="font-weight:700;font-size:14px;margin:2px 0;">${stop.name} (${stop.country})</div>
            <div style="font-size:12px;color:#475569;">${stop.note}</div>
          </div>`
        );
        marker.on("click", () => selectRoute(route.id, { fromMap: true }));
        marker.addTo(group);
        return marker;
      });

      group.addTo(map);
      routeLayers[route.id] = { group, lines, markers };
    });

    setTimeout(() => {
      map.invalidateSize();
      fitMapToRoutes();
    }, 150);
  }

  function getPolylineMidpoint(coords) {
    if (!coords || coords.length === 0) return [51.5, 10.0];
    if (coords.length === 1) return coords[0];
    let totalLen = 0;
    const segLens = [];
    for (let i = 0; i < coords.length - 1; i++) {
      const dLat = coords[i + 1][0] - coords[i][0];
      const dLng = coords[i + 1][1] - coords[i][1];
      const len = Math.hypot(dLat, dLng);
      segLens.push(len);
      totalLen += len;
    }
    if (totalLen === 0) return coords[0];
    const target = totalLen / 2;
    let acc = 0;
    for (let i = 0; i < segLens.length; i++) {
      if (acc + segLens[i] >= target) {
        const t = segLens[i] === 0 ? 0 : (target - acc) / segLens[i];
        return [
          coords[i][0] + t * (coords[i + 1][0] - coords[i][0]),
          coords[i][1] + t * (coords[i + 1][1] - coords[i][1])
        ];
      }
      acc += segLens[i];
    }
    return coords[Math.floor(coords.length / 2)];
  }

  function renderStretchHighlights(route, activeLegIdx, clickLatLng) {
    if (!map || !stretchLabelsLayer) return;
    stretchLabelsLayer.clearLayers();
    if (activeStretchPopup) {
      map.closePopup(activeStretchPopup);
      activeStretchPopup = null;
    }
    if (!route || !route.legs || !route.legs.length) return;

    const modeIcons = { rail: "🚆", coach: "🚌", sea: "⛴" };

    route.legs.forEach((leg, idx) => {
      const mid = getPolylineMidpoint(leg.coords);
      const isClicked = idx === activeLegIdx;
      const iconHtml = `<div class="stretch-time-badge${isClicked ? " stretch-active" : ""}" style="--route-color:${route.color};--route-soft:${route.colorSoft};" title="${leg.from} → ${leg.to} (${leg.modeLabel})">${modeIcons[leg.mode] || "•"} ${leg.duration}</div>`;
      const badgeIcon = L.divIcon({
        className: "",
        html: iconHtml,
        iconSize: [0, 0],
        iconAnchor: [0, 0]
      });

      const badgeMarker = L.marker(mid, {
        icon: badgeIcon,
        zIndexOffset: isClicked ? 800 : 450
      });

      badgeMarker.bindTooltip(`${leg.from} → ${leg.to} • ${leg.modeLabel}`, {
        direction: "top",
        offset: [0, -14]
      });

      badgeMarker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectRoute(route.id, {
          fromMap: true,
          legIdx: idx,
          clickLatLng: L.latLng(mid),
          keepView: true
        });
      });

      badgeMarker.addTo(stretchLabelsLayer);
    });

    if (typeof activeLegIdx === "number" && route.legs[activeLegIdx]) {
      const clickedLeg = route.legs[activeLegIdx];
      const costs = computeRouteCosts(route);
      const anchor = clickLatLng || L.latLng(getPolylineMidpoint(clickedLeg.coords));

      const legsListHtml = route.legs
        .map((leg, idx) => {
          const ic = modeIcons[leg.mode] || "•";
          return `<li class="${idx === activeLegIdx ? "is-clicked" : ""}">
            <span>${ic} ${leg.from} → ${leg.to}</span>
            <strong>${leg.duration}</strong>
          </li>`;
        })
        .join("");

      const widgetHtml = `
        <div class="stretch-widget" style="--route-color:${route.color};--route-soft:${route.colorSoft};">
          <div class="stretch-widget-head" style="color:${route.color};">Option ${route.number} • ${route.daysCount}D / ${route.nightsCount}N</div>
          <div class="stretch-widget-title">${route.name}</div>
          <div class="stretch-widget-totals">
            <div>
              <strong>Total Trip: ${route.totalDoorToDoorHours.toFixed(1)} hrs</strong>
              <span class="stretch-widget-sub">${route.transitHours.toFixed(1)}h transit • ${route.ferryHours.toFixed(1)}h ferry • ${route.restHours.toFixed(1)}h rest</span>
            </div>
            <div style="text-align:right;">
              <strong>${formatMoney(costs.total)}</strong>
              <span class="stretch-widget-sub">Est. Total</span>
            </div>
          </div>
          <ul class="stretch-widget-list">${legsListHtml}</ul>
        </div>
      `;

      activeStretchPopup = L.popup({
        className: "route-time-widget-popup",
        offset: [0, -10],
        autoPan: false,
        maxWidth: 300
      })
        .setLatLng(anchor)
        .setContent(widgetHtml)
        .openOn(map);
    }
  }

  function collectRouteCoords(route) {
    const coords = [];
    (route.stops || []).forEach((s) => coords.push(s.coords));
    (route.legs || []).forEach((leg) => (leg.coords || []).forEach((p) => coords.push(p)));
    return coords;
  }

  function fitMapToRoutes() {
    if (!map) return;
    let targetRoutes = [];
    if (state.selectedRouteId) {
      const r = TRIP_DATA.routes.find((x) => x.id === state.selectedRouteId);
      if (r) targetRoutes = [r];
    } else {
      targetRoutes = getFilteredRoutes();
    }
    if (!targetRoutes.length) targetRoutes = TRIP_DATA.routes;

    const coords = [];
    targetRoutes.forEach((r) => coords.push(...collectRouteCoords(r)));
    if (coords.length > 0) {
      const bounds = L.latLngBounds(coords);
      map.fitBounds(bounds, { padding: [32, 32], maxZoom: 8 });
    }
  }

  function updateMapStyles(opts = {}) {
    const visibleIds = new Set(getFilteredRoutes().map((r) => r.id));

    TRIP_DATA.routes.forEach((route) => {
      const layer = routeLayers[route.id];
      if (!layer) return;
      const inFilter = visibleIds.has(route.id);
      const isFocused = inFilter && (!state.selectedRouteId || state.selectedRouteId === route.id);
      const isActive = state.selectedRouteId === route.id;

      layer.lines.forEach(({ poly, kind, legIdx }) => {
        const isLegActive = isActive && state.selectedLegIdx === legIdx;
        poly.setStyle({
          opacity: !inFilter ? 0.06 : isFocused ? (isLegActive ? 1 : 0.88) : 0.14,
          weight: isLegActive ? 7.2 : isActive ? 5.2 : kind === "rail" ? 4.5 : 3.8
        });
      });

      layer.markers.forEach((m) => m.setOpacity(!inFilter ? 0.08 : isFocused ? 1 : 0.2));
      if (isActive) {
        layer.group.bringToFront();
      }
    });
    if (!opts.skipFit) {
      fitMapToRoutes();
    }
  }

  function selectRoute(routeId, opts = {}) {
    if (opts.fromMap && routeId && state.activeFilter !== "all") {
      const visible = getFilteredRoutes();
      if (!visible.some((r) => r.id === routeId)) {
        state.activeFilter = "all";
        document.querySelectorAll("#routeFilterPills button").forEach((b) => {
          b.classList.toggle("active", b.dataset.filter === "all");
        });
      }
    }

    const wasSameRoute = Boolean(routeId && state.selectedRouteId === routeId);
    state.selectedRouteId = routeId;
    state.selectedLegIdx = typeof opts.legIdx === "number" ? opts.legIdx : null;
    if (routeId) {
      state.itineraryRouteId = routeId;
    }

    updateMapStyles({ skipFit: Boolean(opts.keepView || (opts.fromMap && wasSameRoute)) });
    const activeRoute = routeId ? TRIP_DATA.routes.find((r) => r.id === routeId) : null;
    renderStretchHighlights(activeRoute, state.selectedLegIdx, opts.clickLatLng || null);

    renderRouteCards();
    renderItinerary();
    renderComparisonTable();

    if (routeId) {
      const cardEl = document.querySelector(`.route-card[data-route-id="${routeId}"]`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function renderRouteCards() {
    const container = document.getElementById("routeCardsContainer");
    container.innerHTML = "";

    getSortedRoutes(getFilteredRoutes()).forEach((route) => {
      const costs = computeRouteCosts(route);
      const arrStatus = getArrivalStatus(route);
      const depDateStr = addDaysIso(state.departureDate, 0);
      const arrDateStr = addDaysIso(state.departureDate, route.arrivalDayOffset);
      const isSelected = state.selectedRouteId === route.id;
      const statusHtml = route.dec22Status
        ? `<div class="status-strip status-${route.dec22Status.level}"><strong>${route.dec22Status.badge}:</strong> ${route.dec22Status.note}</div>`
        : "";

      const card = document.createElement("article");
      card.className = `route-card${isSelected ? " active" : ""}`;
      card.dataset.routeId = route.id;
      card.style.setProperty("--route-color", route.color);
      card.style.setProperty("--route-soft", route.colorSoft);
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-pressed", String(isSelected));

      const cardBookingsHtml = (route.bookingLinks || [])
        .map(
          (b) =>
            `<a class="booking-link-pill" href="${b.url}" target="_blank" rel="noopener noreferrer" title="${b.note}">${b.label} &nearr;</a>`
        )
        .join("");

      const expandedHtml = isSelected
        ? `
        <div class="card-expanded-summary">
          <p>${route.summary}</p>
          <div class="cost-chips">
            <span class="cost-chip">Rail/Coach: ${formatMoney(costs.continental)}</span>
            <span class="cost-chip">Ferry: ${formatMoney(costs.seaFerry)}</span>
            <span class="cost-chip">UK/Hitchin: ${formatMoney(costs.ukLocal)}</span>
            <span class="cost-chip">Hotels: ${formatMoney(costs.hotels)}</span>
            <span class="cost-chip">Food: ${formatMoney(costs.food)}</span>
            <span class="cost-chip"><strong>Per Person: ${formatMoney(costs.perPerson)}</strong></span>
          </div>
          <div style="font-size:0.76rem;color:#475569;">
            <strong>Time Breakdown:</strong> ${route.transitHours.toFixed(1)}h rail/bus + ${route.ferryHours.toFixed(1)}h ferry/border + ${route.restHours.toFixed(1)}h stopover/rest = <strong>${route.totalDoorToDoorHours.toFixed(1)} hrs total</strong>
          </div>
          ${
            cardBookingsHtml
              ? `<div class="card-booking-links">
                  <span class="card-booking-title">Book Tickets Directly</span>
                  <div class="booking-pill-row">${cardBookingsHtml}</div>
                </div>`
              : ""
          }
          <button type="button" class="jump-itinerary-btn">View Full Day-by-Day Itinerary &darr;</button>
        </div>`
        : "";

      card.innerHTML = `
        <div class="route-card-top">
          <span class="route-tag">Option ${route.number} • ${route.daysCount}D / ${route.nightsCount}N</span>
          <span class="route-badge">${route.badge}</span>
        </div>
        <h3>${route.name}</h3>
        <div style="font-size:0.8rem;color:#475569;">
          <strong>Overnight:</strong> ${route.overnightSummary}
        </div>
        <span class="mode-pill">${route.modesSummary}</span>

        <div class="route-schedule">
          <div class="schedule-row">
            <span><span class="schedule-label">Depart:</span> <strong>${depDateStr} · ${route.departureTimeLabel}</strong></span>
            <span class="schedule-station">${route.departureStation}</span>
          </div>
          <div class="schedule-row">
            <span><span class="schedule-label">Arrive:</span> <span class="arrival-pill ${arrStatus.cssClass}">${arrDateStr} · ${route.arrivalTimeLabel} ${arrStatus.suffix}</span></span>
            <span class="schedule-station">${route.arrivalStation}</span>
          </div>
        </div>
        ${statusHtml}

        <div class="route-metrics">
          <div class="metric-item">
            <span>Est. Total</span>
            <strong>${formatMoney(costs.total)}</strong>
          </div>
          <div class="metric-item">
            <span>Transit + Sea</span>
            <strong>${(route.transitHours + route.ferryHours).toFixed(1)} hrs</strong>
          </div>
          <div class="metric-item">
            <span>Door-to-Door</span>
            <strong>${route.totalDoorToDoorHours.toFixed(1)} hrs</strong>
          </div>
        </div>
        ${expandedHtml}
      `;

      if (isSelected) {
        card.querySelectorAll(".card-booking-links a").forEach((a) => {
          a.addEventListener("click", (e) => e.stopPropagation());
        });
        const jumpBtn = card.querySelector(".jump-itinerary-btn");
        if (jumpBtn) {
          jumpBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const target = document.querySelector(".itinerary-section");
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      }

      card.addEventListener("click", () => selectRoute(route.id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectRoute(route.id);
        }
      });

      container.appendChild(card);
    });
  }

  function renderCharts() {
    const chartRoutes = getSortedRoutes(TRIP_DATA.routes);
    const labels = chartRoutes.map((r) => `Opt ${r.number}: ${r.name.split(" ")[0]} ${r.name.split(" ")[1]}`);
    const computed = chartRoutes.map(computeRouteCosts);
    const rate = TRIP_DATA.exchangeRates[state.currency].rate;
    const sym = TRIP_DATA.exchangeRates[state.currency].symbol;
    const conv = (v) => Math.round(v * rate);

    const costDatasets = [
      { label: "Continental Rail / Coach", data: computed.map((c) => conv(c.continental)), backgroundColor: "#0f766e" },
      { label: "Sea Ferry (+Cabin)", data: computed.map((c) => conv(c.seaFerry)), backgroundColor: "#1d4ed8" },
      { label: "UK Train / Local Transit", data: computed.map((c) => conv(c.ukLocal)), backgroundColor: "#64748b" },
      { label: "Overnight Hotels", data: computed.map((c) => conv(c.hotels)), backgroundColor: "#d97706" },
      { label: "Food & Meals", data: computed.map((c) => conv(c.food)), backgroundColor: "#9f1239" }
    ];

    if (costChart) {
      costChart.data.labels = labels;
      costChart.data.datasets.forEach((ds, idx) => {
        ds.data = costDatasets[idx].data;
      });
      costChart.options.scales.y.ticks.callback = (val) => `${sym}${val}`;
      costChart.update();
    } else {
      const ctxCost = document.getElementById("costChart").getContext("2d");
      costChart = new Chart(ctxCost, {
        type: "bar",
        data: { labels, datasets: costDatasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "bottom", labels: { boxWidth: 12, font: { family: "Plus Jakarta Sans", size: 12 } } },
            tooltip: {
              callbacks: {
                label: (ctx) => `${ctx.dataset.label}: ${sym}${ctx.parsed.y.toLocaleString("en-US")}`
              }
            }
          },
          scales: {
            x: { stacked: true, grid: { display: false } },
            y: {
              stacked: true,
              beginAtZero: true,
              ticks: { callback: (val) => `${sym}${val}` }
            }
          }
        }
      });
    }

    const timeDatasets = [
      {
        label: "Rail / Coach Transit (h)",
        data: chartRoutes.map((r) => r.transitHours),
        backgroundColor: "#0f766e"
      },
      {
        label: "Ferry & Border (h)",
        data: chartRoutes.map((r) => r.ferryHours),
        backgroundColor: "#1d4ed8"
      },
      {
        label: "Scenic Stopover & Rest (h)",
        data: chartRoutes.map((r) => r.restHours),
        backgroundColor: "#cbd5e1"
      }
    ];

    if (timeChart) {
      timeChart.data.labels = labels;
      timeChart.data.datasets.forEach((ds, idx) => {
        ds.data = timeDatasets[idx].data;
      });
      timeChart.update();
    } else {
      const timeCtx = document.getElementById("timeChart").getContext("2d");
      timeChart = new Chart(timeCtx, {
        type: "bar",
        data: { labels, datasets: timeDatasets },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "bottom", labels: { boxWidth: 12, font: { family: "Plus Jakarta Sans", size: 12 } } },
            tooltip: {
              callbacks: {
                label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.x} hrs`
              }
            }
          },
          scales: {
            x: {
              stacked: true,
              beginAtZero: true,
              title: { display: true, text: "Total Elapsed Hours (Departure to Hitchin Arrival)" }
            },
            y: { stacked: true, grid: { display: false } }
          }
        }
      });
    }
  }

  function renderItinerary() {
    const tabsEl = document.getElementById("itineraryTabs");
    const contentEl = document.getElementById("itineraryContent");
    tabsEl.innerHTML = "";

    TRIP_DATA.routes.forEach((route) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `itinerary-tab${state.itineraryRouteId === route.id ? " active" : ""}`;
      btn.style.setProperty("--tab-color", route.color);
      btn.textContent = `Option ${route.number}: ${route.overnightSummary.split("(")[0].trim()}`;
      btn.addEventListener("click", () => {
        state.itineraryRouteId = route.id;
        renderItinerary();
      });
      tabsEl.appendChild(btn);
    });

    const route = TRIP_DATA.routes.find((r) => r.id === state.itineraryRouteId) || TRIP_DATA.routes[0];
    const costs = computeRouteCosts(route);
    const arrStatus = getArrivalStatus(route);
    const depStr = addDaysIso(state.departureDate, 0);
    const arrivalStr = addDaysIso(state.departureDate, route.arrivalDayOffset);

    const daysHtml = route.itinerary
      .map((day) => {
        const dayDate = addDaysIso(state.departureDate, day.offsetDays);
        const itemsHtml = day.timeline
          .map(
            (step) =>
              `<li><span class="timeline-time">${step.time}</span><span>${step.text}</span></li>`
          )
          .join("");

        return `
          <div class="day-card" style="--route-color:${route.color}">
            <div class="day-card-head">
              <h4>${day.dayTitle}</h4>
              <span class="arrival-pill ${arrStatus.cssClass}">${dayDate}</span>
            </div>
            <div class="day-meta">${day.transitMeta}<br/><strong>Operators:</strong> ${day.operators}</div>
            <ul class="timeline-list">${itemsHtml}</ul>
            <div class="day-highlight"><strong>Tip &amp; Highlight:</strong> ${day.highlight}</div>
          </div>
        `;
      })
      .join("");

    const modeIcons = { rail: "🚆", coach: "🚌", sea: "⛴" };

    const galleryHtml = (route.gallery || [])
      .map((key) => {
        const photo = TRIP_DATA.photos && TRIP_DATA.photos[key];
        if (!photo) return "";
        return `
          <figure class="gallery-card" data-photo-key="${key}" tabindex="0" role="button" aria-label="Enlarge ${photo.title}">
            <img class="gallery-thumb" src="${photo.src}" alt="${photo.title}" loading="lazy" />
            <figcaption class="gallery-meta">
              <strong>${photo.title}</strong>
              <p>${photo.caption}</p>
            </figcaption>
          </figure>
        `;
      })
      .join("");

    const stretchOptionsHtml = (route.legs || [])
      .map((leg, idx) => {
        const photoKeys = leg.extraPhotos && leg.extraPhotos.length ? leg.extraPhotos : leg.photo ? [leg.photo] : [];
        const photosHtml = photoKeys
          .map((pk) => {
            const p = TRIP_DATA.photos && TRIP_DATA.photos[pk];
            if (!p) return "";
            return `
              <div class="stretch-mini-photo" data-photo-key="${pk}" tabindex="0" role="button" aria-label="Enlarge ${p.title}">
                <img src="${p.src}" alt="${p.title}" loading="lazy" />
                <span>${p.title}</span>
              </div>
            `;
          })
          .join("");

        const choicesHtml = (leg.choices || [])
          .map(
            (ch) => `
              <div class="choice-box${ch.isPrimary ? " is-primary" : ""}">
                <div class="choice-badge-row">
                  <span class="choice-badge">${ch.badge}</span>
                  <span class="choice-price">${ch.priceNote}</span>
                </div>
                <strong class="choice-title">${ch.title}</strong>
                <span class="choice-duration">${ch.duration}</span>
                <p class="choice-detail">${ch.detail}</p>
                <a class="choice-book-link" href="${ch.url}" target="_blank" rel="noopener noreferrer">Check Fares / Book &nearr;</a>
              </div>
            `
          )
          .join("");

        return `
          <div class="stretch-option-card" style="--route-color:${route.color};--route-soft:${route.colorSoft};">
            <div class="stretch-option-head">
              <div>
                <span class="stretch-step-pill">${modeIcons[leg.mode] || "•"} Stretch ${idx + 1} of ${route.legs.length} • ${leg.modeLabel}</span>
                <h5 class="stretch-option-title">${leg.from} &rarr; ${leg.to}</h5>
              </div>
              <span class="arrival-pill arrival-on-time">Typical Time: ${leg.duration}</span>
            </div>
            ${photosHtml ? `<div class="stretch-photo-strip">${photosHtml}</div>` : ""}
            <div class="choice-grid">${choicesHtml}</div>
          </div>
        `;
      })
      .join("");

    contentEl.innerHTML = `
      <div class="itinerary-banner">
        <div>
          <span class="route-tag" style="color:${route.color}">Option ${route.number} • ${route.badge}</span>
          <h3>${route.name}</h3>
          <p style="font-size:0.9rem;color:#334155;margin-top:0.3rem;">${route.summary}</p>
          ${route.dec22Status ? `<div class="status-strip status-${route.dec22Status.level}" style="margin-top:0.65rem;"><strong>${route.dec22Status.badge}:</strong> ${route.dec22Status.note}</div>` : ""}
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.65rem;align-content:center;">
          <div class="pc-box" style="background:#fff;">
            <span style="font-size:0.74rem;color:#64748b;display:block;">Depart Warsaw</span>
            <strong style="font-size:1.02rem;">${depStr} (${route.departureTimeLabel})</strong>
            <span style="font-size:0.75rem;color:#475569;display:block;">${route.departureStation}</span>
          </div>
          <div class="pc-box" style="background:#fff;">
            <span style="font-size:0.74rem;color:#64748b;display:block;">Arrive Hitchin</span>
            <strong style="font-size:1.02rem;">${arrivalStr} (${route.arrivalTimeLabel})</strong>
            <span style="font-size:0.75rem;color:#475569;display:block;">${route.arrivalStation}</span>
          </div>
          <div class="pc-box" style="background:#fff;">
            <span style="font-size:0.74rem;color:#64748b;display:block;">Estimated Total</span>
            <strong style="font-size:1.15rem;">${formatMoney(costs.total)}</strong>
            <span style="font-size:0.75rem;color:#475569;display:block;">${formatMoney(costs.perPerson)} / person</span>
          </div>
          <div class="pc-box" style="background:#fff;">
            <span style="font-size:0.74rem;color:#64748b;display:block;">Sea Crossing &amp; Border</span>
            <strong style="font-size:0.84rem;">${route.ferryOperator}</strong>
          </div>
        </div>
      </div>

      ${
        galleryHtml
          ? `<div class="itinerary-gallery-wrap" style="--route-color:${route.color}">
              <div class="subsection-head">
                <h4>Visual Preview: Scenic Places, Ferry Deck &amp; Onboard Seating</h4>
                <span>Click any photo to enlarge (local Wikimedia Commons photos)</span>
              </div>
              <div class="itinerary-gallery">${galleryHtml}</div>
            </div>`
          : ""
      }

      ${
        stretchOptionsHtml
          ? `<div class="stretch-options-section">
              <div class="subsection-head">
                <h4>Clear-Cut Travel Choices for Each Stretch of Option ${route.number}</h4>
                <span>Compare the included plan option against upgrades, budget swaps &amp; storm backups</span>
              </div>
              ${stretchOptionsHtml}
            </div>`
          : ""
      }

      <div class="pros-cons-grid">
        <div class="pc-box pc-pros">
          <h4>Why Pick Option ${route.number}</h4>
          <ul>${route.pros.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>
        <div class="pc-box pc-cons">
          <h4>Trade-offs to Watch</h4>
          <ul>${route.cons.map((c) => `<li>${c}</li>`).join("")}</ul>
        </div>
      </div>

      ${
        route.bookingLinks && route.bookingLinks.length
          ? `<div class="booking-links-panel" style="--route-color:${route.color}">
              <h4>Official Ticket Booking Links for Option ${route.number}</h4>
              <div class="booking-links-grid">
                ${route.bookingLinks
                  .map(
                    (b) => `
                  <a class="booking-card-link" href="${b.url}" target="_blank" rel="noopener noreferrer">
                    <strong>${b.label} &nearr;</strong>
                    <span>${b.note}</span>
                  </a>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      <div class="subsection-head" style="margin-top:0.25rem;">
        <h4>Day-by-Day Schedule &amp; Timestamps</h4>
        <span>Accounts for CET &rarr; GMT (-1h) crossing into the UK</span>
      </div>
      <div class="days-timeline">${daysHtml}</div>
    `;

    contentEl.querySelectorAll("[data-photo-key]").forEach((el) => {
      const open = () => openPhotoLightbox(el.dataset.photoKey);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openPhotoLightbox(photoKey) {
    const photo = TRIP_DATA.photos && TRIP_DATA.photos[photoKey];
    const modal = document.getElementById("photoLightbox");
    if (!photo || !modal) return;
    document.getElementById("lightboxImg").src = photo.src;
    document.getElementById("lightboxImg").alt = photo.title;
    document.getElementById("lightboxTitle").textContent = photo.title;
    document.getElementById("lightboxDesc").textContent = photo.caption;
    document.getElementById("lightboxCredit").textContent = `Photo source: ${photo.credit}`;
    modal.hidden = false;
  }

  function closePhotoLightbox() {
    const modal = document.getElementById("photoLightbox");
    if (modal) modal.hidden = true;
  }

  function bindLightbox() {
    const modal = document.getElementById("photoLightbox");
    const closeBtn = document.getElementById("lightboxCloseBtn");
    if (!modal || !closeBtn) return;
    closeBtn.addEventListener("click", closePhotoLightbox);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closePhotoLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closePhotoLightbox();
    });
  }

  function renderComparisonTable() {
    const tbody = document.getElementById("comparisonBody");
    tbody.innerHTML = "";

    getSortedRoutes(TRIP_DATA.routes).forEach((route) => {
      const costs = computeRouteCosts(route);
      const arrStatus = getArrivalStatus(route);
      const depStr = addDaysIso(state.departureDate, 0);
      const arrStr = addDaysIso(state.departureDate, route.arrivalDayOffset);

      const tr = document.createElement("tr");
      if (state.selectedRouteId === route.id) {
        tr.className = "selected-row";
      }

      tr.innerHTML = `
        <td>
          <div class="table-route-title">
            <span class="swatch" style="background:${route.color}"></span>
            <span>Opt ${route.number}: ${route.name}</span>
          </div>
          <div style="font-size:0.76rem;color:#64748b;margin-top:2px;">${route.badge}</div>
        </td>
        <td><strong>${depStr} · ${route.departureTimeLabel}</strong><br/><span style="color:#64748b;font-size:0.78rem;">${route.departureStation}</span></td>
        <td><strong>${route.modesSummary}</strong><br/><span style="color:#64748b;font-size:0.78rem;">${route.transfersSummary}</span></td>
        <td><strong>${route.daysCount}D / ${route.nightsCount}N</strong><br/><span style="color:#475569;">${route.overnightSummary}</span></td>
        <td>${route.transitHours.toFixed(1)}h rail/bus<br/><span style="color:#64748b;">${route.ferryHours.toFixed(1)}h ferry/border</span></td>
        <td>${route.ferryOperator}</td>
        <td><strong style="font-size:0.98rem;">${formatMoney(costs.total)}</strong><br/><span style="font-size:0.74rem;color:#64748b;">Range ${formatMoney(route.costRange[0])}–${formatMoney(route.costRange[1])}</span></td>
        <td><strong>${formatMoney(costs.perPerson)}</strong></td>
        <td>
          <strong>${route.arrivalStation}</strong><br/>
          <span class="arrival-pill ${arrStatus.cssClass}" style="display:inline-block;margin-top:4px;">
            ${arrStr} ${route.arrivalTimeLabel} ${arrStatus.suffix}
          </span>
        </td>
        <td>
          <div class="rating-row"><span>Scenic</span><span class="rating-dots">${ratingDots(route.ratings.scenic)}</span></div>
          <div class="rating-row"><span>Comfort</span><span class="rating-dots">${ratingDots(route.ratings.comfort)}</span></div>
          <div class="rating-row"><span>Budget</span><span class="rating-dots">${ratingDots(route.ratings.budget)}</span></div>
        </td>
      `;

      tr.addEventListener("click", () => selectRoute(route.id));
      tbody.appendChild(tr);
    });
  }

  function loadChecklistState() {
    try {
      return JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveChecklistState(mapObj) {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(mapObj));
    } catch {
      // ignore storage quota errors
    }
  }

  function renderChecklist() {
    const container = document.getElementById("checklistContainer");
    const saved = loadChecklistState();
    container.innerHTML = "";

    TRIP_DATA.checklistItems.forEach((item) => {
      const checked = Boolean(saved[item.id]);
      const label = document.createElement("label");
      label.className = `check-card${item.urgent ? " urgent" : ""}${checked ? " checked" : ""}`;

      label.innerHTML = `
        <input type="checkbox" ${checked ? "checked" : ""} />
        <div>
          <span class="check-tag">${item.tag}</span>
          <span class="check-title">${item.title}</span>
          <p class="check-detail">${item.detail}</p>
        </div>
      `;

      const checkbox = label.querySelector("input");
      checkbox.addEventListener("change", () => {
        const next = loadChecklistState();
        next[item.id] = checkbox.checked;
        saveChecklistState(next);
        renderChecklist();
      });

      container.appendChild(label);
    });

    const total = TRIP_DATA.checklistItems.length;
    const doneCount = TRIP_DATA.checklistItems.filter((i) => Boolean(saved[i.id])).length;
    document.getElementById("checklistProgressText").textContent = `${doneCount} / ${total} completed`;
    document.getElementById("checklistProgressFill").style.width = `${Math.round((doneCount / total) * 100)}%`;
  }

  function refreshAllCalculations() {
    updateHeroKpis();
    renderRouteCards();
    renderCharts();
    renderItinerary();
    renderComparisonTable();
    if (state.selectedRouteId) {
      const activeRoute = TRIP_DATA.routes.find((r) => r.id === state.selectedRouteId);
      if (activeRoute) {
        renderStretchHighlights(activeRoute, state.selectedLegIdx, activeStretchPopup ? activeStretchPopup.getLatLng() : null);
      }
    }
  }

  function bindControls() {
    document.querySelectorAll("#currencyToggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#currencyToggle button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.currency = btn.dataset.currency;
        refreshAllCalculations();
      });
    });

    const tierSelect = document.getElementById("bookingTierSelect");
    tierSelect.addEventListener("change", () => {
      state.bookingTier = tierSelect.value;
      refreshAllCalculations();
    });

    document.querySelectorAll("#travelersToggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#travelersToggle button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.travelers = Number(btn.dataset.travelers);
        refreshAllCalculations();
      });
    });

    document.querySelectorAll("#departureToggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#departureToggle button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.departureDate = btn.dataset.dep;
        refreshAllCalculations();
      });
    });

    document.getElementById("compareAllBtn").addEventListener("click", () => {
      state.activeFilter = "all";
      document.querySelectorAll("#routeFilterPills button").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === "all");
      });
      selectRoute(null);
    });

    document.getElementById("recenterMapBtn").addEventListener("click", () => {
      state.selectedRouteId = null;
      state.selectedLegIdx = null;
      updateMapStyles();
      renderStretchHighlights(null, null, null);
      renderRouteCards();
      renderComparisonTable();
    });

    document.querySelectorAll("#routeFilterPills button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#routeFilterPills button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeFilter = btn.dataset.filter;
        const visible = getFilteredRoutes();
        if (state.selectedRouteId && !visible.some((r) => r.id === state.selectedRouteId)) {
          state.selectedRouteId = null;
          state.selectedLegIdx = null;
          renderStretchHighlights(null, null, null);
        }
        if (visible.length && !visible.some((r) => r.id === state.itineraryRouteId)) {
          state.itineraryRouteId = visible[0].id;
        }
        updateMapStyles();
        renderRouteCards();
        renderItinerary();
        renderComparisonTable();
      });
    });

    const sortSelect = document.getElementById("sortRoutesSelect");
    sortSelect.addEventListener("change", () => {
      state.sortBy = sortSelect.value;
      renderRouteCards();
      renderCharts();
      renderComparisonTable();
    });

    document.getElementById("resetControlsBtn").addEventListener("click", () => {
      state.currency = "EUR";
      state.bookingTier = "lastMinute";
      state.travelers = 1;
      state.departureDate = "2026-12-22";
      state.activeFilter = "all";
      state.sortBy = "default";
      state.selectedRouteId = null;
      state.selectedLegIdx = null;
      state.itineraryRouteId = TRIP_DATA.routes[0].id;

      document.querySelectorAll("#currencyToggle button").forEach((b) => b.classList.toggle("active", b.dataset.currency === "EUR"));
      document.querySelectorAll("#travelersToggle button").forEach((b) => b.classList.toggle("active", b.dataset.travelers === "1"));
      document.querySelectorAll("#departureToggle button").forEach((b) => b.classList.toggle("active", b.dataset.dep === "2026-12-22"));
      document.querySelectorAll("#routeFilterPills button").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      tierSelect.value = "lastMinute";
      sortSelect.value = "default";

      updateMapStyles();
      renderStretchHighlights(null, null, null);
      refreshAllCalculations();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindControls();
    bindLightbox();
    initMap();
    refreshAllCalculations();
    renderChecklist();
  });
})();
