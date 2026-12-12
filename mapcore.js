// =====================================================================
//  שכבת המפה המשותפת לאפליקציה (index.html) ולעורך (editor.html)
//  רקע: תצלומי לוויין חינמיים של Esri + הסימונים מ-window.FEATURES
// =====================================================================
window.MapCore = (() => {
  const KINDS = {
    poi: {
      parking:  { icon: "🅿️", label: "חניה" },
      entrance: { icon: "🚪", label: "כניסה" },
      wc:       { icon: "🚻", label: "שירותים" },
      access:   { icon: "♿", label: "נגישות" },
      atm:      { icon: "🏧", label: "כספומט" },
      info:     { icon: "ℹ️", label: "מידע" },
      stage:    { icon: "🎤", label: "במה" },
      bus:      { icon: "🚌", label: "תחנת אוטובוס" },
      other:    { icon: "📌", label: "אחר" },
    },
    line: {
      road: { label: "כביש",             color: "#ffffff", weight: 9, casing: "#a8998a", casingWeight: 13 },
      path: { label: "שביל להולכי רגל", color: "#fff3d6", weight: 5, casing: "#a0643a", casingWeight: 8, dash: "2 9" },
    },
    area: {
      complex:  { label: "גבול המתחם",   color: "#a0643a", fill: "#f0d9bb", fillOpacity: .30, weight: 3, dash: "10 7" },
      parking:  { label: "חניון",        color: "#6f6b66", fill: "#cfcac2", fillOpacity: .65, weight: 2 },
      building: { label: "מבנה / אורווה", color: "#7d6c58", fill: "#fbf8f3", fillOpacity: .85, weight: 2 },
      plaza:    { label: "רחבה / חצר",   color: "#c8a77a", fill: "#ecd7b5", fillOpacity: .65, weight: 2 },
      green:    { label: "גינה / ירוק",  color: "#7f9a5a", fill: "#cddbb0", fillOpacity: .75, weight: 2 },
    },
  };

  // מקורות לוויין חינמיים (Esri). באזור המתחם יש תמונה אמיתית עד זום 18 (מעל זה Esri מחזיר "Map data not yet available"),
  // לכן native = 18 ומשם הגדלה דיגיטלית של אותה תמונה עד זום 22
  const SOURCES = {
    esri:    { label: "לוויין (Esri)",
               url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
               attribution: "Imagery © Esri, Maxar, Earthstar Geographics", native: 18 },
    clarity: { label: "לוויין חד (Esri Clarity)",
               url: "https://clarity.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
               attribution: "Imagery © Esri Clarity", native: 17 },
    street:  { label: "מפת רחובות (Esri)",
               url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
               attribution: "Map © Esri, HERE, Garmin, OpenStreetMap contributors", native: 19 },
  };
  const tiles = key => L.tileLayer(SOURCES[key].url, { maxZoom: 22, maxNativeZoom: SOURCES[key].native, attribution: SOURCES[key].attribution });

  const pinIcon = (txt, cls = "", sz = 28) => L.divIcon({ className: "", iconSize: [sz, sz], iconAnchor: [sz / 2, sz], tooltipAnchor: [0, -sz + 3],
    html: `<div class="mc-pin ${cls}" style="width:${sz}px;height:${sz}px"><span style="font-size:${Math.round(sz * .46)}px">${txt}</span></div>` });
  const poiIcon = txt => L.divIcon({ className: "", iconSize: [24, 24], iconAnchor: [12, 12], tooltipAnchor: [0, -12],
    html: `<div class="mc-poi">${txt}</div>` });

  // מצייר את הסימונים; מחזיר layerGroup. opts.onClick(feature, index) אופציונלי
  function drawFeatures(map, features, opts = {}) {
    const g = L.layerGroup().addTo(map);
    const order = { area: 0, line: 1, poi: 2 };
    features.map((f, i) => [f, i]).sort((a, b) => order[a[0].type] - order[b[0].type]).forEach(([f, i]) => {
      let lyr;
      if (f.type === "area") {
        const k = KINDS.area[f.kind] || KINDS.area.plaza;
        lyr = L.polygon(f.lls, { color: k.color, weight: k.weight, dashArray: k.dash, fillColor: k.fill, fillOpacity: k.fillOpacity });
        if (f.name) lyr.bindTooltip(f.name, { permanent: true, direction: "center", className: "mc-lbl mc-area-lbl mc-perm" });
      } else if (f.type === "line") {
        const k = KINDS.line[f.kind] || KINDS.line.road;
        L.polyline(f.lls, { color: k.casing, weight: k.casingWeight, lineCap: "round", lineJoin: "round", interactive: false }).addTo(g);
        lyr = L.polyline(f.lls, { color: k.color, weight: k.weight, dashArray: k.dash, lineCap: "round", lineJoin: "round" });
        if (f.name) lyr.bindTooltip(f.name, { permanent: true, direction: "center", className: "mc-lbl mc-perm" });
      } else {
        const k = KINDS.poi[f.kind] || KINDS.poi.other;
        lyr = L.marker(f.ll, { icon: poiIcon(k.icon), draggable: !!opts.draggablePoi });
        lyr.bindTooltip(f.name || k.label, { direction: "top", className: "mc-lbl" });
        if (opts.onDragEnd) lyr.on("dragend", () => opts.onDragEnd(f, i, lyr.getLatLng()));
      }
      if (opts.onClick) lyr.on("click", e => { L.DomEvent.stopPropagation(e); opts.onClick(f, i); });
      lyr.addTo(g);
    });
    return g;
  }

  const CSS = `
    .mc-pin{display:grid;place-items:center;width:28px;height:28px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);
      background:#7a3e1d;border:2px solid #fff;box-shadow:0 2px 6px #0006}
    .mc-pin span{transform:rotate(45deg);font-size:13px;line-height:1}
    .mc-pin.hl{background:#c8743a;transform:rotate(-45deg) scale(1.25)}
    .mc-pin.site{background:#6b7a3a}
    .mc-pin.feat{background:#d9a441;border:3px solid #fff7e0;box-shadow:0 0 0 2px #d9a441,0 3px 8px #0007}
    .leaflet-tooltip.mc-featlbl{background:#fff6e0;border-color:#d9a441;color:#6b4708}
    .mc-pin.unsaved{background:#a33a2a}
    .mc-poi{width:24px;height:24px;border-radius:7px;background:#fff;display:grid;place-items:center;font-size:14px;box-shadow:0 1px 5px #0006}
    .leaflet-tooltip.mc-lbl{direction:rtl;font-family:inherit;font-weight:700;font-size:12px;padding:1px 6px;
      background:rgba(255,255,255,.88);border:0;box-shadow:0 1px 3px #0003;color:#2b1d14}
    .leaflet-tooltip.mc-lbl::before{display:none}
    .mc-farlbl .leaflet-tooltip.mc-perm{display:none}
    .mc-nobizlbl .leaflet-tooltip.mc-bizlbl{display:none}
    .leaflet-tooltip.mc-area-lbl{background:transparent;box-shadow:none;color:#5a2a12;text-shadow:0 0 3px #fff,0 0 3px #fff}
    .mc-nosat{background:#efe8dc!important}`;
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  // ספארי במק: צביטה במשטח המגע שולחת gesture events (ולא wheel) – בלי זה הדף כולו מתקרב במקום המפה
  function safariPinch(map){
    const el = map.getContainer(); let z0 = null;
    el.addEventListener("gesturestart", e => { e.preventDefault(); z0 = map.getZoom(); }, {passive:false});
    el.addEventListener("gesturechange", e => { e.preventDefault(); if (z0 === null) return;
      const z = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), Math.round(z0 + Math.log2(e.scale))));
      if (z !== map.getZoom()) map.setZoomAround(map.mouseEventToContainerPoint(e), z, {animate:false}); }, {passive:false});
    el.addEventListener("gestureend", e => { e.preventDefault(); z0 = null; }, {passive:false});
  }
  return { KINDS, SOURCES, tiles, pinIcon, poiIcon, drawFeatures, safariPinch };
})();
