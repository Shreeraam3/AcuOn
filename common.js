/**
 * AcuOn — shared logic
 * ----------------------------------------------------------------
 * Loaded on every page after data.js. Holds the free-text symptom
 * matcher and the SVG body-diagram builder, so results.js (and any
 * future page) can reuse them without duplicating code.
 */

const AcuOn = (function () {
  "use strict";

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .trim()
      .replace(/['’]/g, "")
      .replace(/\s+/g, " ");
  }

  /**
   * Matches free text against SYMPTOMS. Tries, in order: exact label,
   * exact keyword, substring either direction, then word overlap.
   */
  function findSymptom(query) {
    const q = normalize(query);
    if (!q) return null;

    let match = SYMPTOMS.find((s) => normalize(s.label) === q);
    if (match) return match;

    match = SYMPTOMS.find((s) => s.keywords.some((k) => normalize(k) === q));
    if (match) return match;

    match = SYMPTOMS.find((s) =>
      s.keywords.some((k) => {
        const nk = normalize(k);
        return q.includes(nk) || nk.includes(q);
      })
    );
    if (match) return match;

    const qWords = q.split(" ").filter((w) => w.length > 3);
    if (qWords.length) {
      match = SYMPTOMS.find((s) =>
        s.keywords.some((k) => qWords.some((w) => normalize(k).includes(w)))
      );
      if (match) return match;
    }

    return null;
  }

  function findSymptomById(id) {
    return SYMPTOMS.find((s) => s.id === id) || null;
  }

  /* ---------------- SVG body diagram ---------------- */

  const NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs) {
    const node = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach((k) => node.setAttribute(k, attrs[k]));
    return node;
  }

  function buildBodyOutline() {
    const g = el("g", { class: "body-outline" });
    g.appendChild(el("circle", { cx: 200, cy: 48, r: 34 }));
    g.appendChild(el("line", { x1: 192, y1: 82, x2: 192, y2: 100 }));
    g.appendChild(el("line", { x1: 208, y1: 82, x2: 208, y2: 100 }));
    g.appendChild(el("path", { d: "M150,105 Q140,160 148,230 Q152,258 165,280 L235,280 Q248,258 252,230 Q260,160 250,105 Q225,92 200,92 Q175,92 150,105 Z" }));
    g.appendChild(el("path", { d: "M150,108 Q95,135 72,215 Q60,275 58,340 Q56,362 60,376" }));
    g.appendChild(el("path", { d: "M250,108 Q305,135 328,215 Q340,275 342,340 Q344,362 340,376" }));
    g.appendChild(el("circle", { cx: 59, cy: 381, r: 10 }));
    g.appendChild(el("circle", { cx: 341, cy: 381, r: 10 }));
    g.appendChild(el("path", { d: "M168,278 Q158,340 155,410 Q150,480 148,550 Q146,580 150,600" }));
    g.appendChild(el("path", { d: "M232,278 Q242,340 245,410 Q250,480 252,550 Q254,580 250,600" }));
    g.appendChild(el("path", { d: "M128,600 Q150,617 178,603" }));
    g.appendChild(el("path", { d: "M222,603 Q250,617 272,600" }));
    return g;
  }

  function buildMeridianLines() {
    const g = el("g");
    g.appendChild(el("line", { class: "meridian-line", x1: 200, y1: 18, x2: 200, y2: 612 }));
    g.appendChild(el("line", { class: "meridian-line", x1: 168, y1: 100, x2: 150, y2: 600 }));
    g.appendChild(el("line", { class: "meridian-line", x1: 232, y1: 100, x2: 250, y2: 600 }));
    return g;
  }

  function buildMarker(code, x, y, isActive) {
    const g = el("g", { class: "point-marker" + (isActive ? " is-active" : "") });
    g.setAttribute("data-code", code);
    g.appendChild(el("circle", { class: "pulse", cx: x, cy: y, r: 6 }));
    g.appendChild(el("circle", { cx: x, cy: y }));
    const title = el("title", {});
    title.textContent = code;
    g.appendChild(title);
    const text = el("text", { x: x + 8, y: y + 3 });
    text.textContent = code;
    g.appendChild(text);
    return g;
  }

  /**
   * Renders a front or back body diagram into `container` (a DOM node),
   * lighting up markers whose code is in `activeCodes`.
   * Returns true if at least one ACTIVE point was placed on this view,
   * so callers can decide whether a back view is worth showing at all
   * (the back view otherwise always has its two static points).
   */
  function renderDiagram(container, view, activeCodes) {
    container.innerHTML = "";
    const svg = el("svg", { viewBox: "0 0 400 640" });
    svg.appendChild(buildMeridianLines());
    svg.appendChild(buildBodyOutline());
    const markers = el("g");

    let activePlaced = 0;
    Object.keys(POINTS).forEach((code) => {
      const p = POINTS[code];
      if (p.view !== view) return;
      const isActive = activeCodes.indexOf(code) !== -1;
      if (isActive) activePlaced++;

      if (view === "back" && p.backCoords) {
        markers.appendChild(buildMarker(code, p.backCoords.x, p.backCoords.y, isActive));
        if (p.backCoords2) {
          markers.appendChild(buildMarker(code, p.backCoords2.x, p.backCoords2.y, isActive));
        }
      } else {
        markers.appendChild(buildMarker(code, p.coords.x, p.coords.y, isActive));
      }
    });

    svg.appendChild(markers);
    container.appendChild(svg);
    return activePlaced > 0;
  }

  /* ---------------- close-up region templates ---------------- */
  /**
   * Small, simplified body-part illustrations used for the per-point
   * "closer view" on each card. Each template defines its own local
   * viewBox and a fixed outline; individual points just supply where
   * their marker(s) fall inside that local space (see `closeup` in
   * data.js).
   */
  const CLOSEUP_TEMPLATES = {
    head: {
      viewBox: "0 0 200 220",
      outline: [
        { tag: "ellipse", attrs: { cx: 100, cy: 122, rx: 68, ry: 84 } },
        { tag: "path", attrs: { d: "M56,104 Q67,96 80,102" } },
        { tag: "path", attrs: { d: "M120,102 Q133,96 144,104" } },
        { tag: "path", attrs: { d: "M100,118 L94,148 L106,148" } },
        { tag: "path", attrs: { d: "M84,168 Q100,176 116,168" } }
      ]
    },
    neck: {
      viewBox: "0 0 200 180",
      outline: [
        { tag: "circle", attrs: { cx: 100, cy: 58, r: 48 } },
        { tag: "path", attrs: { d: "M62,96 Q60,112 58,122 Q45,150 30,172" } },
        { tag: "path", attrs: { d: "M138,96 Q140,112 142,122 Q155,150 170,172" } },
        { tag: "line", attrs: { x1: 72, y1: 100, x2: 72, y2: 122 } },
        { tag: "line", attrs: { x1: 128, y1: 100, x2: 128, y2: 122 } }
      ]
    },
    arm: {
      viewBox: "0 0 200 400",
      outline: [
        { tag: "path", attrs: { d: "M78,14 Q71,110 76,205 L124,205 Q129,110 122,14" } },
        { tag: "ellipse", attrs: { cx: 100, cy: 275, rx: 44, ry: 56 } },
        { tag: "ellipse", attrs: { cx: 56, cy: 244, rx: 15, ry: 25, transform: "rotate(-32 56 244)" } }
      ]
    },
    abdomen: {
      viewBox: "0 0 200 200",
      outline: [
        { tag: "rect", attrs: { x: 42, y: 18, width: 116, height: 164, rx: 34 } },
        { tag: "circle", attrs: { cx: 100, cy: 108, r: 3, class: "closeup-landmark" } }
      ]
    },
    leg: {
      viewBox: "0 0 200 460",
      outline: [
        { tag: "path", attrs: { d: "M76,10 Q70,150 76,278 L124,278 Q130,150 124,10" } },
        { tag: "path", attrs: { d: "M76,278 Q64,300 61,326 L139,326 Q136,300 124,278" } },
        { tag: "ellipse", attrs: { cx: 100, cy: 378, rx: 56 , ry: 34 } }
      ]
    }
  };

  function buildCloseupMarker(x, y) {
    const g = el("g", { class: "closeup-marker" });
    g.appendChild(el("circle", { cx: x, cy: y, r: 7 }));
    return g;
  }

  /**
   * Renders a close-up region diagram for a single point into `container`.
   * `point` is a POINTS[code] entry with a `closeup` field:
   *   { template: "head"|"neck"|"arm"|"abdomen"|"leg", x, y, x2?, y2? }
   * x2/y2 is used for the handful of bilateral close-ups (e.g. GB20).
   * Returns false (and leaves the container empty) if the point has no
   * closeup defined, so callers can skip the label/wrapper entirely.
   */
  function renderCloseup(container, point) {
    container.innerHTML = "";
    const c = point && point.closeup;
    if (!c || !CLOSEUP_TEMPLATES[c.template]) return false;

    const tpl = CLOSEUP_TEMPLATES[c.template];
    const svg = el("svg", { viewBox: tpl.viewBox });
    const outlineGroup = el("g", { class: "closeup-outline" });
    tpl.outline.forEach((shape) => {
      const attrs = Object.assign({}, shape.attrs);
      const cls = attrs.class;
      delete attrs.class;
      const node = el(shape.tag, attrs);
      if (cls) node.setAttribute("class", cls);
      outlineGroup.appendChild(node);
    });
    svg.appendChild(outlineGroup);

    svg.appendChild(buildCloseupMarker(c.x, c.y));
    if (c.x2 != null && c.y2 != null) {
      svg.appendChild(buildCloseupMarker(c.x2, c.y2));
    }

    container.appendChild(svg);
    return true;
  }

  return { normalize, findSymptom, findSymptomById, renderDiagram, renderCloseup };
})();
