/**
 * AcuOn — results page
 * ----------------------------------------------------------------
 * Reads ?q= from the URL, matches it against SYMPTOMS, and renders
 * the top picks as "optimal" results with the rest tucked behind a
 * "show more" toggle. Also wires the on-page refine-search bar.
 */

(function () {
  "use strict";

  const PRIMARY_COUNT = 3;

  const params = new URLSearchParams(window.location.search);
  const rawQuery = params.get("q") || "";

  const refineInput = document.getElementById("symptom-input");
  const suggestionsEl = document.getElementById("symptom-suggestions");
  const promptStateEl = document.getElementById("prompt-state");
  const emptyStateEl = document.getElementById("empty-state");
  const resultsContentEl = document.getElementById("results-content");
  const resultsTitleEl = document.getElementById("results-title");
  const resultsCountEl = document.getElementById("results-count");
  const resultsNoteEl = document.getElementById("results-note");
  const cardGridEl = document.getElementById("card-grid");
  const morePointsEl = document.getElementById("more-points");
  const moreToggleRow = document.getElementById("more-toggle-row");
  const moreToggleBtn = document.getElementById("more-toggle");
  const chipsEl = document.getElementById("chips");
  const sidebarEl = document.getElementById("diagram-sidebar");
  const frontBlock = document.getElementById("front-diagram-block");
  const backBlock = document.getElementById("back-diagram-block");
  const frontDiagram = document.getElementById("front-diagram");
  const backDiagram = document.getElementById("back-diagram");

  if (refineInput) refineInput.value = rawQuery;

  // autocomplete + quick chips
  SYMPTOMS.forEach((s) => {
    if (suggestionsEl) {
      const opt = document.createElement("option");
      opt.value = s.label;
      suggestionsEl.appendChild(opt);
    }
  });

  const FEATURED_IDS = [
    "headache", "fever", "stomach-pain", "nausea",
    "insomnia", "stress", "cold-flu", "fatigue"
  ];

  if (chipsEl) {
    FEATURED_IDS.forEach((id) => {
      const symptom = AcuOn.findSymptomById(id);
      if (!symptom) return;
      const a = document.createElement("a");
      a.className = "chip";
      a.href = "results.html?q=" + encodeURIComponent(symptom.label);
      a.textContent = symptom.label;
      if (symptom.id === (matchedSymptomId())) {
        a.setAttribute("aria-current", "true");
      }
      chipsEl.appendChild(a);
    });
  }

  function matchedSymptomId() {
    const m = AcuOn.findSymptom(rawQuery);
    return m ? m.id : null;
  }

  function buildCard(code, isPrimary) {
    const p = POINTS[code];
    if (!p) return null;
    const card = document.createElement("article");
    card.className = "point-card" + (isPrimary ? " is-primary" : "");

    const head = document.createElement("div");
    head.className = "point-card__head";
    const codeEl = document.createElement("span");
    codeEl.className = "point-card__code";
    codeEl.textContent = p.code;
    const regionEl = document.createElement("span");
    regionEl.className = "point-card__region";
    regionEl.textContent = REGION_LABELS[p.region] || p.region;
    head.appendChild(codeEl);
    head.appendChild(regionEl);
    card.appendChild(head);

    const body = document.createElement("div");
    body.className = "point-card__body";

    const textCol = document.createElement("div");

    const h3 = document.createElement("h3");
    h3.textContent = p.name;

    const meaning = document.createElement("p");
    meaning.className = "meaning";
    meaning.textContent = '"' + p.meaning + '"';

    const dl = document.createElement("dl");
    const dtLoc = document.createElement("dt");
    dtLoc.textContent = "Location";
    const ddLoc = document.createElement("dd");
    ddLoc.textContent = p.location;
    const dtTech = document.createElement("dt");
    dtTech.textContent = "Technique";
    const ddTech = document.createElement("dd");
    ddTech.textContent = p.technique;
    dl.appendChild(dtLoc);
    dl.appendChild(ddLoc);
    dl.appendChild(dtTech);
    dl.appendChild(ddTech);

    textCol.appendChild(h3);
    textCol.appendChild(meaning);
    textCol.appendChild(dl);

    if (p.caution) {
      const caution = document.createElement("p");
      caution.className = "caution";
      caution.textContent = "Caution: " + p.caution;
      textCol.appendChild(caution);
    }

    const source = document.createElement("p");
    source.className = "source";
    source.textContent = "Source: " + p.source;
    textCol.appendChild(source);

    body.appendChild(textCol);

    const closeupCol = document.createElement("div");
    closeupCol.className = "point-card__closeup";
    const closeupSvgHost = document.createElement("div");
    const hasCloseup = AcuOn.renderCloseup(closeupSvgHost, p);
    if (hasCloseup) {
      closeupCol.appendChild(closeupSvgHost);
      const label = document.createElement("p");
      label.className = "point-card__closeup-label";
      label.textContent = "Close-up";
      closeupCol.appendChild(label);
      body.appendChild(closeupCol);
    }

    card.appendChild(body);
    return card;
  }

  function showState(state) {
    promptStateEl.hidden = state !== "prompt";
    emptyStateEl.hidden = state !== "empty";
    resultsContentEl.hidden = state !== "results";
    sidebarEl.hidden = state !== "results";
  }

  function render() {
    if (!rawQuery.trim()) {
      showState("prompt");
      return;
    }

    const symptom = AcuOn.findSymptom(rawQuery);

    if (!symptom) {
      showState("empty");
      document.getElementById("empty-query").textContent = '"' + rawQuery + '"';
      return;
    }

    showState("results");

    resultsTitleEl.textContent = symptom.label;
    const total = symptom.points.length;
    const primaryCodes = symptom.points.slice(0, PRIMARY_COUNT);
    const restCodes = symptom.points.slice(PRIMARY_COUNT);

    resultsCountEl.textContent = total <= PRIMARY_COUNT
      ? total + " point" + (total === 1 ? "" : "s")
      : "top " + primaryCodes.length + " of " + total;
    resultsNoteEl.textContent = symptom.note;

    cardGridEl.innerHTML = "";
    primaryCodes.forEach((code) => {
      const card = buildCard(code, true);
      if (card) cardGridEl.appendChild(card);
    });

    morePointsEl.innerHTML = "";
    if (restCodes.length) {
      moreToggleRow.hidden = false;
      moreToggleBtn.textContent = "Show " + restCodes.length + " more reference point" + (restCodes.length === 1 ? "" : "s");
      moreToggleBtn.setAttribute("aria-expanded", "false");
      morePointsEl.classList.remove("is-open");
      restCodes.forEach((code) => {
        const card = buildCard(code, false);
        if (card) morePointsEl.appendChild(card);
      });
    } else {
      moreToggleRow.hidden = true;
    }

    // diagrams
    const hasBack = AcuOn.renderDiagram(backDiagram, "back", symptom.points);
    AcuOn.renderDiagram(frontDiagram, "front", symptom.points);
    backBlock.hidden = !hasBack;
  }

  if (moreToggleBtn) {
    moreToggleBtn.addEventListener("click", () => {
      const isOpen = morePointsEl.classList.toggle("is-open");
      moreToggleBtn.setAttribute("aria-expanded", String(isOpen));
      const restCount = symptomRestCount();
      moreToggleBtn.textContent = isOpen
        ? "Show fewer reference points"
        : "Show " + restCount + " more reference point" + (restCount === 1 ? "" : "s");
    });
  }

  function symptomRestCount() {
    const symptom = AcuOn.findSymptom(rawQuery);
    return symptom ? Math.max(symptom.points.length - PRIMARY_COUNT, 0) : 0;
  }

  render();
})();
