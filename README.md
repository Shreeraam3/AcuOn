# AcuOn — One Touch Solutions

A simple, static reference site that matches everyday symptoms (headache,
fever, stomach pain, and more) to traditional acupressure points — where
each point is located, how it's typically pressed, and where the
information comes from.

**No build step, no server.** AcuOn is plain HTML/CSS/JS across five pages.
The "backend" is a curated dataset (`data.js`) queried entirely in the
browser, which is what makes it trivial to host on GitHub Pages.

## Project structure

```
├── index.html       Home — search bar + common symptoms only, no results
├── results.html      Results — reads ?q= from the URL, shows top matches
├── about.html         What AcuOn is and how the matching works
├── sources.html        Published references + acknowledgements
├── creator.html         About the site's creator, Shreeraam J
├── style.css            Design system: colors, type, layout, diagrams
├── common.js             Shared symptom matcher + SVG diagram builders
├── results.js             Results-page rendering logic
├── data.js                 The symptom → pressure-point reference database
└── assets/
    ├── favicon-32.png
    └── favicon-128.png
```

## The logo

The header and home-page brand mark are drawn live as SVG + text (a pulse
line path plus the "AcuOn" wordmark in `style.css`/each HTML file) rather
than an embedded image — it stays crisp at any size, including the large
version on the home page, and recolors with the rest of the theme. The
original uploaded logo file is no longer used or included; if you want it
back, the brand block lives in the `<header>` of each HTML file and can be
swapped for an `<img>` again.

## How search works

1. On the home page, the search box is a plain HTML form
   (`<form action="results.html" method="get">`) — no JavaScript required
   to submit it. Typing "headache" and hitting Search just navigates the
   browser to `results.html?q=headache`.
2. The quick-symptom chips are plain links to `results.html?q=...` for the
   same reason: reliable, bookmarkable, shareable URLs.
3. `results.html` reads the `q` parameter, matches it against `SYMPTOMS` in
   `data.js` (via `AcuOn.findSymptom` in `common.js`), and renders the top
   3 "optimal" points first, with any remaining points tucked behind a
   "show more" toggle.

## Diagrams: three ways to see each point

- **Front / back body view** (sidebar) — the whole-body overview. Points
  that are genuinely on the back of the body (currently GB20 and BL40)
  render on a separate back-view diagram instead of being approximated
  onto the front figure; the back panel only appears when the matched
  symptom actually has a back-view point.
- **Close-up view** (inside each card) — a small, zoomed illustration of
  just the relevant body part (head, neck, arm, abdomen, or leg) with that
  point marked precisely. This is what answers "where exactly do I
  press," since a point on a full-body diagram is too small to pin down
  precisely.

Both are built from the same `POINTS` data in `data.js` — nothing is
hand-drawn per page, so adding a symptom automatically gets diagrams for
free as long as the referenced points already exist.

## Running it locally

Open `index.html` directly in a browser, or serve the folder so relative
paths behave exactly as they will on GitHub Pages:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Hosting on GitHub Pages

1. Unzip this project into its own folder.
2. On github.com, click **+ → New repository**. Name it (e.g. `accuon`),
   set it to Public, and leave "Initialize with a README" unchecked.
3. On the new repo's page, click **Add file → Upload files**, drag in
   everything from the folder — including the whole `assets` folder — and
   click **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment", set Source to
   "Deploy from a branch," choose the `main` branch and `/ (root)` folder,
   then **Save**.
5. Wait 1–2 minutes, then visit `https://<your-username>.github.io/<repo-name>/`.

No extra configuration is needed for the extra pages — GitHub Pages serves
any `.html` file in the repo, so `about.html`, `sources.html`, etc. are
reachable automatically once `index.html` is live.

## Extending the reference data

Everything the site knows lives in `data.js`:

- `POINTS` — one entry per acupressure point: location, technique, caution,
  source, which `view` ("front" or "back") it belongs to, the `coords`
  used to place it on the whole-body diagram, and a `closeup` field
  (`{ template, x, y }`, where `template` is one of `head`, `neck`, `arm`,
  `abdomen`, or `leg`) used to place it on its close-up illustration.
- `SYMPTOMS` — one entry per symptom, with the free-text `keywords` the
  search matches against and the ordered list of `points` to show (the
  first three are shown as the "optimal" picks).

To add a symptom, add an object to `SYMPTOMS` referencing existing (or
new) point codes from `POINTS`. To add a point in a region that already
has a close-up template, just pick x/y coordinates inside that template's
viewBox (see the `CLOSEUP_TEMPLATES` object in `common.js`); a genuinely
new region would need a new template added there too.

## Sources

Point locations and traditional indications are compiled from widely used,
long-standing acupressure/acupuncture references:

- Gach, M.R., *Acupressure's Potent Points* (Bantam)
- WHO Standard Acupuncture Point Locations in the Western Pacific Region
  (World Health Organization, 2008)
- NCCIH (U.S. National Institutes of Health): patient fact sheets on
  acupuncture
- Cleveland Clinic & Mayo Clinic: patient-education pages on acupressure

`sources.html` also credits the creator's parents, Janarthan and Bharathi,
for their input as trained acupuncture/acupressure practitioners. See that
page for the exact wording. It describes their training and professional
membership without overstating it as a government medical license, since
acupuncture is not currently a licensed clinical therapy in India.

## Disclaimer

AcuOn is an educational reference, not a diagnostic or medical tool. It
does not replace care from a qualified clinician. The body and close-up
diagrams are simplified for illustration and aren't anatomically exact.
Every page tells users to seek urgent medical care for severe, sudden, or
worsening symptoms — keep that disclaimer intact if you fork or redeploy
this project.
