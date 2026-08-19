/**
 * AcuOn — reference database
 * ----------------------------------------------------------------
 * This file is the site's "backend": a curated, static dataset of
 * acupressure points mapped to common symptoms. Because AcuOn is
 * built to run entirely on GitHub Pages (no server), the matching
 * logic in script.js queries this in-memory dataset instead of an
 * API. See README.md if you'd rather wire this up to a real
 * server-side database later — the data shape is ready for it.
 *
 * Sourcing note: point locations and traditional indications are
 * compiled from long-standing, widely used acupressure/acupuncture
 * references, principally:
 *   - Gach, M.R., "Acupressure's Potent Points" (Bantam)
 *   - WHO Standard Acupuncture Point Locations in the Western
 *     Pacific Region (World Health Organization, 2008)
 *   - NCCIH (NIH) patient fact sheets on acupuncture
 *   - Cleveland Clinic / Mayo Clinic patient-education pages on
 *     acupressure
 * This is general educational information, not a diagnosis or
 * treatment plan. See the disclaimer in index.html / README.md.
 */

const POINTS = {
  LI4: {
    code: "LI4",
    closeup: { template: "arm", x: 68, y: 258 },
    name: "Hegu",
    meaning: "Union Valley",
    region: "hand",
    view: "front",
    coords: { x: 57, y: 372 },
    location: "On the back of the hand, in the webbing between the thumb and index finger, at the highest point of the muscle when the two are pressed together.",
    technique: "Pinch firmly between your other thumb and index finger for 4–5 seconds, release, repeat for 1–2 minutes. Switch hands.",
    caution: "Traditionally avoided during pregnancy — commonly cited as a labor-stimulating point.",
    source: "Gach, Acupressure's Potent Points; WHO Standard Acupuncture Point Locations"
  },
  GB20: {
    code: "GB20",
    closeup: { template: "neck", x: 72, y: 108, x2: 128, y2: 108 },
    name: "Fengchi",
    meaning: "Wind Pool",
    region: "neck",
    view: "back",
    coords: { x: 224, y: 88 },
    backCoords: { x: 184, y: 86 },
    backCoords2: { x: 216, y: 86 },
    location: "In the hollows at the base of the skull, on either side of the neck, about two finger-widths out from the spine.",
    technique: "Support the back of your head with both hands, hook your thumbs into the hollows, and press upward and inward for 1 minute.",
    caution: null,
    source: "Gach, Acupressure's Potent Points; NCCIH acupuncture overview"
  },
  YINTANG: {
    code: "EX-HN3",
    closeup: { template: "head", x: 100, y: 108 },
    name: "Yintang",
    meaning: "Hall of Impression",
    region: "head",
    view: "front",
    coords: { x: 200, y: 66 },
    location: "Directly between the eyebrows, in the small hollow above the bridge of the nose.",
    technique: "Press gently with one fingertip for 1–2 minutes using slow, small circles.",
    caution: null,
    source: "Gach, Acupressure's Potent Points"
  },
  TAIYANG: {
    code: "EX-HN5",
    closeup: { template: "head", x: 148, y: 100 },
    name: "Taiyang",
    meaning: "Greater Yang",
    region: "head",
    view: "front",
    coords: { x: 226, y: 60 },
    location: "In the shallow hollow just beyond the outer edge of each eyebrow, level with the corner of the eye.",
    technique: "Press with the pads of both index fingers at once, hold 1 minute, release slowly.",
    caution: null,
    source: "Gach, Acupressure's Potent Points"
  },
  BL2: {
    code: "BL2",
    closeup: { template: "head", x: 80, y: 103 },
    name: "Zanzhu",
    meaning: "Bamboo Gathering",
    region: "head",
    view: "front",
    coords: { x: 208, y: 54 },
    location: "At the inner edge of each eyebrow, in the small notch just above the bridge of the nose.",
    technique: "Press with both thumbs and hold for 1 minute, breathing slowly.",
    caution: null,
    source: "WHO Standard Acupuncture Point Locations"
  },
  LI20: {
    code: "LI20",
    closeup: { template: "head", x: 112, y: 140 },
    name: "Yingxiang",
    meaning: "Welcome Fragrance",
    region: "head",
    view: "front",
    coords: { x: 210, y: 92 },
    location: "Beside each nostril, in the groove where the nose meets the cheek.",
    technique: "Press with both index fingers for 1 minute; combine with slow breathing.",
    caution: null,
    source: "WHO Standard Acupuncture Point Locations"
  },
  ST6: {
    code: "ST6",
    closeup: { template: "head", x: 138, y: 158 },
    name: "Jiache",
    meaning: "Jaw Chariot",
    region: "head",
    view: "front",
    coords: { x: 220, y: 100 },
    location: "On the cheek, one finger-width forward and up from the lower back corner of the jawbone — it bulges when you clench your teeth.",
    technique: "Press and make small circles for 1 minute on each side.",
    caution: null,
    source: "Gach, Acupressure's Potent Points"
  },
  PC6: {
    code: "PC6",
    closeup: { template: "arm", x: 82, y: 190 },
    name: "Neiguan",
    meaning: "Inner Gate",
    region: "forearm",
    view: "front",
    coords: { x: 63, y: 335 },
    location: "On the inner forearm, about three finger-widths above the wrist crease, between the two central tendons.",
    technique: "Press firmly with the thumb for 2–3 minutes, then switch arms.",
    caution: null,
    source: "NCCIH acupuncture overview; widely referenced for nausea relief"
  },
  TW5: {
    code: "TE5",
    closeup: { template: "arm", x: 118, y: 190 },
    name: "Waiguan",
    meaning: "Outer Gate",
    region: "forearm",
    view: "front",
    coords: { x: 337, y: 335 },
    location: "On the outer forearm, directly opposite Neiguan (PC6), three finger-widths above the wrist.",
    technique: "Press firmly for 1–2 minutes per side.",
    caution: null,
    source: "WHO Standard Acupuncture Point Locations"
  },
  LI11: {
    code: "LI11",
    closeup: { template: "arm", x: 100, y: 22 },
    name: "Quchi",
    meaning: "Pool at the Bend",
    region: "elbow",
    view: "front",
    coords: { x: 66, y: 246 },
    location: "At the outer end of the elbow crease, found by bending the elbow to a right angle.",
    technique: "Press with the opposite thumb for 1–2 minutes, then switch arms.",
    caution: null,
    source: "Gach, Acupressure's Potent Points"
  },
  CV12: {
    code: "CV12",
    closeup: { template: "abdomen", x: 100, y: 62 },
    name: "Zhongwan",
    meaning: "Middle Cavity",
    region: "abdomen",
    view: "front",
    coords: { x: 200, y: 226 },
    location: "On the midline of the abdomen, about halfway between the base of the breastbone and the navel.",
    technique: "Use gentle, flat fingertip pressure and slow circles for 1–2 minutes — keep pressure light on a full stomach.",
    caution: null,
    source: "Gach, Acupressure's Potent Points"
  },
  CV6: {
    code: "CV6",
    closeup: { template: "abdomen", x: 100, y: 132 },
    name: "Qihai",
    meaning: "Sea of Qi",
    region: "abdomen",
    view: "front",
    coords: { x: 200, y: 268 },
    location: "On the midline of the lower abdomen, about two finger-widths below the navel.",
    technique: "Rest a warm palm over the point and apply light, steady pressure for 1–2 minutes.",
    caution: "Use light pressure only; avoid during pregnancy.",
    source: "WHO Standard Acupuncture Point Locations"
  },
  ST36: {
    code: "ST36",
    closeup: { template: "leg", x: 120, y: 88 },
    name: "Zusanli",
    meaning: "Leg Three Miles",
    region: "shin",
    view: "front",
    coords: { x: 176, y: 452 },
    location: "About four finger-widths below the kneecap, one finger-width outside the shinbone.",
    technique: "Press firmly with the thumb for 2–3 minutes on each leg.",
    caution: null,
    source: "Gach, Acupressure's Potent Points; WHO Standard Acupuncture Point Locations"
  },
  SP6: {
    code: "SP6",
    closeup: { template: "leg", x: 80, y: 238 },
    name: "Sanyinjiao",
    meaning: "Three Yin Intersection",
    region: "ankle",
    view: "front",
    coords: { x: 174, y: 556 },
    location: "On the inner leg, about four finger-widths above the tip of the ankle bone, just behind the shinbone.",
    technique: "Press firmly for 2–3 minutes per side.",
    caution: "Traditionally avoided during pregnancy — commonly cited alongside LI4.",
    source: "Gach, Acupressure's Potent Points"
  },
  LV3: {
    code: "LV3",
    closeup: { template: "leg", x: 84, y: 388 },
    name: "Taichong",
    meaning: "Great Rushing",
    region: "foot",
    view: "front",
    coords: { x: 182, y: 592 },
    location: "On the top of the foot, in the hollow between the bones of the big toe and second toe.",
    technique: "Press and hold for 1–2 minutes per foot, working toward the ankle.",
    caution: null,
    source: "Gach, Acupressure's Potent Points"
  },
  KD1: {
    code: "KD1",
    closeup: { template: "leg", x: 100, y: 400 },
    name: "Yongquan",
    meaning: "Bubbling Spring",
    region: "sole",
    view: "front",
    coords: { x: 190, y: 602 },
    location: "On the sole of the foot, in the depression that forms just below the ball of the foot when the toes are curled.",
    technique: "Press with a knuckle or thumb for 1–2 minutes per foot, ideally seated and relaxed.",
    caution: null,
    source: "WHO Standard Acupuncture Point Locations"
  },
  ANMIAN: {
    code: "Anmian",
    closeup: { template: "neck", x: 56, y: 68 },
    name: "Anmian",
    meaning: "Peaceful Sleep",
    region: "neck",
    view: "front",
    coords: { x: 232, y: 82 },
    location: "Behind the ear, in the hollow just behind the earlobe and below the base of the skull.",
    technique: "Press gently in slow circles for 1–2 minutes before bed.",
    caution: null,
    source: "Commonly cited sleep-support point in acupressure references"
  },
  GV20: {
    code: "GV20",
    closeup: { template: "head", x: 100, y: 40 },
    name: "Baihui",
    meaning: "Hundred Meetings",
    region: "crown",
    view: "front",
    coords: { x: 200, y: 26 },
    location: "At the crown of the head, on the midline, level with the tops of the ears.",
    technique: "Press with one or two fingertips and hold for 1 minute, breathing slowly.",
    caution: null,
    source: "WHO Standard Acupuncture Point Locations"
  },
  BL40: {
    code: "BL40",
    closeup: { template: "leg", x: 100, y: 16 },
    name: "Weizhong",
    meaning: "Middle of the Crook",
    region: "knee-back",
    view: "back",
    coords: { x: 178, y: 428 },
    backCoords: { x: 178, y: 430 },
    backCoords2: { x: 222, y: 430 },
    location: "At the centre of the crease behind the knee.",
    technique: "Press with the thumb for 1 minute per side while seated.",
    caution: null,
    source: "Gach, Acupressure's Potent Points"
  }
};

