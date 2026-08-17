/*
 * Mock data layer for the Heritage Metadata Uncertainty Dashboard.
 *
 * This is the only file that should change when real uncertainty-detection
 * output is wired in. `DASHBOARD_DATA` describes everything app.js renders.
 * Replace the contents of DASHBOARD_DATA (or call ingestJSONCollection below
 * with the real pipeline output) without touching app.js or styles.css.
 */

const DASHBOARD_DATA = {
  activeCollection: 'photoconsortium',

  meta: {
    photoconsortium: {
      label: 'Photoconsortium',
      recordCount: 4821,
      lastAnalysed: '26 May 2026'
    },
    wellcome: {
      label: 'Wellcome Collection',
      recordCount: 2390,
      lastAnalysed: '14 May 2026'
    }
  },

  perCollection: {
    photoconsortium: {
      severityPct: 70,
      uncertainRecordCount: 3374,
      intrinsicPct: 65,
      extrinsic: { all: 40, user_input: 54, data_conversion: 22 },
      dimensions: {
        spatial:    { all: 78, intrinsic: 45, extrinsic: 33 },
        temporal:   { all: 61, intrinsic: 38, extrinsic: 23 },
        linguistic: { all: 34, intrinsic: 20, extrinsic: 14 }
      },
      barcodeSeed: 11
    },
    wellcome: {
      severityPct: 52,
      uncertainRecordCount: 1243,
      intrinsicPct: 48,
      extrinsic: { all: 33, user_input: 41, data_conversion: 28 },
      dimensions: {
        spatial:    { all: 58, intrinsic: 30, extrinsic: 28 },
        temporal:   { all: 49, intrinsic: 31, extrinsic: 18 },
        linguistic: { all: 27, intrinsic: 15, extrinsic: 12 }
      },
      barcodeSeed: 27
    }
  },

  /* Level 3 is organised by item (record), not by field: each item bundles
     the fields where uncertainty was detected, with its class and severity.
     Browsing happens record-first so a user can ask "what's wrong with
     this item" rather than "which collection-wide field is worst". */
  items: {
    photoconsortium: [
      {
        id: 'rec_001', title: 'Market day, northern provinces, c.1890s',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"somewhere in the northern provinces"', pct: 91, flag: 'Vague regional label — insufficient for geocoding' },
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"c. 1890s"', pct: 70, flag: 'Estimated decade only' },
          { field: 'dc.description', namespace: 'Dublin Core', class: 'linguistic', val: 'name transliterated 2 ways across records', pct: 62, flag: 'Inconsistent transliteration standard' }
        ]
      },
      {
        id: 'rec_002', title: 'View from Galata Tower, Constantinople / Istanbul',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"Constantinople / Istanbul"', pct: 78, flag: 'Conflicting place names across records' },
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"undated"', pct: 95, flag: 'No date evidence in record' }
        ]
      },
      {
        id: 'rec_003', title: 'Sint-Pietersstation building, Leuven (presumed)',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"Leuven (presumed)"', pct: 65, flag: 'Cataloguer approximation noted' },
          { field: 'dc.description', namespace: 'Dublin Core', class: 'linguistic', val: 'spelling varies by record', pct: 58, flag: 'Non-standard orthography' }
        ]
      },
      {
        id: 'rec_004', title: 'Unidentified workshop interior, Belgium',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"Belgium"', pct: 52, flag: 'Country-level only — insufficient precision' },
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"1872 / 1827 conflicting"', pct: 80, flag: 'Conflicting dates across systems' },
          { field: 'dc.creator', namespace: 'Dublin Core', class: 'linguistic', val: '"unknown photographer"', pct: 45, flag: 'No attribution evidence' }
        ]
      },
      {
        id: 'rec_005', title: 'Grand-Place, Bruxelles / Brussels — festive scene',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"Bruxelles / Brussels"', pct: 44, flag: 'Multilingual variant — cross-record inconsistency' },
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"early 20th century"', pct: 60, flag: 'Broad estimate' }
        ]
      },
      {
        id: 'rec_006', title: 'Sint-Baafsplein festival, Ghent, 12 March 1955',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"Ghent, Sint-Baafsplein"', pct: 18, flag: null },
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"1955-03-12"', pct: 8, flag: null },
          { field: 'dc.creator', namespace: 'Dublin Core', class: 'linguistic', val: '"J. Smith"', pct: 10, flag: null }
        ]
      },
      {
        id: 'rec_007', title: '[Untitled] — location and date unknown',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"Unknown location"', pct: 97, flag: 'No spatial data available' },
          { field: 'dc.description', namespace: 'Dublin Core', class: 'linguistic', val: 'diacritics lost in conversion', pct: 71, flag: 'Encoding loss during data conversion' }
        ]
      },
      {
        id: 'rec_008', title: 'Alpine village scene, Northern Italy (approx.)',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"Northern Italy (approx.)"', pct: 83, flag: 'Approximation — original documentation lost' },
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"03/04/1920 (DD/MM or MM/DD?)"', pct: 73, flag: 'Format ambiguous during migration' },
          { field: 'dc.rights', namespace: 'Dublin Core', class: 'mixed', val: '"rights holder unclear"', pct: 38, flag: 'Rights metadata incomplete' }
        ]
      },
      {
        id: 'rec_009', title: 'Portrait study with mixed phonetic annotations',
        fields: [
          { field: 'edm.preview', namespace: 'Europeana Data Model', class: 'spatial', val: '"approx. location from visual clues"', pct: 55, flag: 'Cataloguer guessed from image content' },
          { field: 'dc.description', namespace: 'Dublin Core', class: 'linguistic', val: 'mixed IPA / TUSTEP phonetic notation', pct: 66, flag: 'Inconsistent phonetic standard' }
        ]
      },
      {
        id: 'rec_010', title: 'Studio portrait, J. Smith collection, 1948',
        fields: [
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"1948"', pct: 12, flag: null },
          { field: 'dc.creator', namespace: 'Dublin Core', class: 'linguistic', val: '"studio attributed, name varies by source"', pct: 33, flag: 'Name spelled differently across entries' },
          { field: 'dc.rights', namespace: 'Dublin Core', class: 'mixed', val: '"public domain"', pct: 4, flag: null }
        ]
      }
    ],
    wellcome: [
      {
        id: 'wc_101', title: 'Surgical instruments, origin unspecified, 19th century',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"region unspecified"', pct: 74, flag: 'No place evidence beyond country level' },
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"19th century (est.)"', pct: 71, flag: 'Broad century estimate only' }
        ]
      },
      {
        id: 'wc_102', title: 'Anatomical diagram with batch-geocoded provenance',
        fields: [
          { field: 'edm.preview', namespace: 'Europeana Data Model', class: 'spatial', val: '"coordinates from batch geocoding"', pct: 47, flag: 'Automated geocoding distortion suspected' },
          { field: 'dc.description', namespace: 'Dublin Core', class: 'linguistic', val: 'well-formed catalogue entry', pct: 14, flag: null }
        ]
      },
      {
        id: 'wc_103', title: 'Anatomical plate — attribution disputed, undated',
        fields: [
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"undated, no internal evidence"', pct: 88, flag: 'No date evidence in record' },
          { field: 'dc.creator', namespace: 'Dublin Core', class: 'linguistic', val: '"attribution disputed"', pct: 41, flag: 'Conflicting attribution across sources' }
        ]
      },
      {
        id: 'wc_104', title: 'Specimen label, confirmed studio address collection',
        fields: [
          { field: 'edm.place', namespace: 'Europeana Data Model', class: 'spatial', val: '"confirmed studio address"', pct: 6, flag: null },
          { field: 'dc.rights', namespace: 'Dublin Core', class: 'mixed', val: '"public domain"', pct: 4, flag: null }
        ]
      },
      {
        id: 'wc_105', title: 'Microscopy study with transliteration discrepancy, 1903',
        fields: [
          { field: 'dc.description', namespace: 'Dublin Core', class: 'linguistic', val: 'transliteration inconsistent with catalogue standard', pct: 58, flag: 'Non-standard transliteration' },
          { field: 'dc.date', namespace: 'Dublin Core', class: 'temporal', val: '"1903"', pct: 9, flag: null }
        ]
      }
    ]
  }
};

