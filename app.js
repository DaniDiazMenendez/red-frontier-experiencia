"use strict";

// Editá este array JSON: las horas anteriores a 06:00 pertenecen al día siguiente.
const EVENTS = [
  {
    "id": "inventario",
    "time": "07:10",
    "node": "station-214",
    "category": "Estación",
    "title": "Diferencia de inventario en tanque",
    "location": "Estación 214",
    "summary": "Una señal operativa se convierte en una revisión trazable.",
    "steps": [
      "Cruza la medición del tanque con las ventas y detecta una brecha.",
      "Distingue una descarga, una merma o un error de lectura.",
      "Propone una revisión y un ajuste sujeto a aprobación.",
      "Genera el aviso y la orden de revisión.",
      "Eleva el caso al responsable de zona si supera el umbral."
    ],
    "evidence": [
      ["MEDICIÓN DEL TANQUE", "VENTAS REGISTRADAS", "Diferencia detectada"],
      ["DESCARGAS Y LECTURAS", "CONTEXTO OPERATIVO", "Posibles causas"],
      ["POSIBLES CAUSAS", "REGLAS DE CONTROL", "Revisión y ajuste propuestos"],
      ["REVISIÓN PROPUESTA", "PERMISOS DEL AGENTE", "Aviso y orden de revisión"],
      ["UMBRAL SUPERADO", "RESPONSABLE DE ZONA", "Decisión sobre el ajuste"]
    ],
    "person": "Responsable de zona",
    "decision": "Aprueba la revisión y decide el ajuste.",
    "impact": "Menos conciliación manual. Más foco en las excepciones.",
    "hse": false
  },
  {
    "id": "aviacion",
    "time": "05:40",
    "node": "aviation",
    "category": "Aviación",
    "title": "Cambio de horario de vuelos",
    "location": "Terminal Aeropuerto Norte",
    "summary": "Antes del amanecer, el plan vuelve a alinearse con la plataforma.",
    "steps": [
      "Detecta la reprogramación de los vuelos.",
      "Evalúa el impacto en los despachos de combustible a aeronaves.",
      "Propone reasignar equipos y operadores.",
      "Actualiza el plan dentro de los permisos definidos.",
      "Solicita la confirmación del supervisor de turno."
    ],
    "evidence": [
      ["HORARIO ORIGINAL", "NUEVO HORARIO", "Reprogramación detectada"],
      ["VUELOS REPROGRAMADOS", "PLAN DE DESPACHOS", "Despachos afectados"],
      ["EQUIPOS DISPONIBLES", "OPERADORES DE TURNO", "Nueva asignación propuesta"],
      ["ASIGNACIÓN PROPUESTA", "PERMISOS DEL AGENTE", "Plan actualizado"],
      ["PLAN ACTUALIZADO", "SUPERVISOR DE TURNO", "Confirmación antes del despacho"]
    ],
    "person": "Supervisor de turno",
    "decision": "Confirma la nueva asignación antes del despacho.",
    "impact": "Un plan coordinado, con la confirmación humana antes de operar.",
    "hse": false
  },
  {
    "id": "lubricantes",
    "time": "11:30",
    "node": "lubricants",
    "category": "Lubricantes",
    "title": "Cliente B2B con caída de compras",
    "location": "Centro de Lubricantes",
    "summary": "Una variación comercial abre una conversación mejor preparada.",
    "steps": [
      "Detecta una baja de compras frente al histórico del cliente.",
      "Analiza precio, competencia y disponibilidad de stock.",
      "Propone una oferta y una visita comercial.",
      "Prepara la propuesta para el ejecutivo de cuenta.",
      "Solicita la aprobación del gerente comercial."
    ],
    "evidence": [
      ["COMPRAS RECIENTES", "HISTÓRICO DEL CLIENTE", "Caída detectada"],
      ["PRECIO Y COMPETENCIA", "DISPONIBILIDAD DE STOCK", "Posibles causas"],
      ["PERFIL DEL CLIENTE", "OPORTUNIDAD COMERCIAL", "Oferta y visita propuestas"],
      ["OFERTA PROPUESTA", "EJECUTIVO DE CUENTA", "Propuesta preparada"],
      ["PROPUESTA PREPARADA", "GERENTE COMERCIAL", "Aprobación de la oferta"]
    ],
    "person": "Gerente comercial",
    "decision": "Aprueba la oferta; el ejecutivo lleva la relación.",
    "impact": "Menos preparación repetitiva. Más tiempo cerca del cliente.",
    "hse": false
  },
  {
    "id": "tienda",
    "time": "15:00",
    "node": "station-218",
    "category": "Tienda",
    "title": "Quiebre de stock en productos top",
    "location": "Tienda · Estación 218",
    "summary": "La demanda de la zona guía la reposición de la tienda.",
    "steps": [
      "Detecta el quiebre de stock en los productos más vendidos.",
      "Relaciona la demanda de la zona con el clima.",
      "Propone una reposición y una promoción.",
      "Genera el pedido dentro de los límites autorizados.",
      "Eleva la excepción si el proveedor no puede cumplir."
    ],
    "evidence": [
      ["EXISTENCIAS EN TIENDA", "PRODUCTOS MÁS VENDIDOS", "Quiebre detectado"],
      ["DEMANDA POR ZONA", "PRONÓSTICO DEL CLIMA", "Contexto de reposición"],
      ["CONTEXTO DE DEMANDA", "PRODUCTOS DISPONIBLES", "Reposición y promoción propuestas"],
      ["REPOSICIÓN PROPUESTA", "LÍMITES AUTORIZADOS", "Pedido generado"],
      ["EXCEPCIÓN DEL PROVEEDOR", "ABASTECIMIENTO", "Decisión sobre la alternativa"]
    ],
    "person": "Responsable de abastecimiento",
    "decision": "Decide la alternativa y aprueba la promoción.",
    "impact": "Reposición con contexto, sin perder el control del abastecimiento.",
    "hse": false
  },
  {
    "id": "seguridad",
    "time": "22:15",
    "node": "station-221",
    "category": "Operaciones · HSE",
    "title": "Incidente de seguridad en una estación",
    "location": "Estación 221 · Centro de Operaciones",
    "summary": "Salud, seguridad y ambiente: la persona interviene de inmediato.",
    "steps": [
      "Detecta el reporte y lo eleva inmediatamente a una persona.",
      "Clasifica la severidad según el protocolo, sin decidir solo.",
      "Presenta las acciones inmediatas previstas en el protocolo.",
      "Notifica al equipo y abre un caso trazable.",
      "Mantiene el caso bajo la decisión del responsable humano."
    ],
    "evidence": [
      ["REPORTE DE ESTACIÓN", "RESPONSABLE HUMANO", "Aviso inmediato"],
      ["REPORTE DEL INCIDENTE", "PROTOCOLO DE SEGURIDAD", "Severidad para revisión humana"],
      ["PROTOCOLO APLICABLE", "RESPONSABLE HUMANO", "Acciones sugeridas"],
      ["CASO REPORTADO", "EQUIPO DE RESPUESTA", "Notificación y caso abierto"],
      ["CASO Y PROTOCOLO", "SUPERVISOR DE SEGURIDAD", "Persona dirige la respuesta"]
    ],
    "person": "Responsable de seguridad y supervisor",
    "decision": "Intervienen desde el primer aviso y dirigen la respuesta.",
    "impact": "La seguridad no se delega: el agente asiste, la persona dirige.",
    "hse": true
  }
];