/**
 * Each entry: id, display label, free-text keywords the search box
 * matches against, ordered list of relevant point codes, and a short
 * contextual note shown above the results.
 */
const SYMPTOMS = [
  {
    id: "headache",
    label: "Headache",
    keywords: ["headache", "migraine", "head pain", "head ache", "tension headache"],
    points: ["LI4", "GB20", "TAIYANG", "YINTANG", "GV20"],
    note: "For tension-type headaches. Sudden, severe ('worst of your life') headaches need urgent medical attention."
  },
  {
    id: "fever",
    label: "Fever",
    keywords: ["fever", "high temperature", "chills", "feverish"],
    points: ["LI11", "TW5", "GB20"],
    note: "For mild fever alongside rest and fluids. High fever, fever in infants, or fever lasting more than a couple of days needs a clinician."
  },
  {
    id: "stomach-pain",
    label: "Stomach pain",
    keywords: ["stomach pain", "stomach ache", "abdominal pain", "indigestion", "bloating", "cramping stomach"],
    points: ["PC6", "ST36", "CV12"],
    note: "For mild indigestion or cramping. Severe, one-sided, or persistent abdominal pain needs medical evaluation."
  },
  {
    id: "nausea",
    label: "Nausea / motion sickness",
    keywords: ["nausea", "nauseous", "motion sickness", "sea sick", "car sick", "queasy", "vomiting"],
    points: ["PC6", "ST36"],
    note: "PC6 (Neiguan) is the most widely referenced acupressure point for nausea and motion sickness."
  },
  {
    id: "back-pain",
    label: "Lower back pain",
    keywords: ["back pain", "lower back pain", "backache", "back ache"],
    points: ["BL40", "ST36"],
    note: "For mild, muscular lower-back discomfort. Pain with numbness, weakness, or after injury needs medical care."
  },
  {
    id: "insomnia",
    label: "Insomnia / trouble sleeping",
    keywords: ["insomnia", "cant sleep", "can't sleep", "trouble sleeping", "sleeplessness"],
    points: ["KD1", "ANMIAN", "SP6", "YINTANG"],
    note: "Best used as part of a wind-down routine — dim light, no screens — rather than at the moment of trying to force sleep."
  },
  {
    id: "stress",
    label: "Stress / anxiety",
    keywords: ["stress", "anxiety", "anxious", "overwhelmed", "panic", "tense"],
    points: ["LI4", "LV3", "YINTANG", "GV20", "PC6"],
    note: "Pair with slow breathing. Persistent or severe anxiety is best supported by a mental health professional."
  },
  {
    id: "toothache",
    label: "Toothache / jaw pain",
    keywords: ["toothache", "tooth pain", "jaw pain", "tooth ache"],
    points: ["LI4", "ST6"],
    note: "For temporary comfort only — a toothache is a signal to see a dentist, not a substitute for treatment."
  },
  {
    id: "menstrual-cramps",
    label: "Menstrual cramps",
    keywords: ["period pain", "menstrual cramps", "period cramps", "menstrual pain", "cramps"],
    points: ["SP6", "LV3", "CV6"],
    note: "Use gentle pressure. SP6 and CV6 are commonly avoided during pregnancy — this list assumes non-pregnancy use."
  },
  {
    id: "cold-flu",
    label: "Cold & flu / congestion",
    keywords: ["cold", "flu", "congestion", "stuffy nose", "blocked nose", "sinus", "runny nose"],
    points: ["LI20", "GB20", "LI11", "TW5"],
    note: "Supports comfort alongside rest and fluids — not a treatment for the underlying infection."
  },
  {
    id: "fatigue",
    label: "Fatigue / low energy",
    keywords: ["fatigue", "tired", "tiredness", "low energy", "exhausted", "exhaustion"],
    points: ["ST36", "GV20", "CV6", "KD1"],
    note: "Persistent fatigue lasting weeks is worth discussing with a clinician, as it can have many underlying causes."
  },
  {
    id: "sinus-pressure",
    label: "Sinus pressure",
    keywords: ["sinus pressure", "sinus pain", "sinus headache", "sinusitis"],
    points: ["BL2", "LI20", "YINTANG"],
    note: "For mild pressure. Facial pain with high fever or swelling needs medical evaluation."
  },
  {
    id: "eye-strain",
    label: "Eye strain",
    keywords: ["eye strain", "tired eyes", "eye fatigue", "screen fatigue"],
    points: ["TAIYANG", "BL2"],
    note: "Pair with the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds."
  },
  {
    id: "neck-shoulder",
    label: "Neck & shoulder tension",
    keywords: ["neck pain", "shoulder tension", "neck tension", "stiff neck", "shoulder pain"],
    points: ["GB20", "LI4"],
    note: "For everyday tightness. Neck pain after injury, or with numbness down an arm, needs medical evaluation."
  }
];

// Region → human-readable body area, used for the diagram legend.
const REGION_LABELS = {
  hand: "Hand",
  neck: "Neck",
  head: "Head / face",
  crown: "Crown of head",
  forearm: "Forearm",
  elbow: "Elbow",
  abdomen: "Abdomen",
  shin: "Lower leg",
  ankle: "Inner ankle",
  foot: "Top of foot",
  sole: "Sole of foot",
  "knee-back": "Back of knee"
};
