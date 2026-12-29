/* 2-Day Ireland, Northern Ireland & Edinburgh Itineraries Interactive App */
(() => {
  const state = {
    currency: "GBP",
    filter: "all",
    sortBy: "default",
    selectedId: null,
    detailId: IS_DATA.itineraries[0].id
  };

  let map = null;
  let routesLayerGroup = null;
  let midpointLayerGroup = null;
  let activeWidgetPopup = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMoney(gbp) {
    const fx = IS_DATA.exchangeRates[state.currency] || IS_DATA.exchangeRates.GBP;
    const converted = Math.round(gbp * fx.rate);
    return state.currency === "PLN" ? `${converted} ${fx.symbol}` : `${fx.symbol}${converted}`;
  }

  function getItemById(id) {
    return IS_DATA.itineraries.find((i) => i.id === id) || null;
  }

  function getVisibleItems() {
    let list = IS_DATA.itineraries.filter((item) => {
      if (state.filter === "ireland") {
        return item.id === "ni-then-roi" || item.id === "roi-then-ni" || item.id === "ni-cliffs-of-moher";
      }
      if (state.filter === "uk-only") {
        return item.ukOnly;
      }
      if (state.filter === "best-weather") {
        return item.bestWeather;
      }
      return true;
    });

    if (state.sortBy === "cost-asc") {
      list = [...list].sort((a, b) => a.totalGbp - b.totalGbp);
    } else if (state.sortBy === "transit-asc") {
      list = [...list].sort((a, b) => a.transitHours - b.transitHours);
    }
    return list;
  }

  function getRouteMidpoint(coords) {
    if (!coords || coords.length === 0) return IS_DATA.hubs.hitchin.coords;
    return coords[Math.min(2, coords.length - 1)];
  }

  /* 1. Regional Weather Strip */
  function renderWeatherStrip() {
    const container = document.getElementById("isWeatherStrip");
    if (!container) return;

    container.innerHTML = IS_DATA.weatherStrip
      .map(
        (w) => `
          <div class="cal-card cal-${w.level}" style="cursor:default;">
            <div class="cal-card-top">
              <strong>${escapeHtml(w.label)}</strong>
              <span class="cal-pill cal-pill-${w.level}">${escapeHtml(w.tag)}</span>
            </div>
            <p class="cal-rail">${escapeHtml(w.summary)}</p>
            <p class="cal-advice">${escapeHtml(w.advice)}</p>
          </div>
        `
      )
      .join("");
  }

  /* 2. Interactive Leaflet Map (Esri / OSM / Topo — Zero CARTO / Zero API Key) */
  function initMap() {
    const mapEl = document.getElementById("isMap");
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

    map = L.map("isMap", {
      center: [54.3, -4.2],
      zoom: 6,
      minZoom: 5,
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

    // Hitchin / Luton / Stevenage Hub Marker
    const hitchinIcon = L.divIcon({
      className: "",
      html: `<div class="hub-pin-wrap"><span class="hub-pin-dot">H</span><span class="hub-pin-label">Hitchin / Luton / SVG</span></div>`,
      iconSize: [165, 30],
      iconAnchor: [14, 15]
    });
    L.marker(IS_DATA.hubs.hitchin.coords, { icon: hitchinIcon, zIndexOffset: 1000 })
      .addTo(map)
      .bindPopup(
        `<div class="stretch-widget">
          <div class="stretch-widget-head" style="color:#0f766e;">Your Departure Hub</div>
          <div class="stretch-widget-title">${escapeHtml(IS_DATA.hubs.hitchin.name)}</div>
          <p style="font-size:12px;color:#334155;margin:0;">${escapeHtml(IS_DATA.hubs.hitchin.note)}</p>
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

  function openItemWidget(item, latlng) {
    if (!map) return;
    const anchor = latlng || item.coords;
    const html = `
      <div class="stretch-widget" style="--route-color:${item.color}; --route-soft:${item.colorSoft};">
        <div class="stretch-widget-head" style="color:${item.color};">Option ${item.number} • ${escapeHtml(item.badge)}</div>
        <div class="stretch-widget-title">${escapeHtml(item.shortName)}</div>
        <div class="stretch-widget-totals">
          <div>
            <strong>~${escapeHtml(formatMoney(item.totalGbp))}</strong>
            <span class="stretch-widget-sub">Est. 2-day total (hostel)</span>
          </div>
          <div style="text-align:right;">
            <strong>Weather ${escapeHtml(item.weatherScore)}</strong>
            <span class="stretch-widget-sub">${escapeHtml(item.nightsLabel)}</span>
          </div>
        </div>
        <div class="p2-widget-meta">
          <div><strong>Route:</strong> ${escapeHtml(item.regionTag)}</div>
          <div><strong>Return:</strong> ${escapeHtml(item.returnDateLabel)}</div>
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

    const visible = getVisibleItems();
    const boundsCoords = [IS_DATA.hubs.hitchin.coords];

    visible.forEach((item) => {
      const isSelected = state.selectedId === item.id;
      const hasSelection = Boolean(state.selectedId);
      const opacity = hasSelection ? (isSelected ? 0.96 : 0.22) : 0.84;
      const weight = isSelected ? 5.8 : 3.6;
      const dashArray = !item.bestWeather ? "8, 7" : null;

      item.routeCoords.forEach((c) => boundsCoords.push(c));

      const visibleLine = L.polyline(item.routeCoords, {
        color: item.color,
        weight,
        opacity,
        dashArray,
        lineCap: "round",
        lineJoin: "round",
        interactive: false
      }).addTo(routesLayerGroup);

      const hitLine = L.polyline(item.routeCoords, {
        color: item.color,
        weight: 18,
        opacity: 0.001,
        interactive: true
      }).addTo(routesLayerGroup);

      hitLine.on("mouseover", () => {
        if (state.selectedId !== item.id) visibleLine.setStyle({ weight: 5.5, opacity: 0.98 });
      });

      hitLine.on("mouseout", () => {
        if (state.selectedId !== item.id) {
          visibleLine.setStyle({ weight: 3.6, opacity: state.selectedId ? 0.22 : 0.84 });
        }
      });

      hitLine.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectItem(item.id, { scrollCard: true, popupLatLng: e.latlng, zoomTo: false });
      });

      const pinIcon = L.divIcon({
        className: "",
        html: `<div class="custom-pin ${isSelected ? "pin-selected" : ""}" style="background:${item.color};${isSelected ? "transform:scale(1.18);box-shadow:0 0 0 4px rgba(15,23,42,0.22);" : ""}">${item.number}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const marker = L.marker(item.coords, {
        icon: pinIcon,
        zIndexOffset: isSelected ? 800 : 400
      }).addTo(routesLayerGroup);

      marker.bindTooltip(`${item.number}. ${item.shortName} (~${formatMoney(item.totalGbp)})`, {
        direction: "top",
        offset: [0, -14]
      });

      marker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        selectItem(item.id, { scrollCard: true, popupLatLng: item.coords, zoomTo: false });
      });

      if (isSelected) {
        const mid = getRouteMidpoint(item.routeCoords);
        const badgeIcon = L.divIcon({
          className: "",
          html: `<div class="stretch-time-badge stretch-active" style="--route-color:${item.color}; --route-soft:${item.colorSoft};">~${escapeHtml(formatMoney(item.totalGbp))} • Weather ${escapeHtml(item.weatherScore)}</div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0]
        });
        L.marker(mid, { icon: badgeIcon, interactive: false, zIndexOffset: 900 }).addTo(midpointLayerGroup);
      }
    });

    if (fitBounds && boundsCoords.length >= 2) {
      map.fitBounds(L.latLngBounds(boundsCoords), { padding: [36, 36], maxZoom: 7 });
    }
  }

  /* 3. Left-Side Itinerary Cards */
  function renderCards() {
    const container = document.getElementById("isCardsContainer");
    if (!container) return;

    const visible = getVisibleItems();
    if (visible.length === 0) {
      container.innerHTML = `<div class="card" style="padding:1.25rem;">No itineraries match this filter. Click "Show All 5 Loops" to reset.</div>`;
      return;
    }

    container.innerHTML = visible
      .map((item) => {
        const isSelected = state.selectedId === item.id;

        const expandedHtml = isSelected
          ? `
            <div class="route-card-expanded">
              <p class="p2-card-summary">${escapeHtml(item.summary)}</p>
              <div class="p2-card-holiday-mini"><strong>Visa &amp; Border Note:</strong> ${escapeHtml(item.visaNote)}</div>
              <div class="card-booking-links">
                <span class="card-booking-title">Quick Pre-Filled Booking Links</span>
                <div class="booking-pill-row">
                  ${item.bookingLinks
                    .map(
                      (lnk) =>
                        `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="booking-link-pill" onclick="event.stopPropagation()">${escapeHtml(lnk.label)} &nearr;</a>`
                    )
                    .join("")}
                </div>
              </div>
              <button type="button" class="jump-itinerary-btn" data-jump-id="${item.id}">
                Open Full Day-by-Day Schedule &amp; Photos &darr;
              </button>
            </div>
          `
          : "";

        const cardThumbsHtml = (item.photos || [])
          .slice(0, 2)
          .map((key) => {
            const p = IS_DATA.photos[key];
            if (!p) return "";
            return `<img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.title)}" class="is-card-thumb" loading="lazy" />`;
          })
          .join("");

        return `
          <article
            class="route-card ${isSelected ? "selected" : ""}"
            data-item-id="${item.id}"
            style="--route-color:${item.color}; --route-soft:${item.colorSoft};"
            tabindex="0"
            role="button"
            aria-pressed="${isSelected ? "true" : "false"}"
          >
            <div class="route-card-top">
              <span class="route-tag">Option ${item.number} • ${item.ukOnly ? "100% UK Domestic" : "UK + Ireland SSVWP"}</span>
              <span class="route-badge">${escapeHtml(item.badge)}</span>
            </div>
            <h3>${escapeHtml(item.name)}</h3>
            <div class="mode-pill">${escapeHtml(item.regionTag)}</div>
            ${cardThumbsHtml ? `<div class="is-card-thumbs">${cardThumbsHtml}</div>` : ""}

            <div class="route-metrics">
              <div class="metric-item">
                <span>Est. Total</span>
                <strong>~${escapeHtml(formatMoney(item.totalGbp))}</strong>
              </div>
              <div class="metric-item">
                <span>Weather</span>
                <strong>${escapeHtml(item.weatherScore)}</strong>
              </div>
              <div class="metric-item">
                <span>Return</span>
                <strong>${escapeHtml(item.returnDateLabel.includes("Jan 1") && !item.returnDateLabel.includes("Dec 31") ? "Fri Jan 1" : "Thu Dec 31 ✓")}</strong>
              </div>
            </div>

            <div class="status-strip status-${item.statusLevel}">
              <strong>${escapeHtml(item.nightsLabel)}</strong><br />
              ${escapeHtml(item.statusText)}
            </div>

            ${expandedHtml}
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".route-card").forEach((card) => {
      const id = card.dataset.itemId;
      card.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest(".jump-itinerary-btn")) return;
        if (state.selectedId === id) {
          state.selectedId = null;
          closeWidgetPopup();
          renderCards();
          renderMapRoutes(false);
        } else {
          selectItem(id, { scrollCard: false, zoomTo: true });
        }
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectItem(id, { scrollCard: false, zoomTo: true });
        }
      });
    });

    container.querySelectorAll(".jump-itinerary-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.detailId = btn.dataset.jumpId;
        renderDetailSection();
        const target = document.getElementById("isDetailSection");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function selectItem(id, opts = {}) {
    const item = getItemById(id);
    if (!item) return;

    state.selectedId = id;
    state.detailId = id;

    renderCards();
    renderMapRoutes(false);
    renderDetailSection();

    if (opts.zoomTo && map) {
      map.fitBounds(L.latLngBounds(item.routeCoords), { padding: [45, 45], maxZoom: 7 });
    }

    openItemWidget(item, opts.popupLatLng || item.coords);

    if (opts.scrollCard) {
      const cardEl = document.querySelector(`.route-card[data-item-id="${id}"]`);
      if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /* 4. Detailed Day-by-Day Explorer */
  function renderDetailSection() {
    const tabsEl = document.getElementById("isDetailTabs");
    const contentEl = document.getElementById("isDetailContent");
    if (!tabsEl || !contentEl) return;

    tabsEl.innerHTML = IS_DATA.itineraries
      .map(
        (item) => `
          <button
            type="button"
            class="itinerary-tab ${item.id === state.detailId ? "active" : ""}"
            data-detail-id="${item.id}"
            style="--tab-color:${item.color};"
          >
            ${item.number}. ${escapeHtml(item.shortName)}
          </button>
        `
      )
      .join("");

    tabsEl.querySelectorAll(".itinerary-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.detailId = btn.dataset.detailId;
        renderDetailSection();
      });
    });

    const item = getItemById(state.detailId) || IS_DATA.itineraries[0];
    const photosHtml = (item.photos || [])
      .map((key) => {
        const p = IS_DATA.photos[key];
        if (!p) return "";
        return `
          <div class="gallery-card" data-photo-key="${escapeHtml(key)}" style="--route-color:${item.color};" tabindex="0" role="button">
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

    contentEl.innerHTML = `
      <div class="itinerary-banner" style="--route-color:${item.color}; --route-soft:${item.colorSoft};">
        <div>
          <span class="route-tag">Option ${item.number} • ${escapeHtml(item.regionTag)}</span>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.summary)}</p>
        </div>
        <div class="p2-banner-stats">
          <div><span>Est. Total</span><strong>${escapeHtml(item.totalRange)}</strong></div>
          <div><span>Weather Fit</span><strong>${escapeHtml(item.weatherScore)}</strong></div>
          <div><span>Transit Load</span><strong>${escapeHtml(item.transitLabel)}</strong></div>
          <div><span>Return</span><strong>${escapeHtml(item.returnDateLabel)}</strong></div>
        </div>
      </div>

      <div class="holiday-alert-box">
        <strong>Visa &amp; Border Rules:</strong> ${escapeHtml(item.visaNote)}<br />
        <strong>Live Status:</strong> ${escapeHtml(item.statusText)}
      </div>

      <div class="vienna-timeline-grid">
        ${item.days
          .map(
            (day) => `
              <div class="stay-option-card" style="border-top:4px solid ${item.color};">
                <div class="route-card-top" style="margin-bottom:0.4rem;">
                  <span class="route-tag" style="color:${item.color};">${escapeHtml(day.label)}</span>
                  <span class="route-badge">${escapeHtml(day.cost)}</span>
                </div>
                <h3>${escapeHtml(day.title)}</h3>
                <ul class="cliff-bullet-list" style="margin-top:0.55rem;">
                  ${day.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
                </ul>
              </div>
            `
          )
          .join("")}
      </div>

      ${photosHtml ? `<h4 style="margin:1.3rem 0 0.65rem;">Destination Highlights (Click Any Photo)</h4><div class="photo-gallery p2-photo-grid">${photosHtml}</div>` : ""}

      <div class="booking-links-panel" style="margin-top:1.25rem;">
        <h4>Verified Live Search &amp; Direct Booking Links</h4>
        <div class="booking-pill-row">
          ${item.bookingLinks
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
    const p = IS_DATA.photos[key];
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
    document.querySelectorAll("#isCurrencyToggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currency = btn.dataset.currency;
        document.querySelectorAll("#isCurrencyToggle button").forEach((b) =>
          b.classList.toggle("active", b.dataset.currency === state.currency)
        );
        renderCards();
        renderDetailSection();
        renderMapRoutes(false);
        if (state.selectedId) {
          const item = getItemById(state.selectedId);
          if (item) openItemWidget(item);
        }
      });
    });

    document.querySelectorAll("#isFilterPills button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        document.querySelectorAll("#isFilterPills button").forEach((b) =>
          b.classList.toggle("active", b.dataset.filter === state.filter)
        );
        if (state.selectedId && !getVisibleItems().some((i) => i.id === state.selectedId)) {
          state.selectedId = null;
          closeWidgetPopup();
        }
        renderCards();
        renderMapRoutes(true);
      });
    });

    const sortSelect = document.getElementById("isSortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sortBy = sortSelect.value;
        renderCards();
      });
    }

    const resetBtn = document.getElementById("isResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.filter = "all";
        state.sortBy = "default";
        state.selectedId = null;
        if (sortSelect) sortSelect.value = "default";
        document.querySelectorAll("#isFilterPills button").forEach((b) =>
          b.classList.toggle("active", b.dataset.filter === "all")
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
    renderWeatherStrip();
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