/*
 * Real uncertainty-detection pipeline for uploaded JSON metadata.
 *
 * Each record is a flat object of field -> value. Known field names are
 * mapped to a taxonomy dimension (spatial / temporal / linguistic / mixed)
 * below; unrecognised fields are ignored rather than guessed at. Every
 * recognised field is run through a small battery of heuristics for its
 * dimension, each heuristic contributing a severity (0-100) and a human
 * flag — the strongest match wins, mirroring how the rest of the app
 * treats "worst case" as the signal that matters.
 *
 * This is a heuristic stand-in for a real classifier — tune the regexes
 * and field map below, or replace runHeuristics() entirely, without
 * touching app.js or styles.css.
 */

/* Fields taken from EDM fields column of uncertainty_flagging_taxonomy_v4.xlsx.
   Temporal  : dcDate, dctermsCreated, dcDescription
   Spatial   : dcCoverage, dctermsProvenance, dcDescription, edmCountry
   Linguistic: dcDescription, dcTitle, dcSubject, dcType
   Systemic  : dcCreator, dcType  (EXT - USER IN - MISS)          */
const FIELD_DIMENSION_MAP = {
  /* spatial */
  edm_place:          { class: 'spatial',    namespace: 'Europeana Data Model' },
  edm_spatial:        { class: 'spatial',    namespace: 'Europeana Data Model' },
  edm_country:        { class: 'spatial',    namespace: 'Europeana Data Model' },
  dc_coverage:        { class: 'spatial',    namespace: 'Dublin Core' },
  dcterms_spatial:    { class: 'spatial',    namespace: 'Dublin Core Terms' },
  dcterms_provenance: { class: 'spatial',    namespace: 'Dublin Core Terms' },
  /* temporal */
  dc_date:            { class: 'temporal',   namespace: 'Dublin Core' },
  dcterms_created:    { class: 'temporal',   namespace: 'Dublin Core Terms' },
  dcterms_issued:     { class: 'temporal',   namespace: 'Dublin Core Terms' },
  dc_created:         { class: 'temporal',   namespace: 'Dublin Core' },
  date:               { class: 'temporal',   namespace: 'Generic' },
  temporal_coverage:  { class: 'temporal',   namespace: 'schema.org' },
  /* linguistic */
  dc_description:     { class: 'linguistic', namespace: 'Dublin Core' },
  dc_title:           { class: 'linguistic', namespace: 'Dublin Core' },
  dc_creator:         { class: 'linguistic', namespace: 'Dublin Core' },
  dc_subject:         { class: 'linguistic', namespace: 'Dublin Core' },
  dc_type:            { class: 'linguistic', namespace: 'Dublin Core' },
  description:        { class: 'linguistic', namespace: 'Generic' },
  title:              { class: 'linguistic', namespace: 'Generic' },
  creator:            { class: 'linguistic', namespace: 'Generic' },
  name:               { class: 'linguistic', namespace: 'schema.org' },
  keywords:           { class: 'linguistic', namespace: 'schema.org' },
  /* rights / provenance */
  dc_rights:          { class: 'mixed',      namespace: 'Dublin Core' },
  rights:             { class: 'mixed',      namespace: 'Generic' },
};

function normalizeFieldName(name) {
  return String(name)
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2') /* dcCoverage -> dc_Coverage */
    .toLowerCase()
    .replace(/[.:]/g, '_');
}