const NODES = [
  { id: "station-214", x: 178, y: 209, name: "Estación 214", kind: "station" },
  { id: "station-216", x: 356, y: 128, name: "Estación 216", kind: "station" },
  { id: "station-218", x: 555, y: 158, name: "Estación 218", kind: "station" },
  { id: "station-219", x: 259, y: 304, name: "Estación 219", kind: "station" },
  { id: "station-221", x: 728, y: 320, name: "Estación 221", kind: "station" },
  { id: "station-223", x: 312, y: 440, name: "Estación 223", kind: "station" },
  { id: "station-225", x: 510, y: 401, name: "Estación 225", kind: "station" },
  { id: "aviation", x: 701, y: 206, name: "Terminal Aeropuerto Norte", kind: "aviation" },
  { id: "lubricants", x: 655, y: 411, name: "Centro de Lubricantes", kind: "lubricants" },
  { id: "operations", x: 446, y: 292, name: "Centro de Operaciones", kind: "operations" }
];

const START_HOUR = 6;
const DAY_MINUTES = 1440;
const MINUTES_PER_SECOND = 10;
const STEP_SECONDS = 5;
const EVENT_HOLD_SECONDS = 26;
const STEP_NAMES = ["DETECTA", "ENTIENDE", "PROPONE", "ACTÚA", "ESCALA"];
const VIEW_POSITIONS = {
  "station-214": { x: 16, y: 58 },
  "station-216": { x: 16, y: 58 },
  "station-218": { x: 22, y: 57 },
  "station-219": { x: 16, y: 58 },
  "station-221": { x: 17, y: 65 },
  "station-223": { x: 16, y: 58 },
  "station-225": { x: 16, y: 58 },
  "aviation": { x: 80, y: 30 },
  "lubricants": { x: 79, y: 60 },
  "operations": { x: 49, y: 35 }
};
const STEP_ICONS = [
  '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 10h6M10 7v6"/>',
  '<path d="M8 4H5v16h14V4h-3M9 3h6v4H9zM8 11h8M8 15h5"/>',
  '<path d="m12 3 8 6-8 6-8-6zM4 14l8 6 8-6"/>',
  '<path d="M4 12h14M13 6l6 6-6 6M4 5v14"/>',
  '<circle cx="9" cy="7" r="3"/><path d="M3 21v-4a6 6 0 0 1 12 0v4M16 9h5M18 6l3 3-3 3"/>'
];

