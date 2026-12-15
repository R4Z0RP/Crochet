/* ==========================================================================
   Mi Cuaderno de Crochet — Lógica Interactiva y Persistencia Local
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.CROCHET_DATA;
  const STORAGE_KEY = 'cuadernoCrochetV1';

  /* ------------------------------------------------------------------------
     State & Persistence
     ------------------------------------------------------------------------ */
  const defaultState = {
    userName: 'Cami',
    masteredStitches: [],
    amiProgress: {},
    amiNotation: 'es',
    counter: {
      round: 1,
      stitches: 0,
      goal: 0,
      project: 'Práctica libre'
    },
    notes: ''
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        counter: {
          ...defaultState.counter,
          ...(parsed.counter || {})
        },
        amiProgress: parsed.amiProgress || {},
        masteredStitches: Array.isArray(parsed.masteredStitches) ? parsed.masteredStitches : []
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAmiTotalRounds(ami) {
    return ami.parts.reduce((acc, part) => acc + part.rounds.length, 0);
  }

  function getAmiDoneRounds(amiId) {
    return (state.amiProgress[amiId] && state.amiProgress[amiId].rounds) || [];
  }

  function getAmiDoneMaterials(amiId) {
    return (state.amiProgress[amiId] && state.amiProgress[amiId].materials) || [];
  }

  /* ------------------------------------------------------------------------
     1. Personalization & Progress Summary
     ------------------------------------------------------------------------ */
  function renderPersonalization() {
    const greetingEl = $('#dedication-greeting');
    const footerEl = $('#footer-dedication');
    const name = state.userName.trim();
    if (name) {
      greetingEl.textContent = `Hecho con amor para ${name}`;
      footerEl.textContent = `Hecho con cariño punto a punto para ${name} ♥`;
    } else {
      greetingEl.textContent = 'Hecho con amor para ti';
      footerEl.textContent = 'Hecho con cariño punto a punto ♥';
    }
  }

  function renderProgressSummary() {
    const totalStitches = DATA.stitches.length;
    const masteredCount = state.masteredStitches.length;

    let totalDoneRounds = 0;
    let completedAmis = 0;
    DATA.amigurumis.forEach((ami) => {
      const done = getAmiDoneRounds(ami.id).length;
      const total = getAmiTotalRounds(ami);
      totalDoneRounds += done;
      if (total > 0 && done >= total) completedAmis += 1;
    });

    const totalAllRounds = DATA.amigurumis.reduce((acc, a) => acc + getAmiTotalRounds(a), 0);
    // Weighted progress: 50% stitches mastered + 50% amigurumi rounds
    const pct = Math.round(
      ((masteredCount / totalStitches) * 50) +
      ((totalDoneRounds / Math.max(1, totalAllRounds)) * 50)
    );

    $('#header-progress-text').textContent = `${masteredCount}/${totalStitches}`;
    $('#hero-progress-percent').textContent = `${pct}% completado`;
    $('#hero-progress-fill').style.width = `${pct}%`;
    $('#stat-stitches').textContent = `${masteredCount} / ${totalStitches}`;
    $('#stat-rounds').textContent = String(totalDoneRounds);
    $('#stat-amis').textContent = `${completedAmis} / ${DATA.amigurumis.length}`;

    $('#summary-stitches').textContent = `${masteredCount} / ${totalStitches}`;
    $('#summary-rounds').textContent = String(totalDoneRounds);
    $('#summary-amis').textContent = `${completedAmis} / ${DATA.amigurumis.length}`;
    $('#summary-counter').textContent = `V${state.counter.round} · ${state.counter.stitches} pts`;
  }

  /* ------------------------------------------------------------------------
     2. Yarn & Hook Matcher + Grip Guide
     ------------------------------------------------------------------------ */
  let selectedYarn = 'algodon';
  let selectedProject = 'amigurumi';
  let selectedGrip = 'lapiz';

  function renderMatcher() {
    const info = DATA.yarnMatcher[selectedYarn][selectedProject];
    $('#matcher-result').innerHTML = `
      <div class="hook-badge">
        <span class="hook-badge__mm">${escapeHtml(info.mm)}</span>
        <span class="hook-badge__us">US ${escapeHtml(info.us)}</span>
      </div>
      <div>
        <div class="matcher-result__title">${escapeHtml(info.title)}</div>
        <p class="matcher-result__desc">${escapeHtml(info.desc)}</p>
        <p class="matcher-result__golden">★ ${escapeHtml(info.golden)}</p>
      </div>
    `;
  }

  function renderGrip() {
    const g = DATA.grips[selectedGrip];
    $('#grip-visual').innerHTML = `
      ${g.svg}
      <h4>${escapeHtml(g.title)}</h4>
      <p>${escapeHtml(g.desc)}</p>
      <ul class="grip-bullets">
        ${g.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
      </ul>
    `;
  }

  function initStarterSection() {
    renderMatcher();
    renderGrip();

    $('#yarn-weight-group').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-yarn]');
      if (!btn) return;
      selectedYarn = btn.dataset.yarn;
      $$('#yarn-weight-group .pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderMatcher();
    });

    $('#project-type-group').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-project]');
      if (!btn) return;
      selectedProject = btn.dataset.project;
      $$('#project-type-group .pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderMatcher();
    });

    $('#grip-toggle-group').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-grip]');
      if (!btn) return;
      selectedGrip = btn.dataset.grip;
      $$('#grip-toggle-group .pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderGrip();
    });
  }

  /* ------------------------------------------------------------------------
     3. Diccionario de Puntos & Walkthrough Modal
     ------------------------------------------------------------------------ */
  let currentStitchFilter = 'all';
  let activeModalStitch = null;
  let activeModalStepIdx = 0;

  function renderStitches() {
    const grid = $('#stitches-grid');
    const filtered = DATA.stitches.filter((st) => {
      if (currentStitchFilter === 'all') return true;
      if (currentStitchFilter === 'pending') return !state.masteredStitches.includes(st.id);
      return st.category === currentStitchFilter;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="interactive-panel" style="grid-column: 1 / -1; text-align: center;">
          <h3>¡Felicidades, ya dominas todos los puntos básicos!</h3>
          <p style="color: var(--ink-secondary); margin-top: 0.45rem;">Puedes volver a ver todos los puntos cuando quieras repasar o pasar directo al taller de amigurumis.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((st) => {
        const mastered = state.masteredStitches.includes(st.id);
        return `
          <article class="stitch-card ${mastered ? 'is-mastered' : ''}" data-stitch-id="${st.id}">
            <div class="stitch-card__head">
              <div class="stitch-symbol-box" title="Símbolo internacional de ${escapeHtml(st.name)}">
                ${st.symbolSvg}
              </div>
              <div class="stitch-card__titles">
                <div class="stitch-card__cat">${escapeHtml(st.categoryLabel)}</div>
                <h3 class="stitch-card__name">${escapeHtml(st.name)}</h3>
                <div class="stitch-card__alias">${escapeHtml(st.aliases)}</div>
              </div>
            </div>

            <div class="stitch-abbr-row">
              <span class="abbr-tag" title="Abreviatura en español">ES: ${escapeHtml(st.abbrEs)}</span>
              <span class="abbr-tag abbr-tag--us" title="Abreviatura en inglés americano (US)">US: ${escapeHtml(st.abbrUs)}</span>
              <span class="abbr-tag abbr-tag--height" title="Cadenas de subida">Subida: ${escapeHtml(st.turningChains)}</span>
            </div>

            <p class="stitch-card__summary">${escapeHtml(st.summary)}</p>

            <div class="stitch-card__mnemonic">
              <strong>Truco anti-olvido:</strong> ${escapeHtml(st.mnemonic)}
            </div>

            <div class="stitch-card__footer">
              <button type="button" class="btn btn--secondary btn--sm" data-open-stitch="${st.id}">
                Ver paso a paso
              </button>
              <button type="button" class="mastery-toggle ${mastered ? 'is-checked' : ''}" data-toggle-master="${st.id}" aria-pressed="${mastered}">
                <span>${mastered ? '✓ Dominado' : '○ Ya lo domino'}</span>
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderHeightCompare() {
    const heightStitches = DATA.stitches.filter((s) => s.heightPx > 0);
    $('#height-bars').innerHTML = heightStitches
      .map(
        (st) => `
        <button type="button" class="height-item" data-open-stitch="${st.id}" title="Abrir tutorial de ${escapeHtml(st.name)}">
          <div class="height-item__stage">
            <div class="height-item__pillar" style="height: ${st.heightPx}px;">
              ${escapeHtml(st.abbrEs.split('/')[0].trim())}
            </div>
          </div>
          <div class="height-item__name">${escapeHtml(st.name)}</div>
          <div class="height-item__chains">Subida: ${escapeHtml(st.turningChains)} · US: ${escapeHtml(st.abbrUs)}</div>
        </button>
      `
      )
      .join('');
  }

  function toggleStitchMastery(stitchId) {
    const idx = state.masteredStitches.indexOf(stitchId);
    const st = DATA.stitches.find((s) => s.id === stitchId);
    if (idx === -1) {
      state.masteredStitches.push(stitchId);
      showToast(`¡Genial! "${st ? st.name : 'Punto'}" marcado como dominado ✨`);
    } else {
      state.masteredStitches.splice(idx, 1);
    }
    saveState();
    renderStitches();
    renderProgressSummary();
    if (activeModalStitch && activeModalStitch.id === stitchId) {
      renderStitchModalBody();
    }
  }

  function openStitchModal(stitchId) {
    const st = DATA.stitches.find((s) => s.id === stitchId);
    if (!st) return;
    activeModalStitch = st;
    activeModalStepIdx = 0;
    $('#stitch-modal-cat').textContent = `${st.categoryLabel} · ES: ${st.abbrEs} · US: ${st.abbrUs} · UK: ${st.abbrUk}`;
    $('#stitch-modal-title').textContent = st.name;
    renderStitchModalBody();
    openModal('stitch-modal');
  }

  function renderStitchModalBody() {
    const st = activeModalStitch;
    if (!st) return;
    const step = st.steps[activeModalStepIdx];
    const mastered = state.masteredStitches.includes(st.id);

    $('#stitch-modal-body').innerHTML = `
      <div class="walkthrough-stage">
        <div class="walkthrough-visual">${step.svg}</div>
        <div class="walkthrough-step-badge">Paso ${activeModalStepIdx + 1} de ${st.steps.length}</div>
        <h4 class="walkthrough-step-title">${escapeHtml(step.title)}</h4>
        <p class="walkthrough-step-text">${escapeHtml(step.text)}</p>

        <div class="walkthrough-nav">
          <button type="button" class="btn btn--secondary btn--sm" id="step-prev-btn" ${activeModalStepIdx === 0 ? 'disabled style="opacity:0.45;cursor:default;"' : ''}>
            ← Anterior
          </button>
          <div class="step-dots" role="tablist" aria-label="Pasos del punto">
            ${st.steps
              .map(
                (_, i) =>
                  `<button type="button" class="step-dot ${i === activeModalStepIdx ? 'is-active' : ''}" data-step-idx="${i}" aria-label="Ir al paso ${i + 1}"></button>`
              )
              .join('')}
          </div>
          <button type="button" class="btn btn--primary btn--sm" id="step-next-btn">
            ${activeModalStepIdx < st.steps.length - 1 ? 'Siguiente →' : 'Repetir ↺'}
          </button>
        </div>
      </div>

      <div style="display: grid; gap: 0.7rem; font-size: 0.9rem; color: var(--ink-secondary);">
        <div><strong style="color: var(--ink-primary);">¿Cuándo se usa?</strong> ${escapeHtml(st.whenUsed)}</div>
        <div><strong style="color: var(--ink-primary);">Truco para recordarlo:</strong> ${escapeHtml(st.mnemonic)}</div>
      </div>

      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; padding-top: 0.5rem; border-top: 1px solid var(--border-soft);">
        <div class="stitch-abbr-row">
          <span class="abbr-tag">ES: ${escapeHtml(st.abbrEs)}</span>
          <span class="abbr-tag abbr-tag--us">US: ${escapeHtml(st.abbrUs)}</span>
          <span class="abbr-tag abbr-tag--height">Subida: ${escapeHtml(st.turningChains)}</span>
        </div>
        <button type="button" class="mastery-toggle ${mastered ? 'is-checked' : ''}" id="modal-master-btn">
          ${mastered ? '✓ Ya lo domino' : '○ Marcar como dominado'}
        </button>
      </div>
    `;

    $('#step-prev-btn').addEventListener('click', () => {
      if (activeModalStepIdx > 0) {
        activeModalStepIdx -= 1;
        renderStitchModalBody();
      }
    });

    $('#step-next-btn').addEventListener('click', () => {
      activeModalStepIdx = (activeModalStepIdx + 1) % st.steps.length;
      renderStitchModalBody();
    });

    $$('.step-dot', $('#stitch-modal-body')).forEach((dot) => {
      dot.addEventListener('click', () => {
        activeModalStepIdx = Number(dot.dataset.stepIdx);
        renderStitchModalBody();
      });
    });

    $('#modal-master-btn').addEventListener('click', () => toggleStitchMastery(st.id));
  }

  function initStitchesSection() {
    renderStitches();
    renderHeightCompare();

    $('#stitch-filter-group').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      currentStitchFilter = btn.dataset.filter;
      $$('#stitch-filter-group .pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderStitches();
    });

    $('#stitches-grid').addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-stitch]');
      if (openBtn) {
        openStitchModal(openBtn.dataset.openStitch);
        return;
      }
      const toggleBtn = e.target.closest('[data-toggle-master]');
      if (toggleBtn) {
        toggleStitchMastery(toggleBtn.dataset.toggleMaster);
      }
    });

    $('#height-bars').addEventListener('click', (e) => {
      const item = e.target.closest('[data-open-stitch]');
      if (item) openStitchModal(item.dataset.openStitch);
    });
  }

  /* ------------------------------------------------------------------------
     4. Decodificador de Patrones, Círculo Mágico & Abreviaturas
     ------------------------------------------------------------------------ */
  function decodePatternLine(rawLine) {
    const clean = rawLine.trim();
    if (!clean) {
      return {
        plain: 'Escribe una línea como "(2 pb, 1 aum) x 6" para ver qué significa.',
        beads: [],
        outTotal: 0,
        inTotal: 0
      };
    }

    // Check Magic Ring pattern e.g. "AM de 6 pb" or "MR 6 sc"
    const mrMatch = clean.match(/^(?:am|mr|anillo\s*m[aá]gico)[^0-9]*(\d+)\s*(pb|mp|sc|mpa|hdc|pa|dc)?/i);
    if (mrMatch) {
      const count = Math.min(36, Math.max(1, parseInt(mrMatch[1], 10)));
      const unit = (mrMatch[2] || 'pb').toLowerCase();
      const unitName = unit === 'mpa' || unit === 'hdc' ? 'medios puntos altos' : unit === 'pa' || unit === 'dc' ? 'puntos altos' : 'puntos bajos';
      const beads = Array.from({ length: count }, () => ({ type: 'pb', label: 'pb' }));
      return {
        plain: `Haz un Anillo Mágico y teje ${count} ${unitName} dentro del círculo. Al terminar, jala la colita corta para cerrarlo.`,
        beads,
        outTotal: count,
        inTotal: 0
      };
    }

    // Check repeat wrapper e.g. "(2 pb, 1 aum) x 6" or "(3 sc, dec) * 6"
    let repeat = 1;
    let inner = clean.replace(/^v\d+\s*:\s*/i, '');
    const repMatch = inner.match(/\(([^)]+)\)\s*[x×*]\s*(\d+)/i);
    if (repMatch) {
      inner = repMatch[1];
      repeat = Math.min(18, Math.max(1, parseInt(repMatch[2], 10)));
    } else {
      const plainRep = inner.match(/^(.+?)\s*[x×*]\s*(\d+)$/i);
      if (plainRep) {
        inner = plainRep[1];
        repeat = Math.min(18, Math.max(1, parseInt(plainRep[2], 10)));
      }
    }

    const tokens = inner.split(/[,+]+/).map((t) => t.trim()).filter(Boolean);
    const parsedOps = [];
    const tokenRegex = /^(\d+)?\s*(inv\s*dec|sl\s*st|pb|mp|sc|aum|au|inc|dism|dis|dec|mpa|mv|hdc|pa|dc|cad|ch|pe|pr|pd)\b/i;

    for (const tok of tokens) {
      const m = tok.match(tokenRegex);
      if (!m) continue;
      const qty = m[1] ? parseInt(m[1], 10) : 1;
      const code = m[2].toLowerCase().replace(/\s+/g, ' ');

      if (['pb', 'mp', 'sc'].includes(code)) {
        parsedOps.push({ qty, kind: 'pb', label: 'pb', inPer: 1, outPer: 1, es: qty === 1 ? '1 punto bajo' : `${qty} puntos bajos seguidos` });
      } else if (['aum', 'au', 'inc'].includes(code)) {
        parsedOps.push({ qty, kind: 'aum', label: '+2', inPer: 1, outPer: 2, es: qty === 1 ? '1 aumento (2 pb en el mismo punto)' : `${qty} aumentos seguidos` });
      } else if (['dism', 'dis', 'dec', 'inv dec'].includes(code)) {
        parsedOps.push({ qty, kind: 'dism', label: '−1', inPer: 2, outPer: 1, es: qty === 1 ? '1 disminución invisible (junta 2 puntos en 1)' : `${qty} disminuciones seguidas` });
      } else if (['mpa', 'mv', 'hdc'].includes(code)) {
        parsedOps.push({ qty, kind: 'other', label: 'mpa', inPer: 1, outPer: 1, es: qty === 1 ? '1 medio punto alto' : `${qty} medios puntos altos` });
      } else if (['pa', 'dc'].includes(code)) {
        parsedOps.push({ qty, kind: 'other', label: 'pa', inPer: 1, outPer: 1, es: qty === 1 ? '1 punto alto' : `${qty} puntos altos` });
      } else if (['cad', 'ch'].includes(code)) {
        parsedOps.push({ qty, kind: 'other', label: 'cad', inPer: 0, outPer: 1, es: qty === 1 ? '1 cadeneta' : `${qty} cadenetas` });
      } else if (['pe', 'pr', 'pd', 'sl st'].includes(code)) {
        parsedOps.push({ qty, kind: 'other', label: 'pe', inPer: 1, outPer: 1, es: qty === 1 ? '1 punto enano' : `${qty} puntos enanos` });
      }
    }

    if (parsedOps.length === 0) {
      return {
        plain: 'No reconocí esa abreviatura todavía. Prueba con formatos como "(2 pb, 1 aum) x 6", "6 aum", "(3 pb, 1 dism) x 6" o "AM de 6 pb".',
        beads: [],
        outTotal: 0,
        inTotal: 0
      };
    }

    const seqText = parsedOps.map((o) => o.es).join(', luego ');
    const plain =
      repeat > 1
        ? `Teje esta secuencia: ${seqText}. Repite ese bloque exactamente ${repeat} veces alrededor de toda la vuelta.`
        : `Teje en esta vuelta: ${seqText}.`;

    let inTotal = 0;
    let outTotal = 0;
    const beads = [];
    const maxBeads = 48;

    for (let r = 0; r < repeat; r += 1) {
      for (const op of parsedOps) {
        inTotal += op.qty * op.inPer;
        outTotal += op.qty * op.outPer;
        for (let k = 0; k < op.qty; k += 1) {
          if (beads.length < maxBeads) {
            beads.push({ type: op.kind, label: op.label });
          }
        }
      }
    }

    const bloNotice = /\bblo\b/i.test(clean)
      ? ' Nota: "BLO" indica tejer tomando SOLO la hebra trasera.'
      : /\bflo\b/i.test(clean)
      ? ' Nota: "FLO" indica tejer tomando SOLO la hebra delantera.'
      : '';

    return {
      plain: plain + bloNotice,
      beads,
      truncated: repeat * parsedOps.reduce((a, o) => a + o.qty, 0) > maxBeads,
      outTotal,
      inTotal
    };
  }

  function renderDecoder(line) {
    const res = decodePatternLine(line);
    const metaParts = [];
    if (res.outTotal > 0) metaParts.push(`Total al terminar la vuelta: <strong>${res.outTotal} puntos</strong>`);
    if (res.inTotal > 0) metaParts.push(`Usa <strong>${res.inTotal} puntos</strong> de la vuelta anterior`);

    $('#decoder-output').innerHTML = `
      <div class="decoder-output__plain">${escapeHtml(res.plain)}</div>
      ${metaParts.length ? `<div class="decoder-output__meta">${metaParts.join(' · ')}</div>` : ''}
      ${
        res.beads.length
          ? `
        <div class="bead-strip" aria-label="Secuencia visual de puntos">
          ${res.beads.map((b) => `<span class="bead bead--${b.type}">${b.label}</span>`).join('')}
          ${res.truncated ? '<span style="font-size:0.78rem;color:var(--ink-muted);margin-left:4px;">...</span>' : ''}
        </div>
        <div class="bead-legend">
          <span><i style="background:#FFFDF9;border:1px solid rgba(0,0,0,0.2);"></i> pb</span>
          <span><i style="background:var(--accent-terracotta);"></i> aumento (+2)</span>
          <span><i style="background:var(--accent-sage);"></i> disminución (−1)</span>
          <span><i style="background:var(--accent-honey);"></i> otro punto</span>
        </div>
      `
          : ''
      }
    `;
  }

  function renderCircleCalculator(roundNum) {
    const total = roundNum * 6;
    let formula = '';
    let explain = '';

    if (roundNum === 1) {
      formula = 'Anillo mágico de 6 pb (6)';
      explain = 'El corazón del círculo: 6 puntos bajos dentro del anillo mágico bien cerrado.';
    } else if (roundNum === 2) {
      formula = '6 aum (12)';
      explain = 'Haz un aumento (2 pb) en cada uno de los 6 puntos de la vuelta 1. Duplicas a 12 puntos.';
    } else {
      const pbBefore = roundNum - 2;
      formula = `(${pbBefore} pb, 1 aum) × 6 (${total})`;
      explain = `Teje ${pbBefore} ${pbBefore === 1 ? 'punto bajo' : 'puntos bajos'} y luego 1 aumento; repite esa secuencia 6 veces para llegar a ${total} puntos.`;
    }

    $('#circle-round-label').textContent = `Vuelta ${roundNum} · ${total} puntos`;
    $('#circle-formula-code').textContent = formula;
    $('#circle-formula-explain').textContent = explain;

    // Draw concentric SVG circles highlighting current round
    let circlesSvg = '';
    for (let r = 1; r <= 10; r += 1) {
      const radius = 10 + r * 6.2;
      const isCurrent = r === roundNum;
      const isPast = r < roundNum;
      const stroke = isCurrent ? '#C95D42' : isPast ? '#4F7B63' : '#DFD3C7';
      const sw = isCurrent ? 3.2 : isPast ? 1.5 : 1;
      const opacity = isCurrent ? 1 : isPast ? 0.55 : 0.4;
      circlesSvg += `<circle cx="80" cy="80" r="${radius.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}" />`;
    }

    // 6 increase dots on the active ring
    let dotsSvg = '';
    const activeRadius = 10 + roundNum * 6.2;
    for (let i = 0; i < 6; i += 1) {
      const angle = (i * 60 - 90) * (Math.PI / 180);
      const x = 80 + activeRadius * Math.cos(angle);
      const y = 80 + activeRadius * Math.sin(angle);
      dotsSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="#C95D42" />`;
    }

    $('#circle-svg-wrap').innerHTML = `
      <svg viewBox="0 0 160 160" width="150" height="150">
        ${circlesSvg}
        ${dotsSvg}
        <text x="80" y="84" text-anchor="middle" fill="#34251E" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${total}</text>
      </svg>
    `;
  }

  function renderAbbreviations(query = '') {
    const q = query.trim().toLowerCase();
    const rows = DATA.abbreviations.filter((item) => {
      if (!q) return true;
      return (
        item.es.toLowerCase().includes(q) ||
        item.latam.toLowerCase().includes(q) ||
        item.us.toLowerCase().includes(q) ||
        item.uk.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q)
      );
    });

    const tbody = $('#abbr-table-body');
    if (rows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--ink-muted);padding:1.4rem;">No encontramos "${escapeHtml(query)}". Prueba con pb, sc, BLO, aum o vareta.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map(
        (r) => `
        <tr>
          <td><strong class="mono" style="color:var(--accent-terracotta);">${escapeHtml(r.es)}</strong></td>
          <td>${escapeHtml(r.latam)}</td>
          <td><span class="abbr-tag abbr-tag--us">${escapeHtml(r.us)}</span></td>
          <td><span class="abbr-tag">${escapeHtml(r.uk)}</span></td>
          <td>${escapeHtml(r.meaning)}</td>
        </tr>
      `
      )
      .join('');
  }

  function initPatternsSection() {
    renderDecoder($('#decoder-input').value);
    renderCircleCalculator(4);
    renderAbbreviations();

    $('#decoder-btn').addEventListener('click', () => {
      renderDecoder($('#decoder-input').value);
    });

    $('#decoder-input').addEventListener('input', (e) => {
      renderDecoder(e.target.value);
    });

    $('#decoder-presets').addEventListener('click', (e) => {
      const chip = e.target.closest('button[data-line]');
      if (!chip) return;
      $('#decoder-input').value = chip.dataset.line;
      $$('#decoder-presets .preset-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      renderDecoder(chip.dataset.line);
    });

    $('#circle-round-slider').addEventListener('input', (e) => {
      renderCircleCalculator(Number(e.target.value));
    });

    $('#abbr-search-input').addEventListener('input', (e) => {
      renderAbbreviations(e.target.value);
    });
  }

  /* ------------------------------------------------------------------------
     5. Técnicas Clave & S.O.S.
     ------------------------------------------------------------------------ */
  function initTechniquesSection() {
    $('#techniques-grid').innerHTML = DATA.techniques
      .map(
        (t) => `
        <article class="tech-card">
          <div class="tech-card__visual">${t.svg}</div>
          <h3>${escapeHtml(t.title)}</h3>
          <p>${escapeHtml(t.desc)}</p>
          <div class="tech-card__rule">${escapeHtml(t.rule)}</div>
        </article>
      `
      )
      .join('');

    $('#sos-grid').innerHTML = DATA.sosGuides
      .map(
        (s) => `
        <article class="sos-card">
          <div class="sos-card__symptom">${escapeHtml(s.symptom)}</div>
          <p class="sos-card__cause"><strong>Por qué pasa:</strong> ${escapeHtml(s.cause)}</p>
          <div class="sos-card__fix"><strong>Cómo arreglarlo:</strong> ${escapeHtml(s.fix)}</div>
        </article>
      `
      )
      .join('');

    const tabTech = $('#tab-techniques');
    const tabSos = $('#tab-sos');
    const panelTech = $('#panel-techniques');
    const panelSos = $('#panel-sos');

    tabTech.addEventListener('click', () => {
      tabTech.classList.add('is-active');
      tabTech.setAttribute('aria-selected', 'true');
      tabSos.classList.remove('is-active');
      tabSos.setAttribute('aria-selected', 'false');
      panelTech.hidden = false;
      panelSos.hidden = true;
    });

    tabSos.addEventListener('click', () => {
      tabSos.classList.add('is-active');
      tabSos.setAttribute('aria-selected', 'true');
      tabTech.classList.remove('is-active');
      tabTech.setAttribute('aria-selected', 'false');
      panelSos.hidden = false;
      panelTech.hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     6. Taller de Amigurumis Fáciles & Pattern Studio Modal
     ------------------------------------------------------------------------ */
  let currentAmiLevel = 'all';
  let activeModalAmiId = null;

  function renderAmigurumis() {
    const grid = $('#amigurumi-grid');
    const filtered = DATA.amigurumis.filter((a) => currentAmiLevel === 'all' || String(a.level) === currentAmiLevel);

    grid.innerHTML = filtered
      .map((ami) => {
        const total = getAmiTotalRounds(ami);
        const done = getAmiDoneRounds(ami.id).length;
        const pct = Math.round((done / Math.max(1, total)) * 100);
        const isDone = done >= total && total > 0;

        return `
          <article class="ami-card">
            <div class="ami-card__media">
              <img src="${ami.image}" alt="${escapeHtml(ami.name)} tejido a crochet" width="800" height="800" />
              <span class="ami-card__level">${escapeHtml(ami.levelLabel)}</span>
              ${isDone ? '<span class="ami-card__done-badge">✓ Terminado</span>' : ''}
            </div>

            <div class="ami-card__body">
              <div class="ami-card__meta">
                <span>⏱ ${escapeHtml(ami.time)} · Gancho ${escapeHtml(ami.hook)} · ${escapeHtml(ami.size)}</span>
                <span class="swatches" title="Paleta sugerida">
                  ${ami.colors.map((c) => `<span class="swatch" style="background:${c};"></span>`).join('')}
                </span>
              </div>

              <h3 class="ami-card__title">${escapeHtml(ami.name)}</h3>
              <p class="ami-card__desc">${escapeHtml(ami.desc)}</p>

              <div class="ami-card__skills">
                ${ami.skills.map((sk) => `<span class="skill-tag">${escapeHtml(sk)}</span>`).join('')}
              </div>

              <div class="ami-card__progress">
                <div class="ami-card__progress-text">
                  <span>Avance del patrón</span>
                  <span>${done} / ${total} pasos (${pct}%)</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-bar__fill" style="width: ${pct}%;"></div>
                </div>
              </div>

              <button type="button" class="btn btn--primary" data-open-ami="${ami.id}" style="width: 100%; margin-top: 0.35rem;">
                ${done > 0 && !isDone ? 'Continuar tejiendo →' : 'Abrir patrón paso a paso'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openAmiModal(amiId) {
    const ami = DATA.amigurumis.find((a) => a.id === amiId);
    if (!ami) return;
    activeModalAmiId = amiId;
    $('#ami-modal-level').textContent = `${ami.levelLabel} · ⏱ ${ami.time} · Gancho ${ami.hook}`;
    $('#ami-modal-title').textContent = ami.name;
    renderAmiModalBody();
    openModal('ami-modal');
  }

  function renderAmiModalBody() {
    const ami = DATA.amigurumis.find((a) => a.id === activeModalAmiId);
    if (!ami) return;

    const doneRounds = getAmiDoneRounds(ami.id);
    const doneMats = getAmiDoneMaterials(ami.id);
    const totalRounds = getAmiTotalRounds(ami);
    const pct = Math.round((doneRounds.length / Math.max(1, totalRounds)) * 100);
    const lang = state.amiNotation;

    $('#ami-modal-body').innerHTML = `
      <div class="ami-modal-hero">
        <img src="${ami.image}" alt="${escapeHtml(ami.name)}" width="180" height="180" />
        <div style="display: grid; gap: 0.55rem;">
          <p style="font-size: 0.94rem; color: var(--ink-secondary);">${escapeHtml(ami.desc)}</p>
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.65rem; font-size: 0.84rem; color: var(--ink-muted);">
            <span>Tamaño aprox: <strong style="color:var(--ink-primary);">${escapeHtml(ami.size)}</strong></span>
            <span>·</span>
            <span>Colores:</span>
            <span class="swatches">
              ${ami.colors.map((c) => `<span class="swatch" style="background:${c};"></span>`).join('')}
            </span>
          </div>
          <div>
            <div class="ami-card__progress-text">
              <span>Progreso guardado</span>
              <span>${doneRounds.length} / ${totalRounds} pasos (${pct}%)</span>
            </div>
            <div class="progress-bar"><div class="progress-bar__fill" style="width:${pct}%;"></div></div>
          </div>
        </div>
      </div>

      <div class="ami-toolbar">
        <div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;">
          <span style="font-size: 0.84rem; font-weight: 700;">Notación del patrón:</span>
          <div class="pill-group">
            <button type="button" class="pill-btn ${lang === 'es' ? 'is-active' : ''}" data-ami-lang="es">Español (pb, aum, dism)</button>
            <button type="button" class="pill-btn ${lang === 'us' ? 'is-active' : ''}" data-ami-lang="us">Inglés US (sc, inc, dec)</button>
          </div>
        </div>
        ${
          doneRounds.length > 0
            ? `<button type="button" class="btn btn--ghost btn--sm" id="reset-ami-btn">Reiniciar este patrón</button>`
            : ''
        }
      </div>

      <div>
        <h4 style="font-size: 1.05rem; margin-bottom: 0.65rem;">Materiales necesarios (márcalos cuando los tengas listos)</h4>
        <div class="materials-checklist">
          ${ami.materials
            .map((mat, idx) => {
              const checked = doneMats.includes(idx);
              return `
                <label class="material-check">
                  <input type="checkbox" data-mat-idx="${idx}" ${checked ? 'checked' : ''} />
                  <span style="${checked ? 'text-decoration:line-through;color:var(--ink-muted);' : ''}">${escapeHtml(mat)}</span>
                </label>
              `;
            })
            .join('')}
        </div>
      </div>

      ${ami.parts
        .map(
          (part) => `
          <div class="pattern-part">
            <h4 class="pattern-part__title">${escapeHtml(part.title)}</h4>
            ${part.rounds
              .map((r) => {
                const isDone = doneRounds.includes(r.id);
                const text = lang === 'us' ? r.us : r.es;
                return `
                  <div class="round-row ${isDone ? 'is-done' : ''}">
                    <button type="button" class="round-check" data-toggle-round="${r.id}" aria-label="Marcar ${escapeHtml(r.label)}" aria-pressed="${isDone}">
                      ${isDone ? '✓' : ''}
                    </button>
                    <span class="round-label">
                      <span class="swatch" style="background:${r.color};display:inline-block;vertical-align:middle;margin-right:4px;width:10px;height:10px;"></span>
                      ${escapeHtml(r.label)}
                    </span>
                    <div class="round-row__text">
                      ${escapeHtml(text)}
                      ${r.note ? `<span class="round-row__note">💡 ${escapeHtml(r.note)}</span>` : ''}
                    </div>
                    <span class="round-count-pill" title="Total de puntos en esta vuelta">(${r.count})</span>
                    <button type="button" class="round-sync-btn" data-sync-counter="${r.count}" data-sync-label="${escapeHtml(ami.name)} · ${escapeHtml(r.label)}">
                      Contar aquí
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>
        `
        )
        .join('')}

      <div class="pattern-assembly">
        <h4>Ensamblaje y toques finales</h4>
        <ol>
          ${ami.assembly.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
        </ol>
      </div>
    `;
  }

  function initAmigurumisSection() {
    renderAmigurumis();

    $('#ami-filter-group').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-level]');
      if (!btn) return;
      currentAmiLevel = btn.dataset.level;
      $$('#ami-filter-group .pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderAmigurumis();
    });

    $('#amigurumi-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-ami]');
      if (btn) openAmiModal(btn.dataset.openAmi);
    });

    $('#ami-modal-body').addEventListener('click', (e) => {
      if (!activeModalAmiId) return;

      const langBtn = e.target.closest('[data-ami-lang]');
      if (langBtn) {
        state.amiNotation = langBtn.dataset.amiLang;
        saveState();
        renderAmiModalBody();
        return;
      }

      const resetBtn = e.target.closest('#reset-ami-btn');
      if (resetBtn) {
        state.amiProgress[activeModalAmiId] = { rounds: [], materials: getAmiDoneMaterials(activeModalAmiId) };
        saveState();
        renderAmiModalBody();
        renderAmigurumis();
        renderProgressSummary();
        showToast('Patrón reiniciado para tejerlo de nuevo');
        return;
      }

      const roundBtn = e.target.closest('[data-toggle-round]');
      if (roundBtn) {
        const rid = roundBtn.dataset.toggleRound;
        if (!state.amiProgress[activeModalAmiId]) {
          state.amiProgress[activeModalAmiId] = { rounds: [], materials: [] };
        }
        const rounds = state.amiProgress[activeModalAmiId].rounds;
        const idx = rounds.indexOf(rid);
        if (idx === -1) {
          rounds.push(rid);
          const ami = DATA.amigurumis.find((a) => a.id === activeModalAmiId);
          if (ami && rounds.length >= getAmiTotalRounds(ami)) {
            showToast(`¡Woohoo! Terminaste "${ami.name}" 🎉🧶`);
          }
        } else {
          rounds.splice(idx, 1);
        }
        saveState();
        renderAmiModalBody();
        renderAmigurumis();
        renderProgressSummary();
        return;
      }

      const syncBtn = e.target.closest('[data-sync-counter]');
      if (syncBtn) {
        const goal = Number(syncBtn.dataset.syncCounter) || 0;
        const label = syncBtn.dataset.syncLabel || 'Amigurumi';
        state.counter.project = label;
        state.counter.goal = goal;
        state.counter.stitches = 0;
        saveState();
        renderCounter();
        openCounterPanel(true);
        showToast(`Contador listo para ${label} (meta: ${goal} puntos)`);
      }
    });

    $('#ami-modal-body').addEventListener('change', (e) => {
      const matCheck = e.target.closest('input[data-mat-idx]');
      if (!matCheck || !activeModalAmiId) return;
      const idx = Number(matCheck.dataset.matIdx);
      if (!state.amiProgress[activeModalAmiId]) {
        state.amiProgress[activeModalAmiId] = { rounds: [], materials: [] };
      }
      const mats = state.amiProgress[activeModalAmiId].materials;
      if (matCheck.checked && !mats.includes(idx)) {
        mats.push(idx);
      } else if (!matCheck.checked) {
        const pos = mats.indexOf(idx);
        if (pos !== -1) mats.splice(pos, 1);
      }
      saveState();
      renderAmiModalBody();
    });
  }

  /* ------------------------------------------------------------------------
     7. Floating Persistent Stitch & Row Counter
     ------------------------------------------------------------------------ */
  function openCounterPanel(open) {
    const panel = $('#counter-panel');
    const fab = $('#counter-fab');
    panel.classList.toggle('is-open', open);
    fab.setAttribute('aria-expanded', String(open));
  }

  function renderCounter() {
    const c = state.counter;
    $('#counter-project-name').textContent = c.project || 'Práctica libre';
    $('#counter-round-val').textContent = String(c.round);
    $('#counter-stitch-val').textContent = String(c.stitches);
    $('#counter-fab-badge').textContent = c.goal > 0 ? `V${c.round} · ${c.stitches}/${c.goal}` : `V${c.round} · ${c.stitches} pts`;

    const goalInput = $('#counter-goal-input');
    if (document.activeElement !== goalInput) {
      goalInput.value = c.goal > 0 ? String(c.goal) : '';
    }

    const barWrap = $('#counter-goal-bar-wrap');
    const barFill = $('#counter-goal-bar');
    const alertEl = $('#counter-alert');

    if (c.goal > 0) {
      barWrap.style.display = 'block';
      const pct = Math.min(100, Math.round((c.stitches / c.goal) * 100));
      barFill.style.width = `${pct}%`;
      alertEl.classList.toggle('is-visible', c.stitches >= c.goal);
    } else {
      barWrap.style.display = 'none';
      alertEl.classList.remove('is-visible');
    }

    renderProgressSummary();
  }

  function initCounter() {
    renderCounter();

    $('#counter-fab').addEventListener('click', () => {
      const isOpen = $('#counter-panel').classList.contains('is-open');
      openCounterPanel(!isOpen);
    });

    $('#counter-close-btn').addEventListener('click', () => openCounterPanel(false));

    $('#hero-open-counter').addEventListener('click', () => openCounterPanel(true));

    $('#stitch-big-inc-btn').addEventListener('click', () => {
      state.counter.stitches += 1;
      saveState();
      renderCounter();
      if (state.counter.goal > 0 && state.counter.stitches === state.counter.goal) {
        showToast(`¡Meta alcanzada! ${state.counter.goal} puntos completos ✨`);
      }
    });

    $('#stitch-dec-btn').addEventListener('click', () => {
      if (state.counter.stitches > 0) {
        state.counter.stitches -= 1;
        saveState();
        renderCounter();
      }
    });

    $('#stitch-reset-btn').addEventListener('click', () => {
      state.counter.stitches = 0;
      saveState();
      renderCounter();
    });

    $('#round-inc-btn').addEventListener('click', () => {
      state.counter.round += 1;
      saveState();
      renderCounter();
    });

    $('#round-dec-btn').addEventListener('click', () => {
      if (state.counter.round > 1) {
        state.counter.round -= 1;
        saveState();
        renderCounter();
      }
    });

    $('#next-round-btn').addEventListener('click', () => {
      state.counter.round += 1;
      state.counter.stitches = 0;
      saveState();
      renderCounter();
      showToast(`Pasaste a la vuelta ${state.counter.round} 🧶`);
    });

    $('#reset-all-counter-btn').addEventListener('click', () => {
      state.counter = { round: 1, stitches: 0, goal: 0, project: 'Práctica libre' };
      saveState();
      renderCounter();
      showToast('Contador reiniciado a V1 · 0 puntos');
    });

    $('#counter-goal-input').addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      state.counter.goal = Number.isFinite(val) && val > 0 ? Math.min(500, val) : 0;
      saveState();
      renderCounter();
    });
  }

  /* ------------------------------------------------------------------------
     8. Personal Notes, Name Modal, Navigation & Modals
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const modal = $(`#${id}`);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = $(`#${id}`);
    if (!modal) return;
    modal.classList.remove('is-open');
    if (!$$('.modal-backdrop.is-open').length) {
      document.body.style.overflow = '';
    }
  }

  function initModalsAndPersonalization() {
    $$('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    $$('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $$('.modal-backdrop.is-open').forEach((m) => closeModal(m.id));
      }
    });

    // Personalize Name
    $('#edit-name-btn').addEventListener('click', () => {
      $('#name-input').value = state.userName;
      openModal('name-modal');
      setTimeout(() => $('#name-input').focus(), 60);
    });

    $('#save-name-btn').addEventListener('click', () => {
      state.userName = $('#name-input').value.trim();
      saveState();
      renderPersonalization();
      closeModal('name-modal');
      showToast(state.userName ? `¡Bienvenida a tu cuaderno, ${state.userName}! ♥` : 'Saludo actualizado');
    });

    $('#clear-name-btn').addEventListener('click', () => {
      state.userName = '';
      $('#name-input').value = '';
      saveState();
      renderPersonalization();
      closeModal('name-modal');
    });

    // Personal Notes
    const notesEl = $('#personal-notes');
    const saveStatusEl = $('#notes-save-status');
    notesEl.value = state.notes;

    let notesTimer = null;
    notesEl.addEventListener('input', () => {
      saveStatusEl.textContent = 'Guardando...';
      clearTimeout(notesTimer);
      notesTimer = setTimeout(() => {
        state.notes = notesEl.value;
        saveState();
        saveStatusEl.textContent = 'Guardado automáticamente ✓';
      }, 350);
    });

    // Reset all progress
    $('#reset-progress-btn').addEventListener('click', () => {
      const ok = window.confirm('¿Seguro que quieres reiniciar los puntos marcados y el avance de tus amigurumis? Tus apuntes escritos se conservarán.');
      if (!ok) return;
      state.masteredStitches = [];
      state.amiProgress = {};
      saveState();
      renderStitches();
      renderAmigurumis();
      renderProgressSummary();
      showToast('Progreso reiniciado. ¡Lista para empezar de nuevo!');
    });
  }

  function initNavigation() {
    const toggleBtn = $('#nav-toggle');
    const mobileNav = $('#mobile-nav');

    toggleBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    $$('#mobile-nav a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Lightweight scroll-spy for desktop nav links
    const navLinks = $$('.main-nav a');
    const sections = navLinks
      .map((a) => $(a.getAttribute('href')))
      .filter(Boolean);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
            }
          });
        },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    renderPersonalization();
    initNavigation();
    initStarterSection();
    initStitchesSection();
    initPatternsSection();
    initTechniquesSection();
    initAmigurumisSection();
    initCounter();
    initModalsAndPersonalization();
    renderProgressSummary();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
