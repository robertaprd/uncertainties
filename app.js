(function () {
  let activeCollection = DASHBOARD_DATA.activeCollection;
  let extrinsicFilterKey = 'all';
  let dimTypeFilter = 'all';         // 'all' | 'intrinsic' | 'extrinsic'
  let bcPanelSourceFilter = 'all';   // 'all' | 'provider' | 'europeana'
  let dimFilter = 'all';             // 'all' | 'temporal' | 'spatial' | 'linguistic'
  let caAnalyticsDim = 'all';        // 'all' | 'temporal' | 'spatial' | 'linguistic'
  let selectedBar = null;

  const PROVIDER_TYPES   = new Set(['intrinsic', 'extrinsic_user_input']);
  const EUROPEANA_TYPES  = new Set(['extrinsic_data_conversion', 'extrinsic_data_record']);

  const CANONICAL_FIELDS = [
    'dcTitle', 'dcCreator', 'dcContributor', 'dcDescription',
    'dcDate', 'dctermsCreated', 'dcType', 'dcSubject',
    'dctermsMedium', 'dcFormat', 'dcSource',
    'dcIdentifier', 'dcCoverage', 'dcPublisher', 'dctermsIsPartOf',
  ];

  const EXCLUDED_FIELDS = new Set(['dcRights', 'dctermsRights', 'edmRights']);

  const FIELD_LABELS = {
    dcTitle: 'Title', dcCreator: 'Creator', dcContributor: 'Contributor',
    dcDescription: 'Description', dcDate: 'Date', dctermsCreated: 'Date created',
    dctermsIssued: 'Date issued', dcType: 'Type', dcSubject: 'Subject',
    dcFormat: 'Format', dctermsMedium: 'Medium', dcSource: 'Source',
    dcRights: 'Rights', dcIdentifier: 'Identifier', dcCoverage: 'Coverage',
    dcPublisher: 'Publisher', dctermsIsPartOf: 'Part of collection',
    edmHasMet: 'Related concepts', edmIsRelatedTo: 'Related to',
    'edm.place': 'Place', 'dc.date': 'Date', 'dc.description': 'Description',
    'dc.creator': 'Creator', 'dc.rights': 'Rights', 'dc.title': 'Title',
  };

  const CANONICAL_DIM_MAP = {
    dcTitle: 'linguistic', dcCreator: 'linguistic', dcContributor: 'linguistic',
    dcDescription: 'linguistic', dcDate: 'temporal', dctermsCreated: 'temporal',
    dcType: 'linguistic', dcSubject: 'linguistic', dctermsMedium: 'linguistic',
    dcFormat: 'linguistic', dcSource: 'linguistic', dcIdentifier: 'linguistic',
    dcCoverage: 'spatial', dcPublisher: 'linguistic', dctermsIsPartOf: 'linguistic',
  };

  function fieldDim(key) {
    if (!key) return 'linguistic';
    if (key.toLowerCase().startsWith('edm')) return 'spatial';
    return CANONICAL_DIM_MAP[key] || 'linguistic';
  }

  const seeded = (seed) => {
    let s = seed;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  };

  /* Uncertainty magnitude is encoded the same way everywhere in the
     dashboard: a 5-tier saturated purple -> grey-violet ramp. Deep
     saturated purple = low uncertainty (confident), fading to a pale
     whisper of violet = very high uncertainty — the value visually
     recedes as it becomes unreliable. `color` is the literal palette
     (for bars/swatches/fills); `textColor` swaps in a darker stand-in
     for the two lightest tiers, which are too pale to read as small
     text on a white card. Category info (spatial/temporal/linguistic)
     is a separate axis with its own cb-* hues. */
  function countProblems(record) {
    const flagged = record.fields.length;
    if (!record.raw) return flagged;
    const missing = CANONICAL_FIELDS.filter((k) => {
      const v = record.raw[k];
      return v === undefined || v === null || String(v).trim() === '';
    }).length;
    return flagged + missing;
  }

  function severityTier(record) {
    const n = countProblems(record);
    if (n <= 2)  return 'minimal';
    if (n <= 4)  return 'low';
    if (n <= 10) return 'medium';
    return 'high';
  }

  const SEVERITY_COLOR = {
    minimal: 'var(--sev-minimal)',
    low:     'var(--sev-low)',
    medium:  'var(--sev-medium)',
    high:    'var(--sev-high)',
  };

  function severityColor(record) {
    return SEVERITY_COLOR[severityTier(record)];
  }

  function uncertaintyTier(pct) {
    if (pct <= 10) return { label: 'LOW UNCERTAINTY', color: 'var(--unc-5)', textColor: 'var(--unc-5)' };
    if (pct <= 30) return { label: 'MEDIUM LOW CONFIDENCE', color: 'var(--unc-4)', textColor: 'var(--unc-4)' };
    if (pct <= 60) return { label: 'MEDIUM HIGH UNCERTAINTY', color: 'var(--unc-3)', textColor: 'var(--unc-3)' };
    if (pct <= 80) return { label: 'HIGH UNCERTAIN', color: 'var(--unc-2)', textColor: 'var(--unc-2-text)' };
    return { label: 'VERY HIGH UNCERTAINTY', color: 'var(--unc-1)', textColor: 'var(--unc-1-text)' };
  }
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Wrap trigger terms in <mark class="unc-highlight"> within the field value.
     Terms are matched case-insensitively as whole words (or literal strings for
     multi-character tokens like " / "). */
  function highlightVal(val, triggerTerms) {
    if (!triggerTerms || triggerTerms.length === 0) return escapeHtml(val);
    let html = escapeHtml(val);
    const seen = new Set();
    triggerTerms.forEach(function(term) {
      if (!term || seen.has(term.toLowerCase())) return;
      seen.add(term.toLowerCase());
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const boundary = /\w/.test(term[0]) ? '\\b' : '';
      const boundaryEnd = /\w/.test(term[term.length - 1]) ? '\\b' : '';
      const re = new RegExp(boundary + escaped + boundaryEnd, 'gi');
      html = html.replace(re, '<mark class="unc-highlight">$&</mark>');
    });
    return html;
  }

  function classBadgeClass(cls) {
    return 'class-' + (cls || 'mixed');
  }

  function renderTopbarChips() {
    const wrap = document.getElementById('collectionChips');
    wrap.innerHTML = '';
    Object.keys(DASHBOARD_DATA.meta).forEach((id) => {
      const chip = document.createElement('span');
      chip.className = 'chip' + (id === activeCollection ? ' active' : '');
      chip.textContent = DASHBOARD_DATA.meta[id].label;
      chip.addEventListener('click', () => setActiveCollection(id));
      wrap.appendChild(chip);
    });
    const upload = document.createElement('span');
    upload.className = 'chip';
    upload.textContent = '+ Upload';
    upload.addEventListener('click', () => document.getElementById('uploadInput').click());
    wrap.appendChild(upload);
  }

  function renderSidebarCollections() {
    const wrap = document.getElementById('collectionNavItems');
    wrap.innerHTML = '';
    Object.keys(DASHBOARD_DATA.meta).forEach((id) => {
      const item = document.createElement('div');
      item.className = 'nav-item' + (id === activeCollection ? ' active' : '');
      item.innerHTML = '<div class="nav-dot"></div>' + DASHBOARD_DATA.meta[id].label;
      item.addEventListener('click', () => setActiveCollection(id));
      wrap.appendChild(item);
    });
  }

  function renderPageHeader() {
    const m = DASHBOARD_DATA.meta[activeCollection];
    document.getElementById('pageMeta').textContent =
      m.recordCount.toLocaleString() + ' records · last analysed ' + m.lastAnalysed;
    document.getElementById('activeCollectionTag').innerHTML =
      '<strong>' + m.label + '</strong>Active collection';
  }

  /* sample pool used to synthesize an inspectable record behind every
     barcode bar — lets "click any bar to inspect" actually open a real
     drilldown instead of just a hover tooltip with no detail behind it */
  const BARCODE_FIELD_POOL = [
    { field: 'dcTitle',          class: 'linguistic' },
    { field: 'dcCreator',        class: 'linguistic' },
    { field: 'dcContributor',    class: 'linguistic' },
    { field: 'dcDescription',    class: 'linguistic' },
    { field: 'dcDate',           class: 'temporal'   },
    { field: 'dctermsCreated',   class: 'temporal'   },
    { field: 'dcType',           class: 'linguistic' },
    { field: 'dcSubject',        class: 'linguistic' },
    { field: 'dctermsMedium',    class: 'linguistic' },
    { field: 'dcFormat',         class: 'linguistic' },
    { field: 'dcSource',         class: 'linguistic' },
    { field: 'dcIdentifier',     class: 'linguistic' },
    { field: 'dcCoverage',       class: 'spatial'    },
    { field: 'dcPublisher',      class: 'linguistic' },
    { field: 'dctermsIsPartOf',  class: 'linguistic' },
  ];

  function synthesizeBarcodeRecord(rnd, index, certain) {
    const id = 'REC-' + String(index + 1).padStart(3, '0');
    if (certain) return { id, fields: [] };
    const fieldCount = Math.floor(rnd() * BARCODE_FIELD_POOL.length);
    const pool = BARCODE_FIELD_POOL.slice().sort(() => rnd() - 0.5);
    const fields = pool.slice(0, fieldCount).map((f) => ({
      field: f.field,
      class: f.class,
      val: 'flagged value — needs review',
      flag: 'Auto-detected during overview sampling'
    }));
    return { id, fields };
  }

  function showBarTooltip(barEl, record) {
    const tooltip = document.getElementById('barTooltip');
    const title = record.title ? escapeHtml(record.title) : null;
    const n = record.fields.length;
    tooltip.innerHTML =
      '<strong>' + (title || escapeHtml(record.id)) + '</strong>' +
      (title ? '<div class="tip-id">' + escapeHtml(record.id) + '</div>' : '') +
      '<div class="tip-meta">' + (n === 0 ? 'No flagged fields' : n + ' flagged field' + (n === 1 ? '' : 's')) + '</div>' +
      '<div class="tip-hint">Click to inspect</div>';
    tooltip.style.display = 'block';
    tooltip.style.left = barEl.offsetLeft + 'px';
  }

  function hideBarTooltip() {
    document.getElementById('barTooltip').style.display = 'none';
  }

  /* sample a real record list down to a chart-friendly bar count, picking
     evenly spaced indices so the overview still reflects the whole set */
  function sampleRecords(records, maxBars) {
    if (records.length <= maxBars) return records;
    const step = records.length / maxBars;
    const sample = [];
    for (let i = 0; i < maxBars; i++) sample.push(records[Math.floor(i * step)]);
    return sample;
  }

  function recordIsIncomplete(record) {
    return countProblems(record) > 0;
  }

  function renderBarcodeBar(bc, record) {
    const bar = document.createElement('div');
    bar.className = 'bc-bar';
    bar.style.background = severityColor(record);
    bar._record = record;
    bar.addEventListener('mouseenter', () => showBarTooltip(bar, record));
    bar.addEventListener('mouseleave', hideBarTooltip);
    bar.addEventListener('click', () => {
      hideBarTooltip();
      openBcPanel(bar, record);
    });
    bc.appendChild(bar);
  }

  function applyBarFilters() {
    const bars = document.querySelectorAll('#barcode .bc-bar');
    const searchInput = document.getElementById('bcSearch');
    const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
    bars.forEach((b) => {
      const searchOk = !searchTerm || (b._record && b._record.id.toLowerCase().includes(searchTerm));
      b.style.opacity = searchOk ? '1' : '0.1';
      b.classList.toggle('search-match', !!searchTerm && searchOk);
    });
  }

  function applyPanelFieldFilter() {
    const cols = document.querySelectorAll('#bcRecordGrid .ds-gcol');
    const hint = document.getElementById('bpfHint');
    let visible = 0;
    cols.forEach((col) => {
      const src = col.dataset.fieldSrc;
      const show = bcPanelSourceFilter === 'all' || !src || src === bcPanelSourceFilter;
      col.classList.toggle('ds-src-hidden', !show);
      if (show) visible++;
    });
    if (hint) hint.textContent = bcPanelSourceFilter !== 'all' ? visible + ' of ' + cols.length + ' fields' : '';
  }

  function renderBarcode() {
    closeBcPanel();
    const bc = document.getElementById('barcode');
    bc.innerHTML = '';

    const realRecords = DASHBOARD_DATA.allRecords && DASHBOARD_DATA.allRecords[activeCollection];
    if (realRecords) {
      sampleRecords(realRecords, 300).forEach((record) => renderBarcodeBar(bc, record));
    } else {
      const data = DASHBOARD_DATA.perCollection[activeCollection];
      const rnd = seeded(data.barcodeSeed);
      const n = 120;
      for (let i = 0; i < n; i++) {
        const certain = rnd() > (data.severityPct / 100);
        renderBarcodeBar(bc, synthesizeBarcodeRecord(rnd, i, certain));
      }
    }
    applyBarFilters();
  }


  function renderGauges() {
    const data = DASHBOARD_DATA.perCollection[activeCollection];
    const arcLength = 157;

    const intrinsicOffset = arcLength * (1 - data.intrinsicPct / 100);
    const intrinsicTier = uncertaintyTier(data.intrinsicPct);
    const intrinsicArc = document.getElementById('gaugeIntrinsicArc');
    intrinsicArc.setAttribute('stroke-dashoffset', intrinsicOffset.toFixed(0));
    intrinsicArc.setAttribute('stroke', intrinsicTier.color);
    const intrinsicVal = document.getElementById('gaugeIntrinsicVal');
    intrinsicVal.textContent = data.intrinsicPct + '%';
    intrinsicVal.style.color = intrinsicTier.textColor;

    const extrinsicPct = data.extrinsic[extrinsicFilterKey];
    const extrinsicOffset = arcLength * (1 - extrinsicPct / 100);
    const extrinsicTier = uncertaintyTier(extrinsicPct);
    const extrinsicArc = document.getElementById('gaugeExtrinsicArc');
    extrinsicArc.setAttribute('stroke-dashoffset', extrinsicOffset.toFixed(0));
    extrinsicArc.setAttribute('stroke', extrinsicTier.color);
    const extrinsicVal = document.getElementById('gaugeExtrinsicVal');
    extrinsicVal.textContent = extrinsicPct + '%';
    extrinsicVal.style.color = extrinsicTier.textColor;
  }

  function renderExtrinsicFilter() {
    document.querySelectorAll('#extrinsicFilter .gauge-filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.key === extrinsicFilterKey);
    });
  }

  function renderDimChart() {
    const data = DASHBOARD_DATA.perCollection[activeCollection];
    const svg = document.getElementById('dimRadar');
    if (!svg) return;
    svg.innerHTML = '';

    /* update card subtitle to reflect active filter */
    const sub = document.getElementById('dimChartSubtitle');
    if (sub) {
      const labels = { all: 'all types combined', intrinsic: 'intrinsic only', extrinsic: 'extrinsic only' };
      sub.textContent = 'Showing ' + labels[dimTypeFilter];
    }

    const dims = [
      { key: 'spatial',    label: 'Spatial' },
      { key: 'temporal',   label: 'Temporal' },
      { key: 'linguistic', label: 'Linguistic' }
    ];
    const cx = 155, cy = 132, R = 90;
    /* point 0 = top (spatial), clockwise at 120° intervals */
    const angle = (i) => -Math.PI / 2 + i * (2 * Math.PI / 3);
    const pt = (i, scale) => [cx + R * scale * Math.cos(angle(i)), cy + R * scale * Math.sin(angle(i))];

    const ns = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs) => {
      const e = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach((k) => e.setAttribute(k, attrs[k]));
      return e;
    };

    /* helper: pick the right pct from the {all,intrinsic,extrinsic} object */
    const getPct = (dimKey) => {
      const d = data.dimensions[dimKey];
      if (typeof d === 'object') return d[dimTypeFilter] !== undefined ? d[dimTypeFilter] : d.all;
      return d || 0;
    };

    /* background grid rings */
    [0.33, 0.66, 1].forEach((scale) => {
      const points = dims.map((d, i) => pt(i, scale).join(',')).join(' ');
      svg.appendChild(el('polygon', { points, class: 'radar-grid' }));
    });

    /* axis lines */
    dims.forEach((d, i) => {
      const [x, y] = pt(i, 1);
      svg.appendChild(el('line', { x1: cx, y1: cy, x2: x, y2: y, class: 'radar-axis' }));
    });

    /* shapes use the original radar-shape accent colour (var(--accent) = #4A3D7A);
       intrinsic = solid filled polygon, extrinsic = dashed outline only so the
       two distributions are visually distinct without introducing new colours */
    if (dimTypeFilter === 'all') {
      const intPoints = dims.map((d, i) => {
        const p = data.dimensions[d.key];
        const v = typeof p === 'object' ? p.intrinsic : (p || 0);
        return pt(i, v / 100).join(',');
      }).join(' ');
      const extPoints = dims.map((d, i) => {
        const p = data.dimensions[d.key];
        const v = typeof p === 'object' ? p.extrinsic : 0;
        return pt(i, v / 100).join(',');
      }).join(' ');
      /* extrinsic drawn first so intrinsic sits on top */
      svg.appendChild(el('polygon', { points: extPoints, fill: 'none', stroke: 'var(--accent)', 'stroke-width': '1.5', 'stroke-dasharray': '5,3', 'stroke-linejoin': 'round', opacity: '0.6' }));
      svg.appendChild(el('polygon', { points: intPoints,  class: 'radar-shape' }));
    } else {
      const shapePoints = dims.map((d, i) => pt(i, getPct(d.key) / 100).join(',')).join(' ');
      const dash = dimTypeFilter === 'extrinsic' ? '5,3' : '';
      svg.appendChild(el('polygon', { points: shapePoints, class: 'radar-shape', 'stroke-dasharray': dash }));
    }

    /* vertices, labels, values */
    dims.forEach((d, i) => {
      const pct = getPct(d.key);
      const [dotX, dotY] = pt(i, pct / 100);
      const dotTier = uncertaintyTier(pct);
      const dot = el('circle', { cx: dotX, cy: dotY, r: 7, fill: dotTier.color, class: 'radar-dot' });
      svg.appendChild(dot);

      const [labelX, labelY] = pt(i, 1.28);
      const label = el('text', { x: labelX, y: i === 0 ? labelY - 6 : labelY + 5, class: 'radar-label radar-label-' + d.key });
      label.textContent = d.label;
      svg.appendChild(label);

      const valY = dotY + (dotY < cy ? -14 : 18);
      const valEl = el('text', { x: dotX, y: valY, class: 'radar-val', fill: dotTier.textColor });
      valEl.textContent = pct + '%';
      svg.appendChild(valEl);
    });

    /* legend for "all" mode */
    if (dimTypeFilter === 'all') {
      const ly = 257, lx = cx - 68;
      svg.appendChild(el('line', { x1: lx,      y1: ly, x2: lx + 18,      y2: ly, stroke: '#636060', 'stroke-width': '2' }));
      svg.appendChild(el('text', { x: lx + 23,  y: ly + 4, 'font-family': 'DM Mono,monospace', 'font-size': '9', fill: '#7A756E' })).textContent = 'Intrinsic';
      svg.appendChild(el('line', { x1: lx + 88, y1: ly, x2: lx + 106,     y2: ly, stroke: '#A3A09C', 'stroke-width': '1.5', 'stroke-dasharray': '5,3' }));
      svg.appendChild(el('text', { x: lx + 111, y: ly + 4, 'font-family': 'DM Mono,monospace', 'font-size': '9', fill: '#7A756E' })).textContent = 'Extrinsic';
    }
  }

  /* one general score per item — the average across its flagged fields —
     shown before the per-dimension breakdown so the user can triage at a
     glance before reading what kind of uncertainty is involved */
  function itemOverallScore(item) {
    if (item.fields.length === 0) return 0;
    const total = item.fields.reduce((sum, f) => sum + f.pct, 0);
    return Math.round(total / item.fields.length);
  }

  function openBcPanel(bar, record) {
    if (selectedBar) selectedBar.classList.remove('active');
    selectedBar = bar;
    bar.classList.add('active');

    const tier = severityTier(record);
    document.getElementById('bcInlineTitle').textContent = record.title || ('Item: ' + record.id);
    document.getElementById('bcInlineMeta').textContent =
      (record.title ? record.id + ' · ' : '') +
      record.fields.length + ' flagged field' + (record.fields.length === 1 ? '' : 's');
    const img = document.getElementById('bcInlineImg');
    if (img) {
      img.onerror = () => { img.style.display = 'none'; };
      if (record.thumbnail) {
        img.src = record.thumbnail;
        img.style.display = 'block';
      } else {
        img.removeAttribute('src');
        img.style.display = 'none';
      }
    }

    const grid = document.getElementById('bcRecordGrid');
    renderDiscoveryStrip(record, grid);
    renderRawSection(record);

    const panel = document.getElementById('bcInlinePanel');
    panel.classList.add('open');
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderFieldList(record, container) {
    container.innerHTML = '';
    const flaggedMap = {};
    record.fields.forEach((f) => { flaggedMap[f.field] = f; });

    const list = document.createElement('div');
    list.className = 'field-list';

    if (record.raw) {
      const CANONICAL = CANONICAL_FIELDS;

      const rawSet = new Set(Object.keys(record.raw).filter((k) => k !== 'id'));

      // Canonical first (whether present or absent), then any extra raw fields
      const extraKeys = [...rawSet].filter((k) => !CANONICAL.includes(k) && !EXCLUDED_FIELDS.has(k));
      const allKeys = [...CANONICAL, ...extraKeys];

      if (allKeys.length === 0) {
        list.innerHTML = '<div class="field-list-empty">No field data available.</div>';
      } else {
        allKeys.forEach((key) => {
          const inRaw = rawSet.has(key);
          const rawVal = inRaw ? String(record.raw[key] || '').trim() : '';
          const flaggedField = flaggedMap[key] || null;
          const status = !inRaw || !rawVal ? 'missing'
            : flaggedField ? 'incomplete'
            : 'complete';
          const label = FIELD_LABELS[key] || key;
          list.appendChild(makeFieldRow(label, rawVal, flaggedField, status, key));
        });
      }
    } else {
      if (record.fields.length === 0) {
        list.innerHTML = '<div class="field-list-empty">No flagged fields — this record appears reliable.</div>';
      } else {
        record.fields.forEach((f) => {
          const label = FIELD_LABELS[f.field] || f.field;
          list.appendChild(makeFieldRow(label, f.val || '', f, 'incomplete', f.field));
        });
      }
    }
    container.appendChild(list);
  }

  function makeFieldRow(label, rawVal, flaggedField, status, fieldKey) {
    const row = document.createElement('div');
    row.className = 'field-list-row';
    const key = (fieldKey || (flaggedField && flaggedField.field) || '').toLowerCase();
    if (key.startsWith('dc')) row.dataset.fieldSrc = 'provider';
    else if (key.startsWith('edm')) row.dataset.fieldSrc = 'europeana';

    const sq = document.createElement('div');
    sq.className = 'field-sq field-sq--' + status;

    const lbl = document.createElement('div');
    lbl.className = 'field-list-label';
    lbl.textContent = label;
    if (fieldKey) {
      const sub = document.createElement('div');
      sub.className = 'field-list-sublabel';
      sub.textContent = fieldKey;
      lbl.appendChild(sub);
    }

    const valDiv = document.createElement('div');
    valDiv.className = 'field-list-value field-list-value--' + status;

    if (status === 'missing') {
      valDiv.textContent = (flaggedField && flaggedField.flag) || 'missing';
    } else {
      const parts = rawVal.split(';').map((s) => s.trim()).filter(Boolean);
      const allUris = parts.length > 0 && parts.every((p) => p.startsWith('http://') || p.startsWith('https://'));
      if (allUris) {
        parts.forEach((uri, i) => {
          if (i > 0) valDiv.appendChild(document.createTextNode(' · '));
          const a = document.createElement('a');
          a.href = uri;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.className = 'field-uri-link';
          a.textContent = '↗ ' + uri.replace(/^https?:\/\//, '').split('/')[0];
          a.title = uri;
          valDiv.appendChild(a);
        });
      } else {
        const terms = (flaggedField && flaggedField.triggerTerms) || [];
        valDiv.innerHTML = highlightVal(rawVal, terms);
      }
      if (status === 'incomplete' && flaggedField && flaggedField.flag) {
        const noteWrap = document.createElement('div');
        noteWrap.className = 'field-list-note-row';
        if (flaggedField.ruleCode) {
          const code = document.createElement('span');
          code.className = 'field-rule-code';
          code.textContent = flaggedField.ruleCode;
          noteWrap.appendChild(code);
        }
        const note = document.createElement('span');
        note.className = 'field-list-note';
        note.textContent = flaggedField.flag;
        noteWrap.appendChild(note);
        valDiv.appendChild(noteWrap);
      }
    }

    row.appendChild(sq);
    row.appendChild(lbl);
    row.appendChild(valDiv);
    return row;
  }

  function renderDiscoveryStrip(record, container) {
    container.innerHTML = '';

    // Dimension filter row
    const dimRow = document.createElement('div');
    dimRow.className = 'ds-dim-filter';
    const dimLbl = document.createElement('span');
    dimLbl.className = 'ds-filter-label';
    dimLbl.textContent = 'Dimension';
    dimRow.appendChild(dimLbl);

    ['all', 'temporal', 'spatial', 'linguistic'].forEach((dim) => {
      const btn = document.createElement('button');
      btn.className = 'gauge-filter-btn' + (dimFilter === dim ? ' active' : '');
      btn.dataset.dim = dim;
      btn.textContent = dim === 'all' ? 'All' : dim.charAt(0).toUpperCase() + dim.slice(1);
      btn.addEventListener('click', () => {
        dimFilter = dim;
        dimRow.querySelectorAll('[data-dim]').forEach((b) => b.classList.toggle('active', b.dataset.dim === dim));
        applyDimFilter(container);
      });
      dimRow.appendChild(btn);
    });
    container.appendChild(dimRow);

    // Build wrapping card grid — one card per field, all details immediately visible
    const flaggedMap = {};
    record.fields.forEach((f) => { flaggedMap[f.field] = f; });

    const DIM_HEX = { temporal: '#E69F00', spatial: '#0072B2', linguistic: '#009E73' };

    function makeCard(sqData) {
      const card = document.createElement('div');
      card.className = 'ds-card';
      card.dataset.dim = sqData.dim;
      card.dataset.status = sqData.status;
      if (sqData.src) card.dataset.fieldSrc = sqData.src;

      const sq = document.createElement('div');
      sq.className = 'ds-gsq';
      if (sqData.status === 'complete') {
        sq.style.background = 'var(--unc-5)';
      } else {
        const hex = DIM_HEX[sqData.dim] || '#009E73';
        if (sqData.status === 'missing') {
          sq.style.cssText = 'background:transparent;border:2px dashed ' + hex;
        } else {
          // incomplete: diagonal stripes in dimension colour
          sq.style.cssText = 'background:repeating-linear-gradient(-45deg,' + hex + ' 0,' + hex + ' 2px,transparent 2px,transparent 6px);border:1.5px solid ' + hex;
        }
      }

      const lbl = document.createElement('div');
      lbl.className = 'ds-glabel';
      lbl.textContent = sqData.label;

      const key = document.createElement('div');
      key.className = 'ds-gkey';
      key.textContent = sqData.key;

      const val = document.createElement('div');
      if (sqData.status === 'missing') {
        val.className = 'ds-gval ds-gval--missing';
        val.textContent = 'not provided';
      } else {
        val.className = 'ds-gval' + (sqData.status === 'complete' ? ' ds-gval--complete' : '');
        const rv = sqData.rawVal || '';
        const parts = rv.split(';').map((s) => s.trim()).filter(Boolean);
        const allUris = parts.length > 0 && parts.every((p) => p.startsWith('http://') || p.startsWith('https://'));
        if (allUris) {
          parts.forEach((uri, i) => {
            if (i > 0) val.appendChild(document.createTextNode(' · '));
            const a = document.createElement('a');
            a.href = uri; a.target = '_blank'; a.rel = 'noopener noreferrer';
            a.className = 'field-uri-link';
            a.textContent = '↗ ' + uri.replace(/^https?:\/\//, '').split('/')[0];
            a.title = uri;
            val.appendChild(a);
          });
        } else {
          const terms = (sqData.flaggedField && sqData.flaggedField.triggerTerms) || [];
          val.innerHTML = highlightVal(rv, terms);
        }
      }

      const note = document.createElement('div');
      note.className = 'ds-gnote';
      if (sqData.status === 'incomplete' && sqData.flaggedField && sqData.flaggedField.flag) {
        const noteWrap = document.createElement('div');
        noteWrap.className = 'field-list-note-row';
        if (sqData.flaggedField.ruleCode) {
          const chip = document.createElement('span');
          chip.className = 'field-rule-code';
          chip.textContent = sqData.flaggedField.ruleCode;
          noteWrap.appendChild(chip);
        }
        const noteText = document.createElement('span');
        noteText.className = 'field-list-note';
        noteText.textContent = sqData.flaggedField.flag;
        noteWrap.appendChild(noteText);
        note.appendChild(noteWrap);
      }

      card.appendChild(sq); card.appendChild(lbl); card.appendChild(key);
      card.appendChild(val); card.appendChild(note);
      return card;
    }

    const grid = document.createElement('div');
    grid.className = 'ds-card-grid';

    if (record.raw) {
      const rawSet = new Set(Object.keys(record.raw).filter((k) => k !== 'id'));
      const extraKeys = [...rawSet].filter((k) => !CANONICAL_FIELDS.includes(k) && !EXCLUDED_FIELDS.has(k));
      const allKeys = [...CANONICAL_FIELDS, ...extraKeys];

      if (allKeys.length === 0) {
        grid.innerHTML = '<div class="ds-empty">No field data available.</div>';
      } else {
        allKeys.forEach((key) => {
          if (EXCLUDED_FIELDS.has(key)) return;
          const inRaw = rawSet.has(key);
          const rawVal = inRaw ? String(record.raw[key] || '').trim() : '';
          const flaggedField = flaggedMap[key] || null;
          const status = !inRaw || !rawVal ? 'missing' : flaggedField ? 'incomplete' : 'complete';
          const dim = flaggedField ? (flaggedField.class || fieldDim(key)) : fieldDim(key);
          const kl = key.toLowerCase();
          grid.appendChild(makeCard({
            key, label: FIELD_LABELS[key] || key, status, dim, rawVal, flaggedField,
            src: kl.startsWith('dc') ? 'provider' : kl.startsWith('edm') ? 'europeana' : null,
          }));
        });
      }
    } else {
      if (record.fields.length === 0) {
        grid.innerHTML = '<div class="ds-empty">No flagged fields — this record appears reliable.</div>';
      } else {
        record.fields.forEach((f) => {
          const kl = f.field.toLowerCase();
          grid.appendChild(makeCard({
            key: f.field, label: FIELD_LABELS[f.field] || f.field,
            status: 'incomplete', dim: f.class || fieldDim(f.field),
            rawVal: f.val || '', flaggedField: f,
            src: kl.startsWith('dc') ? 'provider' : kl.startsWith('edm') ? 'europeana' : null,
          }));
        });
      }
    }

    container.appendChild(grid);
    applyDimFilter(container);
  }

  function applyDimFilter(container) {
    const cards = (container || document.getElementById('bcRecordGrid')).querySelectorAll('.ds-card');
    cards.forEach((card) => {
      let show;
      if (dimFilter === 'all') {
        show = true;
      } else {
        const matchesDim = card.dataset.dim === dimFilter;
        const hasIssue = card.dataset.status === 'incomplete' || card.dataset.status === 'missing';
        show = matchesDim && hasIssue;
      }
      card.classList.toggle('ds-faded', !show);
    });
  }

  function renderRawSection(record) {
    const container = document.getElementById('bcRawSection');
    if (!container) return;
    container.innerHTML = '';
    const hasLinks = record.links && (record.links.providerPage || record.links.europeanaPage);
    if (!hasLinks) return;

    const section = document.createElement('div');
    section.className = 'bc-raw-section';
    const linksDiv = document.createElement('div');
    linksDiv.className = 'bc-links';
    if (record.links.providerPage) {
      const a = document.createElement('a');
      a.href = record.links.providerPage;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'bc-link-btn';
      a.textContent = 'View on provider site ↗';
      linksDiv.appendChild(a);
    }
    if (record.links.europeanaPage) {
      const a = document.createElement('a');
      a.href = record.links.europeanaPage;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'bc-link-btn';
      a.textContent = 'View on Europeana ↗';
      linksDiv.appendChild(a);
    }
    section.appendChild(linksDiv);
    container.appendChild(section);
  }

  const CA_EMPTY_COLOR = { intrinsic: '#EAE7F5', extrinsic: '#D4EDE4' };
  const CA_DIM_COLORS  = { temporal: '#E69F00', spatial: '#0072B2', linguistic: '#009E73' };
  const CA_SOLID_COLOR = { intrinsic: '#7B6BAE', extrinsic: '#2E9E6A' };

  function renderCaDotGrid(container, totalPct, type, dimBreakdown) {
    container.innerHTML = '';
    const total = 100;
    const filled = Math.round(totalPct);
    const empty = total - filled;
    const emptyColor = CA_EMPTY_COLOR[type];
    const dots = [];

    if (dimBreakdown) {
      const { temporal: t, spatial: s, linguistic: l } = dimBreakdown;
      const sum = t + s + l || 1;
      const tDots = Math.round(t / sum * filled);
      const sDots = Math.round(s / sum * filled);
      const lDots = Math.max(0, filled - tDots - sDots);
      for (let i = 0; i < empty;  i++) dots.push(emptyColor);
      for (let i = 0; i < tDots;  i++) dots.push(CA_DIM_COLORS.temporal);
      for (let i = 0; i < sDots;  i++) dots.push(CA_DIM_COLORS.spatial);
      for (let i = 0; i < lDots;  i++) dots.push(CA_DIM_COLORS.linguistic);
    } else {
      for (let i = 0; i < empty;  i++) dots.push(emptyColor);
      for (let i = 0; i < filled; i++) dots.push(CA_SOLID_COLOR[type]);
    }

    dots.forEach((color) => {
      const dot = document.createElement('div');
      dot.className = 'ca-dot';
      dot.style.background = color;
      container.appendChild(dot);
    });
  }

  function renderCaDimBars(containerId, dimBreakdown, show) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    container.classList.toggle('ca-dim-bars--hidden', !show || !dimBreakdown);
    if (!show || !dimBreakdown) return;

    const { temporal: t, spatial: s, linguistic: l } = dimBreakdown;
    const sum = t + s + l || 1;
    const normT = Math.round(t / sum * 100);
    const normS = Math.round(s / sum * 100);
    const normL = 100 - normT - normS;
    const dims = [
      { key: 'temporal',   label: 'Temporal',   pct: normT },
      { key: 'spatial',    label: 'Spatial',     pct: normS },
      { key: 'linguistic', label: 'Linguistic',  pct: normL },
    ];
    const maxPct = Math.max(...dims.map((d) => d.pct), 1);

    dims.forEach((d) => {
      const row = document.createElement('div');
      row.className = 'ca-dim-bar-row';

      const dot = document.createElement('div');
      dot.className = 'ca-dim-bar-dot-ca';
      dot.style.background = CA_DIM_COLORS[d.key];

      const lbl = document.createElement('span');
      lbl.textContent = d.label;

      const track = document.createElement('div');
      track.className = 'ca-dim-bar-track';
      const fill = document.createElement('div');
      fill.className = 'ca-dim-bar-fill';
      fill.style.background = CA_DIM_COLORS[d.key];
      fill.style.width = (d.pct / maxPct * 100) + '%';
      track.appendChild(fill);

      const pct = document.createElement('span');
      pct.className = 'ca-dim-bar-pct';
      pct.textContent = d.pct + '%';

      row.appendChild(dot);
      row.appendChild(lbl);
      row.appendChild(track);
      row.appendChild(pct);
      container.appendChild(row);
    });
  }

  function renderCollectionAnalytics() {
    const section = document.getElementById('caSection');
    if (!section || !section.classList.contains('open')) return;
    const data = DASHBOARD_DATA.perCollection[activeCollection];
    if (!data) return;

    const isAll = caAnalyticsDim === 'all';
    let intrinsicPct, extrinsicPct, intrinsicDim = null, extrinsicDim = null;

    if (isAll) {
      intrinsicPct = data.intrinsicPct;
      extrinsicPct = data.extrinsic.all;
      intrinsicDim = {
        temporal:   data.dimensions.temporal.intrinsic,
        spatial:    data.dimensions.spatial.intrinsic,
        linguistic: data.dimensions.linguistic.intrinsic,
      };
      extrinsicDim = {
        temporal:   data.dimensions.temporal.extrinsic,
        spatial:    data.dimensions.spatial.extrinsic,
        linguistic: data.dimensions.linguistic.extrinsic,
      };
    } else {
      const dimData = data.dimensions[caAnalyticsDim];
      intrinsicPct = (dimData && dimData.intrinsic) || 0;
      extrinsicPct = (dimData && dimData.extrinsic) || 0;
    }

    renderCaDotGrid(document.getElementById('caIntrinsicGrid'), intrinsicPct, 'intrinsic', intrinsicDim);
    renderCaDotGrid(document.getElementById('caExtrinsicGrid'), extrinsicPct, 'extrinsic', extrinsicDim);
    document.getElementById('caIntrinsicBadge').textContent = intrinsicPct + '%';
    document.getElementById('caExtrinsicBadge').textContent = extrinsicPct + '%';
    renderCaDimBars('caIntrinsicBars', intrinsicDim, isAll);
    renderCaDimBars('caExtrinsicBars', extrinsicDim, isAll);
  }

  function setupCollectionAnalytics() {
    const btn = document.getElementById('caToggleBtn');
    const section = document.getElementById('caSection');
    if (!btn || !section) return;

    btn.addEventListener('click', () => {
      const opening = !section.classList.contains('open');
      section.classList.toggle('open', opening);
      btn.classList.toggle('active', opening);
      if (opening) renderCollectionAnalytics();
    });

    document.getElementById('caDimFilter').addEventListener('click', (e) => {
      const b = e.target.closest('[data-dim]');
      if (!b) return;
      caAnalyticsDim = b.dataset.dim;
      document.querySelectorAll('#caDimFilter [data-dim]').forEach((x) => {
        x.classList.toggle('active', x.dataset.dim === caAnalyticsDim);
      });
      renderCollectionAnalytics();
    });
  }

  function closeBcPanel() {
    if (selectedBar) { selectedBar.classList.remove('active'); selectedBar = null; }
    const panel = document.getElementById('bcInlinePanel');
    if (panel) panel.classList.remove('open');
    const raw = document.getElementById('bcRawSection');
    if (raw) raw.innerHTML = '';
    const grid = document.getElementById('bcRecordGrid');
    if (grid) grid.innerHTML = '';
    bcPanelSourceFilter = 'all';
    dimFilter = 'all';
    const pf = document.getElementById('bcPanelFilter');
    if (pf) pf.querySelectorAll('.gauge-filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.key === 'all'));
    const hint = document.getElementById('bpfHint');
    if (hint) hint.textContent = '';
    const tip = document.getElementById('dsTooltip');
    if (tip) tip.style.display = 'none';
  }

  function setActiveCollection(id) {
    activeCollection = id;
    const s = document.getElementById('bcSearch');
    if (s) s.value = '';
    renderAll();
  }

  function setupNavScroll() {
    document.querySelectorAll('.nav-item[data-target]').forEach((item) => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item[data-target]').forEach((i) => i.classList.remove('active'));
        item.classList.add('active');
        const target = document.getElementById(item.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function setupExtrinsicFilter() {
    document.getElementById('extrinsicFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('.gauge-filter-btn');
      if (!btn) return;
      extrinsicFilterKey = btn.dataset.key;
      renderExtrinsicFilter();
      renderGauges();
    });
  }

  function setupDimTypeFilter() {
    document.getElementById('dimTypeFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('.gauge-filter-btn');
      if (!btn) return;
      dimTypeFilter = btn.dataset.key;
      document.querySelectorAll('#dimTypeFilter .gauge-filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.key === dimTypeFilter);
      });
      renderDimChart();
    });
  }

  function setupBcPanelFilter() {
    const filter = document.getElementById('bcPanelFilter');
    if (!filter) return;
    filter.addEventListener('click', (e) => {
      const btn = e.target.closest('.gauge-filter-btn');
      if (!btn) return;
      bcPanelSourceFilter = btn.dataset.key;
      filter.querySelectorAll('.gauge-filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.key === bcPanelSourceFilter);
      });
      applyPanelFieldFilter();
    });
  }

  function setupBcSearch() {
    const input = document.getElementById('bcSearch');
    if (input) {
      input.addEventListener('input', () => {
        applyBarFilters();
        const term = input.value.trim().toLowerCase();
        if (term) {
          const matches = Array.from(document.querySelectorAll('#barcode .bc-bar.search-match'));
          if (matches.length === 1 && matches[0]._record) openBcPanel(matches[0], matches[0]._record);
        }
      });
    }
    const closeBtn = document.getElementById('bcInlineClose');
    if (closeBtn) closeBtn.addEventListener('click', closeBcPanel);
  }

  function setupUpload() {
    document.getElementById('uploadBtn').addEventListener('click', () => document.getElementById('uploadInput').click());
    document.getElementById('uploadInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const records = JSON.parse(reader.result);
          const label = 'Uploaded: ' + file.name.replace(/\.json$/i, '');
          const id = ingestJSONCollection(records, label);
          setActiveCollection(id);
        } catch (err) {
          alert('Could not process this file: ' + err.message);
        }
      };
      reader.readAsText(file);
    });
  }

  function renderAll() {
    renderTopbarChips();
    renderSidebarCollections();
    renderPageHeader();
    renderBarcode();
    renderCollectionAnalytics();
  }

  setupNavScroll();
  setupBcPanelFilter();
  setupBcSearch();
  setupUpload();
  setupCollectionAnalytics();
  renderAll();
})();