const $ = (id) => document.getElementById(id);
const svgNS = "http://www.w3.org/2000/svg";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const introMarkup = $("story-content").innerHTML;
let minute = 0;
let playing = false;
let presentation = false;
let activeIndex = -1;
let stepCount = 0;
let selectedStep = 0;
let eventElapsed = 0;
let holdingEvent = false;
let lastFrame = null;
let transportTime = 0;
let metricValue = 0;
let lastClockMinute = -1;
let animationFrame = null;

function elapsedMinutes(time) {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new Error(`Hora de evento inválida: ${time}. Usá HH:MM.`);
  }
  const [hours, minutes] = time.split(":").map(Number);
  return (hours * 60 + minutes - START_HOUR * 60 + DAY_MINUTES) % DAY_MINUTES;
}

const events = EVENTS.map((event) => {
  if (!NODES.some((node) => node.id === event.node) || event.steps.length !== 5 ||
      !Array.isArray(event.evidence) || event.evidence.length !== 5 ||
      event.evidence.some((item) => !Array.isArray(item) || item.length !== 3 || item.some((value) => typeof value !== "string"))) {
    throw new Error(`Evento inválido: ${event.id}. Revisá el nodo, los cinco pasos y sus evidencias.`);
  }
  return { ...event, minute: elapsedMinutes(event.time) };
}).sort((a, b) => a.minute - b.minute);

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function specialBuilding(kind) {
  if (kind === "aviation") {
    return '<path d="m-62 6 56-28 62 25-56 29Z" fill="#D4DADD"/><path d="m-52-12 30-15 29 14-30 15Z" fill="#14213D"/><path d="M-52-12v22l29 14V2Z" fill="#ADB9C3"/><path d="M-23 2 7-13V9l-30 15Z" fill="#DCE2E5"/><path d="M14-17 20-20l10 18 28 4 4 5-29 2-8 20-5 2 2-22-18-6-9 5-4-3 9-10 19 1Z" fill="#FFFFFF" stroke="#536D84" stroke-width="1.5"/><path d="m22-3 4 12" stroke="#14213D" stroke-width="3"/>';
  }
  if (kind === "lubricants") {
    return '<path d="m-62 8 60-27 63 25-61 29Z" fill="#D4DADD"/><path d="m-45-19 44-21 45 20L0 2Z" fill="#14213D"/><path d="M-45-19v29L0 32V2Z" fill="#9AAAB6"/><path d="M0 2 44-20v29L0 32Z" fill="#DCE2E5"/><path d="m8 9 9-4v13l-9 5ZM24 1l10-5v14l-10 5Z" fill="#14213D"/><path d="m-34-7 21 10" stroke="#DCE2E5" stroke-width="3"/><use href="#truck" x="13" y="20" width="34" height="20"/><use href="#truck" x="-42" y="14" width="30" height="18"/>';
  }
  return '<path d="m-67 8 61-29 67 30L0 39Z" fill="#D4DADD"/><path d="m-43-36 39-18 43 20L0-16Z" fill="#14213D"/><path d="M-43-36V9L0 30v-46Z" fill="#A8B7C2"/><path d="M0-16 39-34V9L0 30Z" fill="#E0E6E9"/><path d="m-34-22 24 12m-24 1 24 12M9-8l22-10M9 4l22-10" stroke="#FFFFFF" stroke-width="4"/><use href="#person" x="-14" y="-52" width="12" height="16" style="color:#FFFFFF"/><use href="#person" x="2" y="-47" width="12" height="16" style="color:#FFFFFF"/><use href="#person" x="43" y="13" width="11" height="15" style="color:#14213D"/><use href="#person" x="56" y="20" width="11" height="15" style="color:#14213D"/>';
}