function valueToText(value) {
  if (value === null || value === undefined) return '';
  /* ';' marks "this was naturally a multi-value list" (e.g. dc:subject
     repeating many legitimate keywords) — kept distinct from '/', which
     the detectors below treat as a possible conflicting-variant signal */
  if (Array.isArray(value)) return value.map(valueToText).join('; ');
  return String(value).trim();
}

/* Each detector returns hits of { pct, flag, type, issueType, ruleCode, triggerTerms }.
   `type` is one of: intrinsic, extrinsic_user_input, extrinsic_data_conversion,
   extrinsic_data_record — matching the four-way taxonomy exactly.
   `ruleCode` is the Code column value from uncertainty_flagging_taxonomy_v4.xlsx. */
function matchAll(text, pattern) {
  const matches = [];
  let m;
  const re = new RegExp(pattern.source || pattern, (pattern.flags || '') + (pattern.flags && pattern.flags.includes('g') ? '' : 'g'));
  while ((m = re.exec(text)) !== null) matches.push(m[0]);
  return matches;
}

/* shared across dimensions: catches control-character escape sequences that
   leak through when CRLF/Excel exports aren't decoded back to real
   characters (e.g. "_x000D_" for \r) — a classic Data Conversion artifact */
function hasEncodingArtifact(text) {
  return /_x[0-9A-Fa-f]{4}_|�/.test(text);
}

/* ── Taxonomy-aligned term lists ────────────────────────────────────────────
   Taxonomy source: uncertainty_flagging_taxonomy_v4.xlsx
   Intrinsic / Linguistic / Contested — bias, subjective, or outdated
   interpretation introduced by the original recorder. */
const CONTENTIOUS_TERMS = [
  'primitive', 'savage', 'tribal', 'exotic', 'oriental', 'uncivilized',
  'gypsy', 'gipsy', 'gypsies', 'gipsies',
  'pygmy', 'pygmies', 'bushman', 'bushmen', 'hottentot', 'eskimo',
  'negro', 'negress', 'mulatto', 'half-breed', 'half-caste',
  'native', 'natives', 'specimen'
];

/* Intrinsic / Linguistic / Incomplete — generic or aggregated community /
   practice label used in place of the specific self-designated term.
   Applied to subject, creator, and description fields only. */
const GENERIC_AGGREGATED_TERMS = [
  'indigenous peoples?', 'aboriginal peoples?', 'ethnic minority', 'ethnic minorities',
  'folk peoples?', 'tribespeople', 'peasants?', 'natives?', 'primitive peoples?',
  'local community', 'local communities', 'rural communities'
];

/* Ethnonym consistency groups — terminology shifts over time.
   Any record in a collection that uses ANY form from a group is flagged
   for cross-collection inconsistency. */
const ETHNONYM_CONSISTENCY_GROUPS = [
  {
    preferred: ['romani', 'roma', 'romany'],
    outdated:  ['gypsy', 'gipsy', 'gypsies', 'gipsies']
  }
];

/* ── Temporal detector ──────────────────────────────────────────────────────
   Maps to taxonomy rows:
     Intrinsic / Temporal / Missing      → empty field, "undated"
     Intrinsic / Temporal / Incomplete   → vague period, decade, century
     Extrinsic / User input / Incomplete → cataloguer guess / assumption
     Extrinsic / User input / Inconsistent → multiple dates within same record
     Extrinsic / Data conversion / Incomplete → two-digit year, ambiguous format */