function renderMap() {
  $("map-nodes").innerHTML = NODES.map((node) => {
    const eventIndex = events.findIndex((event) => event.node === node.id);
    const interactive = eventIndex >= 0;
    const width = node.kind === "station" ? 114 : node.kind === "aviation" ? 178 : 158;
    const labelY = node.kind === "operations" ? 46 : 43;
    return `<g id="node-${node.id}" class="map-node${interactive ? " interactive" : ""}" transform="translate(${node.x} ${node.y})"${interactive ? ` role="button" tabindex="0" aria-label="${escapeHTML(node.name)}: ${escapeHTML(events[eventIndex].title)}, ${events[eventIndex].time}" data-event="${eventIndex}"` : ""}>
      <ellipse class="node-ring" cx="0" cy="8" rx="61" ry="31"/>
      <ellipse class="node-ring outer" cx="0" cy="8" rx="66" ry="35" opacity="0"/>
      <g filter="url(#building-shadow)">${node.kind === "station" ? '<use href="#station-building" x="-55" y="-58" width="110" height="100"/>' : specialBuilding(node.kind)}</g>
      <rect class="node-label-bg" x="${-width / 2}" y="${labelY - 7}" width="${width}" height="31" rx="4"/>
      <text class="node-label" y="${labelY + 5}">${escapeHTML(node.name)}</text>
      <text class="node-subtitle" y="${labelY + 17}">${node.kind === "station" ? "Combustible + tienda" : node.kind === "operations" ? "Personas y decisiones" : node.kind === "aviation" ? "Combustible a aeronaves" : "Distribución B2B"}</text>
    </g>`;
  }).join("");
  document.querySelectorAll(".map-node.interactive").forEach((node) => {
    node.addEventListener("click", () => seekEvent(Number(node.dataset.event)));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        seekEvent(Number(node.dataset.event));
      }
    });
  });
  $("event-markers").innerHTML = events.map((event, index) => `<button class="event-marker${event.hse ? " alert" : ""}" style="left:${event.minute / DAY_MINUTES * 100}%" type="button" aria-label="${event.time}: ${escapeHTML(event.title)}" data-event="${index}"><span>${event.time} · ${escapeHTML(event.category)}</span></button>`).join("");
  document.querySelectorAll(".event-marker").forEach((marker) => {
    marker.addEventListener("click", () => seekEvent(Number(marker.dataset.event)));
  });
  $("data-pulses").innerHTML = Array.from(document.querySelectorAll(".data-routes path")).map((route, index) => `<circle r="3" data-route="${route.id}" data-offset="${index / 6}"/>`).join("");
  $("panorama-points").innerHTML = events.map((event, index) => {
    const position = VIEW_POSITIONS[event.node];
    return `<button type="button" class="panorama-point${event.hse ? " is-alert" : ""}" data-event="${index}" style="left:${position.x}%;top:${position.y}%" aria-label="${event.time}: ${escapeHTML(event.title)}"><span class="point-pulse"></span><span class="point-label">${escapeHTML(event.category)}</span></button>`;
  }).join("");
  $("scene-navigation").innerHTML = events.map((event, index) => `<button type="button" class="scene-choice" data-event="${index}"><span>${event.time}</span><strong>${escapeHTML(event.category)}</strong></button>`).join("");
  document.querySelectorAll(".panorama-point, .scene-choice").forEach((button) => {
    button.addEventListener("click", () => seekEvent(Number(button.dataset.event)));
  });
}

function showPanorama(index, zoom = index >= 0) {
  const world = $("panorama-world");
  const event = events[index];
  document.querySelectorAll(".panorama-point, .scene-choice").forEach((button) => {
    const active = Number(button.dataset.event) === index;
    button.classList.toggle("current", active);
    if (active) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  if (!event) {
    world.style.transform = "";
    $("overview").hidden = true;
    $("panorama-location").textContent = "Una red, muchas decisiones";
    $("scene-caption").innerHTML = '<span>UNA JORNADA EN LA RED</span><strong>Donde pasa el trabajo,<br>empieza la inteligencia.</strong><p>Elegí un momento o iniciá el recorrido para ver qué hace el agente y qué decide una persona.</p>';
    return;
  }
  const position = VIEW_POSITIONS[event.node];
  world.style.transformOrigin = `${position.x}% ${position.y}%`;
  world.style.transform = zoom ? "scale(1.65)" : "";
  $("overview").hidden = !zoom;
  $("panorama-location").textContent = `${event.time} · ${event.location}`;
  $("scene-caption").innerHTML = `<span>QUÉ ESTÁ PASANDO</span><strong>${escapeHTML(event.title)}</strong><p>${escapeHTML(event.summary)}</p><div id="phase-display" class="phase-display"></div>${event.hse ? '<div class="hse-notice">Seguridad: una persona interviene desde el primer aviso.</div>' : ""}`;
  renderPhase();
}

function renderPhase() {
  const event = events[activeIndex];
  if (!event || !$("phase-display")) return;
  const [first, second, result] = event.evidence[selectedStep];
  const actor = selectedStep === 4 ? event.person : "Agente de IA";
  $("phase-display").innerHTML = `<div class="phase-heading"><span>FASE ${selectedStep + 1} DE 5</span><strong>${STEP_NAMES[selectedStep]}</strong><span>${escapeHTML(actor)}</span></div>
    <p class="phase-description">${escapeHTML(event.steps[selectedStep])}</p>
    <div class="phase-flow" aria-label="Información y resultado de la fase"><span>${escapeHTML(first)}</span><i aria-hidden="true">+</i><span>${escapeHTML(second)}</span><i aria-hidden="true">→</i><strong>${escapeHTML(result)}</strong></div>
    ${selectedStep === 4 ? `<p class="phase-decision"><strong>Decisión humana:</strong> ${escapeHTML(event.decision)}</p>` : ""}`;
  document.querySelectorAll(".step-select").forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === selectedStep));
    button.closest(".step-card").classList.toggle("current", index === selectedStep);
  });
}

function choosePhase(index) {
  if (playing) setPlaying(false);
  selectedStep = index;
  stepCount = Math.max(stepCount, index + 1);
  eventElapsed = index * STEP_SECONDS;
  holdingEvent = true;
  renderPhase();
  renderMetrics(0);
}

const movers = [];
function prepareMovers() {
  document.querySelectorAll("#vehicles use, #data-pulses circle").forEach((element) => {
    const route = $(element.dataset.route);
    movers.push({ element, route, length: route.getTotalLength(), offset: Number(element.dataset.offset), truck: element.tagName === "use" });
  });
}