function detectTemporal(text) {
  const hits = [];

  /* INT - TEMP - MISS : Intrinsic / Temporal / Missing */
  if (!text) {
    hits.push({ pct: 95, flag: 'Temporal field absent — no date evidence in record', type: 'intrinsic', issueType: 'Missing', ruleCode: 'INT - TEMP - MISS', triggerTerms: [] });
    return hits;
  }
  const undatedM = matchAll(text, /\bundated\b|\bunknown date\b/i);
  if (undatedM.length) hits.push({ pct: 90, flag: 'No date evidence in record', type: 'intrinsic', issueType: 'Missing', ruleCode: 'INT - TEMP - MISS', triggerTerms: undatedM });

  /* INT - TEMP - INCOMP : Intrinsic / Temporal / Incomplete — approximate or era-level dates
     Taxonomy examples: ca. 1950, 20th century, early, late, est., between the wars */
  const vagueM = matchAll(text, /\bc\.?\s*\d|\bcirca\b|\bearly\b|\blate\b|\bmid-?\b|\best\.?\b|\bestimated\b|\bcentury\b|\bbetween the wars\b|\binterwar period\b/i);
  if (vagueM.length) hits.push({ pct: 70, flag: 'Approximate or era-level date — no precise year recoverable', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - TEMP - INCOMP', triggerTerms: vagueM });

  /* INT - TEMP - INCOMP : decade notation (30s, 1930s, thirties …) */
  const decadeM = matchAll(text, /\b\d{2,4}'?s\b|\btwenties\b|\bthirties\b|\bforties\b|\bfifties\b|\bsixties\b|\bseventies\b|\beighties\b|\bnineties\b/i);
  if (decadeM.length && !vagueM.length) hits.push({ pct: 65, flag: 'Decade-level date only — no specific year given', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - TEMP - INCOMP', triggerTerms: decadeM });

  /* INT - TEMP - INCOMP : century in words (twentieth, nineteenth …) */
  const centuryM = matchAll(text, /\btwentieth\b|\bnineteenth\b|\beighteenth\b|\bseventeenth\b|\bsixteenth\b|\bfifteenth\b/i);
  if (centuryM.length) hits.push({ pct: 70, flag: 'Century-level date in words — no year or decade specified', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - TEMP - INCOMP', triggerTerms: centuryM });

  /* EXT - USER IN - TEMP - INCOM : Extrinsic / User input / Temporal / Incomplete — cataloguer guessing */
  const guessM = matchAll(text, /\bguess\b|\bassume\b|\bassum\b|\babbrev\b|\bprobably\b|\bperhaps\b|\bpossibly\b|\bmaybe\b/i);
  if (guessM.length) hits.push({ pct: 65, flag: 'Cataloguer-introduced approximation or assumption in date', type: 'extrinsic_user_input', issueType: 'Incomplete', ruleCode: 'EXT - USER IN - TEMP - INCOM', triggerTerms: guessM });

  /* EXT - USER IN - TEMP - INCONS : Extrinsic / User input / Temporal / Inconsistent — multiple date values */
  const conflictM = matchAll(text, /\b\d{3,4}\b\s*[\/;]\s*\b\d{3,4}\b/);
  if (conflictM.length) hits.push({ pct: 80, flag: 'Multiple conflicting date values within the same record', type: 'extrinsic_user_input', issueType: 'Inconsistent', ruleCode: 'EXT - USER IN - TEMP - INCONS', triggerTerms: conflictM });

  /* EXT - DATAC - TEMP - INCOM : Extrinsic / Data conversion / Temporal / Incomplete — precision lost */
  if (/^\d{2}$/.test(text)) hits.push({ pct: 75, flag: 'Two-digit year — century ambiguous after conversion', type: 'extrinsic_data_conversion', issueType: 'Incomplete', ruleCode: 'EXT - DATAC - TEMP - INCOM', triggerTerms: [text] });
  if (/^\d{1,2}\/\d{1,2}\/\d{2}$/.test(text)) hits.push({ pct: 70, flag: 'Ambiguous date format after conversion — DD/MM vs MM/DD order unclear', type: 'extrinsic_data_conversion', issueType: 'Inconsistent', ruleCode: 'EXT - DATAC - TEMP - INCOM', triggerTerms: [text] });

  /* Well-formed ISO date — low uncertainty, not flagged */
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) hits.push({ pct: 5, flag: null, type: 'intrinsic', issueType: null, ruleCode: null, triggerTerms: [] });
  return hits;
}

/* ── EDTF temporal detector ─────────────────────────────────────────────── */
function detectEdtfTemporal(text) {
  const hits = [];
  if (!text) {
    hits.push({ pct: 95, flag: 'Temporal field absent — no date evidence in record', type: 'intrinsic', issueType: 'Missing', ruleCode: 'INT - TEMP - MISS', triggerTerms: [] });
    return hits;
  }
  if (/~/.test(text)) hits.push({ pct: 60, flag: 'Date marked approximate in source record (EDTF "~")', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - TEMP - INCOMP', triggerTerms: ['~'] });
  if (/\?/.test(text)) hits.push({ pct: 65, flag: 'Date marked uncertain in source record (EDTF "?")', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - TEMP - INCOMP', triggerTerms: ['?'] });
  if (/^\d{3,4}~?\/\d{3,4}~?$/.test(text)) hits.push({ pct: 55, flag: 'Date given only as a range — no precise year', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - TEMP - INCOMP', triggerTerms: ['/'] });
  if (/^\d{2}$/.test(text)) hits.push({ pct: 75, flag: 'Two-digit year — century ambiguous after conversion', type: 'extrinsic_data_conversion', issueType: 'Incomplete', ruleCode: 'EXT - DATAC - TEMP - INCOM', triggerTerms: [text] });
  return hits;
}

/* ── Spatial detector ───────────────────────────────────────────────────────
   Maps to taxonomy rows:
     Intrinsic / Spatial / Missing      → empty field, "unknown location"
     Intrinsic / Spatial / Incomplete   → country/region only, vague reference
     Extrinsic / User input / Incomplete   → cataloguer approximation / guess
     Extrinsic / User input / Inconsistent → multiple place variants in same record
     Extrinsic / Data conversion / Incomplete → geocoding artifact, encoding */
function detectSpatial(text) {
  const hits = [];

  /* INT - SP - MISS : Intrinsic / Spatial / Missing */
  if (!text) {
    hits.push({ pct: 95, flag: 'Spatial field absent — no location data in record', type: 'intrinsic', issueType: 'Missing', ruleCode: 'INT - SP - MISS', triggerTerms: [] });
    return hits;
  }
  const unknownM = matchAll(text, /\bunknown\b|\bunspecified\b/i);
  if (unknownM.length) hits.push({ pct: 85, flag: 'No location data available', type: 'intrinsic', issueType: 'Missing', ruleCode: 'INT - SP - MISS', triggerTerms: unknownM });

  /* INT - SP - INCOMP : Intrinsic / Spatial / Incomplete — vague regional reference */
  const vagueM = matchAll(text, /\bsomewhere\b|\bregion\b/i);
  if (vagueM.length) hits.push({ pct: 80, flag: 'Vague spatial reference — insufficient for geocoding or research', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - SP - INCOMP', triggerTerms: vagueM });

  /* INT - SP - INCOMP : country or broad region only, no city
     Taxonomy: "only country/place known, only state, no city" */
  if (!vagueM.length && !/[,]/.test(text) && !/\d/.test(text) && text.split(/\s+/).length <= 3) {
    hits.push({ pct: 50, flag: 'Country or broad region only — no city or specific locality given', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - SP - INCOMP', triggerTerms: [] });
  }

  /* EXT - USER IN - SPA - INCOM : Extrinsic / User input / Spatial / Incomplete — cataloguer approximation */
  const approxM = matchAll(text, /\bpresumed\b|\bapprox\b|approximate|\bguess\b|\?/i);
  if (approxM.length) hits.push({ pct: 65, flag: 'Cataloguer approximation — location assigned from visual clues or assumption, not documentation', type: 'extrinsic_user_input', issueType: 'Incomplete', ruleCode: 'EXT - USER IN - SPA - INCOM', triggerTerms: approxM });

  /* EXT - USER IN - SPA - INCONS : Extrinsic / User input / Spatial / Inconsistent — multiple place variants */
  if (/\s\/\s/.test(text)) hits.push({ pct: 70, flag: 'Multiple place name variants within same record', type: 'extrinsic_user_input', issueType: 'Inconsistent', ruleCode: 'EXT - USER IN - SPA - INCONS', triggerTerms: [' / '] });

  /* EXT - DATAC - SPA - INCOM : Extrinsic / Data conversion / Spatial — geocoding artifact */
  const geocodM = matchAll(text, /coordinates|geocod/i);
  if (geocodM.length) hits.push({ pct: 47, flag: 'Automated geocoding distortion suspected — coordinate precision may not reflect original source', type: 'extrinsic_data_conversion', issueType: 'Incomplete', ruleCode: 'EXT - DATAC - SPA - INCOM', triggerTerms: geocodM });

  /* EXT - DATAC - SPA - INCOM : encoding artifact */
  if (hasEncodingArtifact(text)) hits.push({ pct: 80, flag: 'Encoding artifact leaked into value during schema conversion', type: 'extrinsic_data_conversion', issueType: 'Incomplete', ruleCode: 'EXT - DATAC - SPA - INCOM', triggerTerms: matchAll(text, /_x[0-9A-Fa-f]{4}_/) });

  return hits;
}

/* ── Linguistic detector ────────────────────────────────────────────────────
   Maps to taxonomy rows:
     Intrinsic / Linguistic / Missing    → empty or near-empty, unattributed
     Intrinsic / Linguistic / Incomplete → generic/aggregated community label
     Intrinsic / Linguistic / Contested  → bias, outdated, or subjective term
     Extrinsic / User input / Incomplete   → truncated/abbreviated by cataloguer
     Extrinsic / User input / Inconsistent → multiple name variants in same record, mixed scripts
     Extrinsic / Data conversion / Incomplete → encoding loss, multi-lang collapsed */
function detectLinguistic(text, fieldKey) {
  const hits = [];

  /* INT - LING - MISS : Intrinsic / Linguistic / Missing */
  if (!text || text.length < 3) {
    hits.push({ pct: 85, flag: 'Linguistic field absent or near-empty', type: 'intrinsic', issueType: 'Missing', ruleCode: 'INT - LING - MISS', triggerTerms: [] });
    return hits;
  }

  /* INT - LING - MISS : unattributed creator or subject */
  const unattribM = matchAll(text, /\bunknown\b|\bunattributed\b|\banonymous\b|\bunidentified\b/i);
  if (unattribM.length) hits.push({ pct: 60, flag: 'Creator or subject identity unrecoverable — no attribution evidence in record', type: 'intrinsic', issueType: 'Missing', ruleCode: 'INT - LING - MISS', triggerTerms: unattribM });

  /* INT - LING - INCOMP : generic or aggregated community / practice label */
  const genericPattern = new RegExp('\\b(' + GENERIC_AGGREGATED_TERMS.join('|') + ')\\b', 'i');
  const genericM = matchAll(text, genericPattern);
  if (genericM.length) hits.push({ pct: 60, flag: 'Generic or aggregated community label — specific identity of subject not recoverable from record alone', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - LING - INCOMP', triggerTerms: genericM });

  /* INT - LING - CONT : Intrinsic / Linguistic / Contested — bias, subjective, or outdated terminology */
  const contentiousMatch = CONTENTIOUS_TERMS.find((term) => new RegExp('\\b' + term + '\\b', 'i').test(text));
  if (contentiousMatch) {
    hits.push({ pct: 70, flag: 'Contains contested or outdated terminology ("' + contentiousMatch + '") — review against current cataloguing and decolonisation guidelines', type: 'intrinsic', issueType: 'Contested', ruleCode: 'INT - LING - CONT', triggerTerms: matchAll(text, new RegExp('\\b' + contentiousMatch + '\\b', 'i')) });
  }

  /* EXT - USER IN - LING - INCOM : truncated by cataloguer */
  if (fieldKey === 'dc_title' || fieldKey === 'title') {
    if (/[-–—]\s*$|\.\.\.\s*$/.test(text)) hits.push({ pct: 55, flag: 'Title appears truncated — value cut during cataloguing or extraction, not because information was unknown', type: 'extrinsic_user_input', issueType: 'Incomplete', ruleCode: 'EXT - USER IN - LING - INCOM', triggerTerms: [] });
  }

  /* EXT - USER IN - LING - INCONS : multiple name variants within same record */
  if (fieldKey !== 'dc_creator' && fieldKey !== 'creator' && /\s\/\s/.test(text)) {
    hits.push({ pct: 60, flag: 'Multiple variant spellings or names within same record — same entity referenced inconsistently', type: 'extrinsic_user_input', issueType: 'Inconsistent', ruleCode: 'EXT - USER IN - LING - INCONS', triggerTerms: [' / '] });
  }

  /* EXT - USER IN - LING - INCONS : mixed scripts (diacritics / transliteration) */
  if (/[A-Za-z]/.test(text) && /[Ͱ-ϿЀ-ӿ֐-׿؀-ۿ一-鿿]/.test(text)) {
    hits.push({ pct: 55, flag: 'Mixed scripts detected — inconsistent transliteration or encoding standard across catalogue entries', type: 'extrinsic_user_input', issueType: 'Inconsistent', ruleCode: 'EXT - USER IN - LING - INCONS', triggerTerms: [] });
  }

  /* EXT - DATAC - LING - INCOM : encoding loss / multi-language content collapsed during conversion */
  if (hasEncodingArtifact(text)) hits.push({ pct: 85, flag: 'Encoding artifact — character data lost or corrupted during schema conversion', type: 'extrinsic_data_conversion', issueType: 'Incomplete', ruleCode: 'EXT - DATAC - LING - INCOM', triggerTerms: matchAll(text, /_x[0-9A-Fa-f]{4}_/) });

  return hits;
}

/* ── Mixed (rights / provenance) detector ───────────────────────────────── */
function detectMixed(text) {
  const hits = [];
  if (!text) {
    hits.push({ pct: 70, flag: 'Rights or provenance field absent', type: 'intrinsic', issueType: 'Missing', ruleCode: 'INT - MIX - MISS', triggerTerms: [] });
    return hits;
  }
  const unclearM = matchAll(text, /\bunclear\b|\bunknown\b|\btbd\b|\bdisputed\b/i);
  if (unclearM.length) hits.push({ pct: 50, flag: 'Rights or attribution status unclear', type: 'intrinsic', issueType: 'Incomplete', ruleCode: 'INT - MIX - INCOMP', triggerTerms: unclearM });
  return hits;
}

const DETECTORS = { spatial: detectSpatial, temporal: detectTemporal, linguistic: detectLinguistic, mixed: detectMixed };

/* dc:coverage is spec-ambiguous in Dublin Core — it can legitimately hold
   either spatial or temporal coverage. If the field maps to spatial but
   the value reads as a date, treat it as temporal instead of misreading
   real dates as place names. */
function resolveDimension(normalizedKey, mapping, text) {
  if (normalizedKey === 'dc_coverage' && /^\d{1,2}\/\d{1,2}\/\d{2,4}$|^\d{4}/.test(text)) {
    return { class: 'temporal', namespace: mapping.namespace };
  }
  return mapping;
}

function classifyRecordFields(record) {
  const fields = [];
  Object.keys(record).forEach((rawKey) => {
    const normalizedKey = normalizeFieldName(rawKey);
    const baseMapping = FIELD_DIMENSION_MAP[normalizedKey];
    if (!baseMapping) return;
    const text = valueToText(record[rawKey]);
    const mapping = resolveDimension(normalizedKey, baseMapping, text);
    const hits = normalizedKey === 'temporal_coverage' ? detectEdtfTemporal(text) : DETECTORS[mapping.class](text, normalizedKey);
    if (hits.length === 0) return;
    const worst = hits.reduce((a, b) => (b.pct > a.pct ? b : a));
    if (worst.pct < 15) return;
    fields.push({
      field: rawKey,
      namespace: mapping.namespace,
      class: mapping.class,
      val: text ? '"' + text + '"' : '(empty)',
      pct: worst.pct,
      flag: worst.flag,
      issueType: worst.issueType || null,
      ruleCode: worst.ruleCode || null,
      uncertaintyType: worst.type,
      triggerTerms: worst.triggerTerms || []
    });
  });
  return fields;
}

function recordId(record, index) {
  return valueToText(record.id || record['dc:identifier'] || record['dc.identifier'] || record.identifier) || ('rec_' + String(index + 1).padStart(3, '0'));
}

function pickTitle(record) {
  const raw = record.dcTitle || record['dc:title'] || record['dcterms:title'] ||
              record.title || record.name || record.label || '';
  return valueToText(raw).split(';')[0].trim().substring(0, 160) || '';
}

function pickThumbnail(rawEntry, flatRecord) {
  let url = '';
  if (rawEntry) {
    const obj = rawEntry.object || rawEntry;
    /* Europeana Record API: thumbnail lives in europeanaAggregation, not on obj directly */
    const ea = obj.europeanaAggregation;
    if (ea && ea.edmPreview) url = Array.isArray(ea.edmPreview) ? ea.edmPreview[0] : ea.edmPreview;
    /* Europeana Search API: edmPreview may be top-level on the item */
    if (!url && Array.isArray(obj.edmPreview) && obj.edmPreview[0]) url = obj.edmPreview[0];
    if (!url && typeof obj.edmPreview === 'string' && obj.edmPreview) url = obj.edmPreview;
    /* Provider aggregation: use edmIsShownBy (direct image) as secondary fallback */
    if (!url) {
      const aggs = Array.isArray(obj.aggregations) ? obj.aggregations : [];
      for (let i = 0; i < aggs.length; i++) {
        const v = aggs[i].edmIsShownBy;
        if (v) { url = Array.isArray(v) ? v[0] : v; break; }
      }
    }
    /* Elasticsearch / JSON-LD bulk export */
    if (!url && rawEntry._source) {
      url = pickJsonLdValue(rawEntry._source.image || rawEntry._source.thumbnail || rawEntry._source.edmPreview || '');
    }
  }
  /* Generic flat JSON fallback */
  if (!url) url = valueToText(flatRecord.edmPreview || flatRecord.image || flatRecord.thumbnail || '');
  /* Europeana thumbnail API serves images at /url.jpg, not /url.json */
  if (url) url = url.replace('/thumbnail/v2/url.json?', '/thumbnail/v2/url.jpg?');
  return url;
}

function pickLinks(rawEntry) {
  const links = {};
  if (!rawEntry) return links;
  const obj = rawEntry.object || rawEntry;
  const aggs = Array.isArray(obj.aggregations) ? obj.aggregations : [];
  for (let i = 0; i < aggs.length; i++) {
    const at = aggs[i].edmIsShownAt;
    if (at) { links.providerPage = Array.isArray(at) ? at[0] : at; break; }
  }
  const ea = obj.europeanaAggregation;
  if (ea && ea.edmLandingPage) links.europeanaPage = ea.edmLandingPage;
  return links;
}

/*
 * Adapter for the raw Europeana Record API response shape: an array of
 * { object: { proxies: [...], aggregations: [...] } } wrappers, where
 * every metadata value is localized as { def: [...] } / { en: [...] }
 * rather than a plain string. Detects that shape and flattens it into
 * the plain field -> value records the classifier expects, picking the
 * provider proxy (the institution's own submitted values, not
 * Europeana's normalised copy) as the source of truth.
 */
const EUROPEANA_PROXY_STRUCTURAL_KEYS = ['about', 'proxyIn', 'proxyFor', 'edmType', 'europeanaProxy', 'lineage'];

function isEuropeanaApiShape(rawList) {
  const first = rawList[0];
  return !!(first && typeof first === 'object' && first.object && typeof first.object === 'object');
}

function pickLocalizedValue(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (Array.isArray(value)) return value.map(pickLocalizedValue).filter(Boolean).join('; ');
  if (typeof value === 'object') {
    const langKeys = Object.keys(value);
    if (langKeys.length === 0) return '';
    const preferred = langKeys.includes('en') ? 'en' : (langKeys.includes('def') ? 'def' : langKeys[0]);
    return pickLocalizedValue(value[preferred]);
  }
  return String(value);
}

function flattenEuropeanaEntry(entry, index) {
  const obj = entry.object || entry;
  const proxies = Array.isArray(obj.proxies) ? obj.proxies : [];
  /* a record can have more than one provider-level proxy (e.g. an
     aggregator hop plus the original institution's proxy) — merge every
     proxy that isn't Europeana's own normalised copy, rather than
     picking just the first match and silently dropping the rest */
  const providerProxies = proxies.filter((p) => p.europeanaProxy !== true);
  const sourceProxies = providerProxies.length ? providerProxies : (proxies.length ? [proxies[0]] : [obj]);
  const flat = {};
  sourceProxies.forEach((proxy) => {
    Object.keys(proxy).forEach((key) => {
      if (EUROPEANA_PROXY_STRUCTURAL_KEYS.indexOf(key) !== -1) return;
      const v = pickLocalizedValue(proxy[key]);
      if (v) flat[key] = v;
    });
  });
  flat.id = flat.dcIdentifier || obj.about || ('rec_' + String(index + 1).padStart(3, '0'));
  return flat;
}

/*
 * Adapter for Elasticsearch-style bulk exports of schema.org/JSON-LD
 * records: an array of { _index, _id, _source } rows, where _source is
 * the actual record and every value is either a JSON-LD literal node
 * ({ "@value": "...", "@language": "..." }) or a nested typed node
 * ({ "@type": "Person", "name": "..." }) rather than a plain string.
 */
function isElasticsearchJsonLdShape(rawList) {
  const first = rawList[0];
  return !!(first && typeof first === 'object' && first._source && typeof first._source === 'object');
}

function pickJsonLdValue(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (Array.isArray(value)) return value.map(pickJsonLdValue).filter(Boolean).join('; ');
  if (typeof value === 'object') {
    if ('@value' in value) return pickJsonLdValue(value['@value']);
    if ('name' in value) return pickJsonLdValue(value.name);
    return '';
  }
  return String(value);
}

function flattenElasticsearchJsonLdEntry(entry, index) {
  const src = entry._source || entry;
  const flat = {};
  Object.keys(src).forEach((key) => {
    const v = pickJsonLdValue(src[key]);
    if (v) flat[key] = v;
  });
  flat.id = pickJsonLdValue(src['@id']) || entry._id || ('rec_' + String(index + 1).padStart(3, '0'));
  return flat;
}

function aggregateCollectionStats(allRecords) {
  const uncertain = allRecords.filter((r) => r.fields.length > 0);
  const flaggedFields = allRecords.flatMap((r) => r.fields);
  const recordScores = allRecords.map((r) => (r.fields.length ? Math.round(r.fields.reduce((s, f) => s + f.pct, 0) / r.fields.length) : 0));
  const severityPct = recordScores.length ? Math.round(recordScores.reduce((a, b) => a + b, 0) / recordScores.length) : 0;
  const uncertainRecordCount = uncertain.length;

  /* Gauge percentages: % of uncertain records that carry at least one flag of
     that type — consistent with dimStats() and with the gauge label text. */
  const pctR = (fn) => (uncertainRecordCount ? Math.round((uncertain.filter(fn).length / uncertainRecordCount) * 100) : 0);

  return {
    severityPct,
    uncertainRecordCount,
    intrinsicPct: pctR((r) => r.fields.some((f) => f.uncertaintyType === 'intrinsic')),
    extrinsic: {
      all:             pctR((r) => r.fields.some((f) => f.uncertaintyType && f.uncertaintyType.startsWith('extrinsic'))),
      user_input:      pctR((r) => r.fields.some((f) => f.uncertaintyType === 'extrinsic_user_input')),
      data_conversion: pctR((r) => r.fields.some((f) => f.uncertaintyType === 'extrinsic_data_conversion')),
    },
    dimensions: {
      spatial:    dimStats(allRecords, 'spatial'),
      temporal:   dimStats(allRecords, 'temporal'),
      linguistic: dimStats(allRecords, 'linguistic')
    },
    barcodeSeed: 1
  };
}

/* % of uncertain records (records with ≥1 flagged field) that carry at least
   one flag of the given class, broken down by uncertainty type */
function dimStats(allRecords, cls) {
  const uncertain = allRecords.filter((r) => r.fields.length > 0);
  const total = uncertain.length;
  if (total === 0) return { all: 0, intrinsic: 0, extrinsic: 0 };
  const p = (n) => Math.round((n / total) * 100);
  return {
    all:       p(uncertain.filter((r) => r.fields.some((f) => f.class === cls)).length),
    intrinsic: p(uncertain.filter((r) => r.fields.some((f) => f.class === cls && f.uncertaintyType === 'intrinsic')).length),
    extrinsic: p(uncertain.filter((r) => r.fields.some((f) => f.class === cls && f.uncertaintyType && f.uncertaintyType.startsWith('extrinsic'))).length)
  };
}

/* After per-record classification, scan all linguistic text fields across the
   whole collection for ethnonym synonym-group inconsistency. If multiple forms
   from the same group coexist (e.g. "Romani" in some records, "Gypsy" in
   others), every record that contains any of the group's terms is flagged —
   even those using the preferred form, because a researcher searching for one
   term will silently miss records catalogued under another. */
function applyTerminologyConsistencyFlags(allRecords, flatList) {
  const LINGUISTIC_NORMALIZED_KEYS = new Set(
    Object.entries(FIELD_DIMENSION_MAP)
      .filter(([, v]) => v.class === 'linguistic')
      .map(([k]) => k)
  );

  ETHNONYM_CONSISTENCY_GROUPS.forEach(function(group) {
    var allTerms = group.preferred.concat(group.outdated);

    /* Which terms from this group actually appear in linguistic text across all records */
    var foundTerms = new Set();
    flatList.forEach(function(record) {
      Object.keys(record).forEach(function(rawKey) {
        var nk = normalizeFieldName(rawKey);
        if (!LINGUISTIC_NORMALIZED_KEYS.has(nk)) return;
        var text = valueToText(record[rawKey]);
        if (!text || text.startsWith('http')) return;
        allTerms.forEach(function(term) {
          if (new RegExp('\\b' + term + '\\b', 'i').test(text)) foundTerms.add(term);
        });
      });
    });

    if (foundTerms.size < 2) return; /* only one variant present — no inconsistency */

    var foundPreferred = group.preferred.filter(function(t) { return foundTerms.has(t); });
    var foundOutdated  = group.outdated.filter(function(t)  { return foundTerms.has(t); });

    var cap = function(s) { return s.charAt(0).toUpperCase() + s.slice(1); };
    var flagMsg = foundOutdated.length > 0
      ? 'Terminology inconsistency across collection — "' +
        foundPreferred.map(cap).join('"/"') + '" (current) and "' +
        foundOutdated.map(cap).join('"/"') + '" (outdated) used for the same community: standardise against current cataloguing guidelines'
      : 'Community name varies across collection (' +
        Array.from(foundTerms).map(cap).join(', ') +
        ') — consider standardising to one form';

    var groupPattern = new RegExp('\\b(' + allTerms.join('|') + ')\\b', 'i');

    flatList.forEach(function(flatRecord, i) {
      /* Find any linguistic text field in this record that contains a group term */
      var affected = [];
      Object.keys(flatRecord).forEach(function(rawKey) {
        var nk = normalizeFieldName(rawKey);
        if (!LINGUISTIC_NORMALIZED_KEYS.has(nk)) return;
        var text = valueToText(flatRecord[rawKey]);
        if (!text || text.startsWith('http')) return;
        if (groupPattern.test(text)) affected.push({ rawKey: rawKey, nk: nk, text: text });
      });
      if (affected.length === 0) return;

      var record = allRecords[i];
      affected.forEach(function(af) {
        /* Collect whichever group terms actually appear in this specific field value */
        var fieldTerms = allTerms.filter(function(t) {
          return new RegExp('\\b' + t + '\\b', 'i').test(af.text);
        });
        var existing = record.fields.find(function(f) { return f.field === af.rawKey; });
        if (existing) {
          if (existing.pct < 65) {
            existing.pct = 65;
            existing.flag = flagMsg;
            existing.issueType = 'Inconsistent';
            existing.ruleCode = 'EXT - USER IN - LING - INCONS';
            existing.uncertaintyType = 'extrinsic_data_record';
            existing.triggerTerms = fieldTerms;
          }
        } else {
          var mapping = FIELD_DIMENSION_MAP[af.nk] || { namespace: 'Dublin Core' };
          record.fields.push({
            field: af.rawKey,
            namespace: mapping.namespace,
            class: 'linguistic',
            val: '"' + af.text + '"',
            pct: 65,
            flag: flagMsg,
            issueType: 'Inconsistent',
            ruleCode: 'EXT - USER IN - LING - INCONS',
            uncertaintyType: 'extrinsic_data_record',
            triggerTerms: fieldTerms
          });
        }
      });
    });
  });
}

/*
 * Entry point for the upload flow: takes parsed JSON (an array of flat
 * records, or { records: [...] } / { items: [...] } / { data: [...] }),
 * classifies every recognised field, and registers the result as a new
 * collection in DASHBOARD_DATA. Returns the new collection's id.
 */
function ingestJSONCollection(jsonRecords, label) {
  const rawList = Array.isArray(jsonRecords)
    ? jsonRecords
    : jsonRecords.records || jsonRecords.items || jsonRecords.data;

  if (!Array.isArray(rawList) || rawList.length === 0) {
    throw new Error('Expected a JSON array of records (or { records: [...] }) — got something else.');
  }
  if (typeof rawList[0] !== 'object' || rawList[0] === null || Array.isArray(rawList[0])) {
    throw new Error('Each record should be a flat object of field name -> value.');
  }

  const flatList = isEuropeanaApiShape(rawList)
    ? rawList.map(flattenEuropeanaEntry)
    : isElasticsearchJsonLdShape(rawList)
      ? rawList.map(flattenElasticsearchJsonLdEntry)
      : rawList;

  const allRecords = flatList.map((record, i) => ({
    id: recordId(record, i),
    title: pickTitle(record),
    thumbnail: pickThumbnail(rawList[i], record),
    links: pickLinks(rawList[i]),
    raw: record,
    fields: classifyRecordFields(record)
  }));

  applyTerminologyConsistencyFlags(allRecords, flatList);

  const id = 'uploaded';
  DASHBOARD_DATA.meta[id] = {
    label: label || 'Uploaded collection',
    recordCount: allRecords.length,
    lastAnalysed: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  };
  DASHBOARD_DATA.perCollection[id] = aggregateCollectionStats(allRecords);
  DASHBOARD_DATA.allRecords = DASHBOARD_DATA.allRecords || {};
  DASHBOARD_DATA.allRecords[id] = allRecords;
  DASHBOARD_DATA.items[id] = allRecords.filter((r) => r.fields.length > 0);

  return id;
}