function moveTransport() {
  movers.forEach(({ element, route, length, offset, truck }) => {
    const fraction = (transportTime / (truck ? 16 : 5) + offset) % 1;
    const point = route.getPointAtLength(length * fraction);
    if (truck) {
      const next = route.getPointAtLength(Math.min(length, length * fraction + 1));
      const angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI;
      element.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
    } else {
      element.setAttribute("cx", point.x);
      element.setAttribute("cy", point.y);
    }
  });
}

function clockText(value) {
  const total = (Math.floor(value) + START_HOUR * 60) % DAY_MINUTES;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function renderTime() {
  const wholeMinute = Math.floor(minute);
  if (lastClockMinute === wholeMinute) return;
  lastClockMinute = wholeMinute;
  const text = clockText(minute);
  $("clock").textContent = text;
  $("clock").dateTime = text;
  $("timeline").value = Math.round(minute);
  $("timeline").style.setProperty("--progress", `${minute / DAY_MINUTES * 100}%`);
  $("timeline").setAttribute("aria-valuetext", `${text}${minute >= 1080 ? ", día siguiente" : ""}${minute === DAY_MINUTES ? ", fin del recorrido" : ""}`);
  const hour = (minute / 60 + START_HOUR) % 24;
  const night = hour >= 18 ? Math.min(1, (hour - 18) / 2) : hour < 6 ? 1 : hour < 8 ? (8 - hour) / 2 : 0;
  document.documentElement.style.setProperty("--night", night.toFixed(3));
  const phase = hour >= 20 || hour < 5 ? "Noche" : hour < 8 ? "Amanecer" : hour >= 18 ? "Atardecer" : "Día";
  $("map-phase").textContent = phase;
  $("period").textContent = minute === 0 ? "Comienza el día" : minute >= 1080 ? "Día siguiente" : "El día en marcha";
  $("previous").disabled = !events.some((event) => event.minute < minute - .01);
  $("next").disabled = !events.some((event) => event.minute > minute + .01);
}

function renderEvent(index, revealAll = false) {
  activeIndex = index;
  stepCount = 0;
  selectedStep = 0;
  eventElapsed = 0;
  holdingEvent = true;
  document.querySelector(".story-panel").scrollTop = 0;
  document.querySelectorAll(".map-node").forEach((node) => node.classList.remove("active", "alert"));
  document.querySelectorAll(".event-marker").forEach((marker, markerIndex) => {
    marker.classList.toggle("current", markerIndex === index);
    if (markerIndex === index) marker.setAttribute("aria-current", "step");
    else marker.removeAttribute("aria-current");
  });
  showPanorama(index);
  if (index < 0) {
    holdingEvent = false;
    $("scene-label").textContent = "EL RECORRIDO";
    $("scene-count").textContent = `${events.length} momentos clave`;
    $("story-content").innerHTML = introMarkup;
    $("start-day").addEventListener("click", () => setPlaying(true));
    return;
  }
  const event = events[index];
  $(`node-${event.node}`).classList.add("active");
  if (event.hse) {
    $(`node-${event.node}`).classList.add("alert");
    $("node-operations").classList.add("active", "alert");
  }
  $("scene-label").textContent = `${event.time} · ${event.category.toLocaleUpperCase("es")}`;
  $("scene-count").textContent = `${index + 1} de ${events.length}`;
  $("story-content").innerHTML = `<div class="event-heading"><span class="event-location">${escapeHTML(event.location)}</span><h2 id="story-title">${escapeHTML(event.title)}</h2><p>${escapeHTML(event.summary)}</p></div>
    <p class="phase-instruction">Seleccioná una fase para ver qué ocurre.</p>
    <ol class="agent-steps" aria-label="Cinco pasos del agente">${event.steps.map((text, stepIndex) => `<li class="step-card${stepIndex === 4 ? " escalation" : ""}"><button type="button" class="step-select" data-step="${stepIndex}" aria-pressed="false"><span class="step-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${STEP_ICONS[stepIndex]}</svg></span><span class="step-copy"><strong>${STEP_NAMES[stepIndex]}</strong><span>${escapeHTML(text)}</span>${stepIndex === 4 ? `<span class="person-decision"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#person"/></svg><span>${escapeHTML(event.person)}<br>${escapeHTML(event.decision)}</span></span>` : ""}</span></button></li>`).join("")}</ol>
    <p class="impact-note"><strong>Impacto posible.</strong> ${escapeHTML(event.impact)}</p>`;
  document.querySelectorAll(".step-select").forEach((button) => {
    button.addEventListener("click", () => choosePhase(Number(button.dataset.step)));
  });
  revealSteps(1);
  $("announcer").textContent = `${event.time}. ${event.location}. ${event.title}.${event.hse ? " Escalamiento humano inmediato desde la detección." : ""}`;
}

function revealSteps(count) {
  if (stepCount >= count && selectedStep === count - 1) return;
  const cards = document.querySelectorAll(".step-card");
  stepCount = Math.max(stepCount, count);
  selectedStep = count - 1;
  renderPhase();
  if (playing && cards.length && !reducedMotion.matches) {
    const panel = document.querySelector(".story-panel");
    const card = cards[count - 1];
    const overflow = card.getBoundingClientRect().bottom - panel.getBoundingClientRect().bottom + 20;
    if (overflow > 0) panel.scrollTop += overflow;
  }
}

function latestEventIndex(value) {
  let index = -1;
  events.forEach((event, eventIndex) => { if (event.minute <= value) index = eventIndex; });
  return index;
}

function seek(value, animateEvent = false) {
  hideEnding();
  minute = Math.max(0, Math.min(DAY_MINUTES, value));
  lastClockMinute = -1;
  renderTime();
  renderEvent(latestEventIndex(minute), !animateEvent);
  metricValue = reducedMotion.matches ? detectedCount() : metricValue;
  renderMetrics(0);
  if (minute === DAY_MINUTES) finishDay();
  else requestTick();
}

function seekEvent(index) {
  if (index < 0 || index >= events.length) return;
  seek(events[index].minute, playing);
}

function jumpEvent(direction) {
  if (!$("ending").hidden) return;
  if (direction > 0) {
    const index = events.findIndex((event) => event.minute > minute + .01);
    if (index >= 0) seekEvent(index);
  } else {
    let index = -1;
    events.forEach((event, eventIndex) => { if (event.minute < minute - .01) index = eventIndex; });
    if (index >= 0) seekEvent(index);
  }
}

function setPlaying(value) {
  if (minute >= DAY_MINUTES && value) seek(0);
  playing = value;
  document.body.classList.toggle("paused", !playing);
  $("play-symbol").textContent = playing ? "Ⅱ" : "▶";
  $("play").setAttribute("aria-label", playing ? "Pausar el día" : "Reproducir el día");
  $("play").setAttribute("aria-pressed", String(playing));
  lastFrame = null;
  requestTick();
}

function detectedCount() {
  return events.filter((event) => event.minute <= minute).length;
}

function renderMetrics(delta) {
  const target = detectedCount();
  metricValue = reducedMotion.matches ? target : metricValue + (target - metricValue) * Math.min(1, delta * 7);
  if (Math.abs(metricValue - target) < .015) metricValue = target;
  $("metric-events").textContent = String(Math.round(metricValue));
  const escalated = events.filter((event, index) => event.minute <= minute && (index < activeIndex || (index === activeIndex && (stepCount === 5 || event.hse)))).length;
  $("metric-people").textContent = String(escalated);
  $("metric-hours").textContent = (metricValue * 2.4).toLocaleString("es-AR", { maximumFractionDigits: 1 });
  const afterMinutes = Math.round(45 - 37 * Math.min(1, metricValue));
  $("metric-after").innerHTML = target ? `${afterMinutes} <small>min</small>` : "—";
}

function requestTick() {
  if (animationFrame === null && !document.hidden) animationFrame = requestAnimationFrame(tick);
}

function tick(timestamp) {
  animationFrame = null;
  const delta = lastFrame === null ? 0 : Math.min((timestamp - lastFrame) / 1000, .1);
  lastFrame = timestamp;
  if (playing) {
    if (!reducedMotion.matches) {
      transportTime += delta;
      moveTransport();
    }
    if (holdingEvent) {
      eventElapsed += delta;
      revealSteps(Math.min(5, Math.floor(eventElapsed / STEP_SECONDS) + 1));
      if (eventElapsed >= EVENT_HOLD_SECONDS) holdingEvent = false;
    } else {
      const proposedMinute = Math.min(DAY_MINUTES, minute + delta * MINUTES_PER_SECOND);
      const nextIndex = events.findIndex((event) => event.minute > minute && event.minute <= proposedMinute);
      if (nextIndex >= 0) {
        minute = events[nextIndex].minute;
        renderEvent(nextIndex);
      } else {
        minute = proposedMinute;
      }
      renderTime();
      if (minute >= DAY_MINUTES) finishDay();
    }
  }
  renderMetrics(delta);
  if (playing || Math.abs(metricValue - detectedCount()) > .015) requestTick();
  else lastFrame = null;
}

function setView(system) {
  $("architecture").hidden = !system;
  $("business-view").classList.toggle("selected", !system);
  $("business-view").setAttribute("aria-pressed", String(!system));
  $("system-view").classList.toggle("selected", system);
  $("system-view").setAttribute("aria-pressed", String(system));
}

function setPresentation(value) {
  presentation = value;
  document.body.classList.toggle("presentation", value);
  $("presentation").setAttribute("aria-pressed", String(value));
  $("presentation").setAttribute("aria-label", value ? "Salir del modo presentación" : "Activar modo presentación");
  if (value) {
    document.activeElement.blur();
    if ($("ending").hidden) setPlaying(true);
  }
  $("announcer").textContent = value ? "Modo presentación activado. Presioná P para salir." : "Modo presentación desactivado.";
}

function finishDay() {
  setPlaying(false);
  metricValue = detectedCount();
  renderMetrics(0);
  $("ending").hidden = false;
  document.body.classList.add("finished");
  document.querySelector(".app-shell").inert = true;
  $("ending").focus({ preventScroll: true });
  $("announcer").textContent = "Fin del día. Un proceso. Un dueño. Un próximo paso.";
}

function hideEnding() {
  $("ending").hidden = true;
  document.body.classList.remove("finished");
  document.querySelector(".app-shell").inert = false;
}

function restart() {
  setPlaying(false);
  metricValue = 0;
  seek(0);
  if (presentation) setPlaying(true);
  else $("start-day").focus({ preventScroll: true });
}

$("play").addEventListener("click", () => setPlaying(!playing));
$("start-day").addEventListener("click", () => setPlaying(true));
$("previous").addEventListener("click", () => jumpEvent(-1));
$("next").addEventListener("click", () => jumpEvent(1));
$("timeline").addEventListener("input", () => seek(Number($("timeline").value)));
$("business-view").addEventListener("click", () => setView(false));
$("system-view").addEventListener("click", () => setView(true));
$("presentation").addEventListener("click", () => setPresentation(!presentation));
$("restart").addEventListener("click", restart);
$("overview").addEventListener("click", () => showPanorama(activeIndex, false));

document.addEventListener("keydown", (event) => {
  const target = event.target;
  if (event.ctrlKey || event.metaKey || event.altKey || target.isContentEditable || /^(TEXTAREA|SELECT)$/.test(target.tagName)) return;
  if (target.tagName === "INPUT" && target.type !== "range") return;
  if (event.key.toLowerCase() === "p") {
    event.preventDefault();
    setPresentation(!presentation);
  } else if (event.key === "Escape" && presentation) {
    event.preventDefault();
    setPresentation(false);
  } else if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && target.tagName !== "INPUT") {
    event.preventDefault();
    jumpEvent(event.key === "ArrowRight" ? 1 : -1);
  } else if (event.key === " " && target.tagName !== "BUTTON" && target.tagName !== "A" && $("ending").hidden) {
    event.preventDefault();
    setPlaying(!playing);
  }
});

document.addEventListener("visibilitychange", () => {
  lastFrame = null;
  if (document.hidden && animationFrame !== null) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  } else if (!document.hidden) requestTick();
});
reducedMotion.addEventListener("change", requestTick);

renderMap();
prepareMovers();
moveTransport();
renderTime();
setPlaying(false);
renderMetrics(0);
