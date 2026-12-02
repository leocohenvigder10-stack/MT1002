/* MT1002 Revision — single-page app (hash routing, no build step) */
(function () {
  'use strict';
  const TOPICS = (window.TOPICS || []).slice().sort((a, b) => a.id - b.id);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const app = $('#app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const strip = h => String(h || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}\\^_]/g, ' ').replace(/\s+/g, ' ').trim();

  const PAPERS = [
    { id: 'dec24', title: 'Martinmas 2024–25', short: 'Dec 2024', file: 'MT1002_Dec_2024-exam.pdf' },
    { id: 'may25', title: 'Candlemas 2025', short: 'May 2025', file: 'MT1002_May_2025.pdf' },
    { id: 'dec25', title: 'Martinmas 2025–26', short: 'Dec 2025', file: 'MT1002_Dec25-EXAM.pdf' }
  ];
  const PAPER_MS = 2 * 60 * 60 * 1000;

  // Per-topic colour and a typeset "glyph" that stands for the topic
  const LOOK = {
    hyperbolics: { c: '#e8590c', g: String.raw`\int\!\cosh x` },
    matrices: { c: '#7048e8', g: String.raw`\begin{pmatrix}a&b\\c&d\end{pmatrix}` },
    vectors: { c: '#1c7ed6', g: String.raw`\mathbf{a}\times\mathbf{b}` },
    complex: { c: '#d6336c', g: String.raw`re^{i\theta}` },
    proofs: { c: '#2f9e44', g: String.raw`P(k)\Rightarrow P(k{+}1)` },
    series: { c: '#1098ad', g: String.raw`\sum_{n=1}^{\infty} a_n` },
    limits: { c: '#f08c00', g: String.raw`\lim_{x\to a} f(x)` },
    odes: { c: '#4263eb', g: String.raw`y''+py'+qy` }
  };
  const look = t => LOOK[t && t.slug] || { c: '#2456c7', g: '' };
  const setTC = c => document.documentElement.style.setProperty('--tc', c);

  /* ---------------- Data indexes ---------------- */
  const QUESTIONS = [];
  const QBY = {};
  TOPICS.forEach(t => {
    t.sections = t.sections || []; t.questions = t.questions || []; t.formulas = t.formulas || []; t.flashcards = t.flashcards || [];
    t.questions.forEach((q, i) => { q._t = t; q._i = QUESTIONS.length; q.hints = q.hints || []; QUESTIONS.push(q); QBY[q.id] = q; });
  });
  const topicBySlug = s => TOPICS.find(t => t.slug === s);
  const secKey = (t, s) => t.slug + ':' + s.id;
  // Flat study order across all topics, for "next section" paging
  const STUDY = [];
  TOPICS.forEach(t => t.sections.forEach(s => STUDY.push({ t, s })));

  // Past-paper question groups: paper -> qnum -> parts (in file order)
  function paperGroups(pid) {
    const g = {};
    QUESTIONS.filter(q => q.kind === 'exam' && q.paper === pid).forEach(q => { (g[q.qnum] = g[q.qnum] || []).push(q); });
    return Object.keys(g).map(Number).sort((a, b) => a - b).map(n => ({ paper: pid, qnum: n, parts: g[n] }));
  }
  const groupClass = g => Array.from(new Set(g.parts.map(q => q._t.id))).sort((a, b) => a - b).join('+');
  const marksOf = parts => parts.reduce((a, q) => a + (+q.marks || 0), 0);

  /* ---------------- Persistent state ---------------- */
  const KEY = 'mt1002-progress';
  const blank = () => ({ rating: {}, ratedAt: {}, read: {}, scratch: {}, known: {}, attempts: [], run: null });
  let S = blank();
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  function topicStats(t) {
    const secs = t.sections.length, qs = t.questions.length;
    const read = t.sections.filter(s => S.read[secKey(t, s)]).length;
    const rated = t.questions.filter(q => S.rating[q.id] != null);
    const got = rated.filter(q => S.rating[q.id] === 2).length;
    const score = rated.length ? rated.reduce((a, q) => a + S.rating[q.id], 0) / (2 * rated.length) : null;
    const pct = secs + qs ? Math.round(100 * (read + rated.length) / (secs + qs)) : 0;
    return { secs, qs, read, rated: rated.length, got, score, pct };
  }

  /* ---------------- Utilities ---------------- */
  function typeset(el) {
    if (!el || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false, strict: false
      });
    } catch (e) { console.warn(e); }
  }
  function texBlock(tex, display = true) {
    if (window.katex) { try { return window.katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: false }); } catch (e) {} }
    return '<code>' + esc(tex) + '</code>';
  }
  let toastT;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 1800); }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtTime = ms => { ms = Math.max(0, ms); const s = Math.floor(ms / 1000); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };
  const partLabel = q => { if (!q.part) return ''; const p = esc(q.part).replace(/^([a-z])\(/, '$1)('); return '(' + p + (/\)$/.test(p) ? '' : ')'); };
  const kindLabel = q => q.kind === 'exam' ? (q.source || 'Past paper') : q.kind === 'drill' ? 'Extra practice' : (q.source || 'Tutorial');

  /* ---------------- Sidebar ---------------- */
  function renderSidebar(r) {
    const sb = $('#sidebar');
    let h = `<a href="#/" class="${!r.page ? 'active' : ''}">Overview</a>`;
    h += `<div class="sb-group label">Lecture topics — in order taught</div>`;
    TOPICS.forEach(t => {
      const st = topicStats(t);
      const active = r.slug === t.slug;
      h += `<a href="#/t/${t.slug}" class="sb-topic ${active && r.page === 'topic' ? 'active' : ''}"><span class="sb-num" style="--c:${look(t).c}">${t.id}</span><span>${esc(t.short || t.title)}</span><span class="sb-pct">${st.pct}%</span></a>`;
      if (active) {
        h += '<div class="sb-sub">' + t.sections.map(s => `<a href="#/t/${t.slug}/s/${encodeURIComponent(s.id)}" class="${S.read[secKey(t, s)] ? 'read' : ''} ${r.sid === s.id ? 'active' : ''}">${esc(s.id)} ${esc(s.title)}</a>`).join('') +
          `<a href="#/t/${t.slug}/practice" class="${r.page === 'practice' ? 'active' : ''}">Practice questions (${t.questions.length})</a>` +
          `<a href="#/t/${t.slug}/cards" class="${r.page === 'cards' ? 'active' : ''}">Flashcards (${t.flashcards.length})</a></div>`;
      }
    });
    h += `<div class="sb-group label">Exam preparation</div>`;
    h += `<a href="#/papers" class="${r.page === 'papers' || r.page === 'paper' ? 'active' : ''}">Past papers &amp; mock exams</a>`;
    h += `<a href="#/review" class="${r.page === 'review' ? 'active' : ''}">Review queue (${QUESTIONS.filter(q => S.rating[q.id] != null && S.rating[q.id] < 2).length})</a>`;
    h += `<a href="#/formulas" class="${r.page === 'formulas' ? 'active' : ''}">Formula sheet</a>`;
    sb.innerHTML = h;
    typeset(sb);
  }

  /* ---------------- Question card ---------------- */
  function qcard(q, opts = {}) {
    const t = q._t;
    const rating = S.rating[q.id];
    const diff = '•'.repeat(q.difficulty || 1);
    const sec = t.sections.find(s => s.id === q.section);
    const el = document.createElement('article');
    el.className = 'qcard'; el.id = 'q-' + q.id;
    el.style.setProperty('--tc', look(t).c);
    el.innerHTML = `
      <div class="qhead">
        <span class="qsrc">${esc(kindLabel(q))}</span>
        ${q.kind === 'exam' ? '<span class="chip exam">past paper</span>' : q.kind === 'drill' ? '<span class="chip">extra</span>' : '<span class="chip">tutorial</span>'}
        ${opts.showTopic ? `<span class="chip">${esc(t.short || t.title)}</span>` : ''}
        <span class="chip" title="Difficulty">${diff}</span>
        ${rating === 2 ? '<span class="chip good">got it</span>' : rating === 1 ? '<span class="chip mid">partly</span>' : rating === 0 ? '<span class="chip bad">missed</span>' : ''}
        ${q.marks ? `<span class="qmarks">[${q.marks}]</span>` : ''}
      </div>
      ${q.stem ? `<div class="qstem">${q.stem}</div>` : ''}
      <div class="qprompt">${q.prompt || ''}</div>
      <div class="qactions">
        ${q.hints.length ? `<button class="btn ghost" data-act="hint">Hint (${q.hints.length})</button>` : ''}
        <button class="btn" data-act="sol">Show solution</button>
        <button class="btn ghost" data-act="pad">Scratch pad</button>
        ${sec && !opts.hideReview ? `<a class="btn ghost" href="#/t/${t.slug}/s/${encodeURIComponent(sec.id)}">Review §${esc(sec.id)}</a>` : ''}
      </div>
      <div class="hints"></div>
      <textarea class="scratch" hidden placeholder="Working (saved on this device)…">${esc(S.scratch[q.id] || '')}</textarea>
      <div class="solution" hidden><span class="label">Worked solution</span>${q.solution || '<p class="empty">No solution provided.</p>'}
        ${q.answer ? `<div class="answer"><span class="label">Answer</span>${q.answer}</div>` : ''}</div>
      <div class="rate" ${rating == null ? 'hidden' : ''}><span class="label">How did you do?</span>
        <button data-r="2" class="g ${rating === 2 ? 'on' : ''}">Got it</button>
        <button data-r="1" class="m ${rating === 1 ? 'on' : ''}">Partly</button>
        <button data-r="0" class="b ${rating === 0 ? 'on' : ''}">Missed it</button></div>`;
    let shown = 0;
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-act],[data-r]'); if (!b) return;
      if (b.dataset.act === 'hint') {
        if (shown < q.hints.length) {
          const d = document.createElement('div'); d.className = 'hint';
          d.innerHTML = `<span class="label">Hint ${shown + 1}</span>${q.hints[shown]}`;
          $('.hints', el).appendChild(d); typeset(d); shown++;
          b.textContent = shown < q.hints.length ? `Another hint (${q.hints.length - shown})` : 'No more hints';
          if (shown >= q.hints.length) b.disabled = true;
        }
      } else if (b.dataset.act === 'sol') {
        const s = $('.solution', el); s.hidden = !s.hidden; b.textContent = s.hidden ? 'Show solution' : 'Hide solution';
        $('.rate', el).hidden = false;
      } else if (b.dataset.act === 'pad') {
        const p = $('.scratch', el); p.hidden = !p.hidden; if (!p.hidden) p.focus();
      } else if (b.dataset.r != null) {
        const r = +b.dataset.r;
        S.rating[q.id] = r; S.ratedAt[q.id] = Date.now(); save();
        $$('.rate button', el).forEach(x => x.classList.toggle('on', +x.dataset.r === r));
        const head = $('.qhead', el); $$('.chip.good,.chip.mid,.chip.bad', head).forEach(c => c.remove());
        const c = document.createElement('span'); c.className = 'chip ' + ['bad', 'mid', 'good'][r]; c.textContent = ['missed', 'partly', 'got it'][r];
        head.insertBefore(c, $('.qmarks', head));
        renderSidebar(parseRoute());
        if (r < 2 && sec) toast('Added to review queue — revisit §' + sec.id);
      }
    });
    $('.scratch', el).addEventListener('input', e => { S.scratch[q.id] = e.target.value; save(); });
    return el;
  }
  function mountCards(container, qs, opts) {
    if (!qs.length) { container.innerHTML = '<p class="empty">No questions match.</p>'; return; }
    container.innerHTML = '';
    qs.forEach(q => container.appendChild(qcard(q, opts)));
    typeset(container);
  }

  /* Decorative plot for the home hero: axes, grid and a few curves from the course */
  function heroPlot() {
    const W = 900, H = 320, ox = 640, oy = 190, sx = 62, sy = 40;
    const path = (f, a, b) => { let d = '', pen = false; for (let i = 0; i <= 160; i++) { const x = a + (b - a) * i / 160, y = f(x); if (!isFinite(y) || Math.abs(y) > 6) { pen = false; continue; } d += (pen ? 'L' : 'M') + (ox + x * sx).toFixed(1) + ',' + (oy - y * sy).toFixed(1); pen = true; } return d; };
    let grid = '';
    for (let x = ox % 31; x < W; x += 31) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
    for (let y = oy % 20; y < H; y += 20) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    const curves = [
      [Math.cosh, -2.4, 2.4, '#ff922b', 'cosh x', 1.7],
      [Math.sinh, -2.4, 2.4, '#9775fa', 'sinh x', 2.1],
      [Math.tanh, -4, 4, '#4dabf7', 'tanh x', 3.2],
      [x => Math.exp(-0.35 * (x + 4)) * Math.sin(3 * (x + 4)) * 1.8, -4, 4.3, '#63e6be', '', 0]
    ];
    return `<svg class="plot" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <defs><linearGradient id="hfade" x1="0" x2="1"><stop offset="0" stop-color="#0f1b2d" stop-opacity="1"/><stop offset=".45" stop-color="#0f1b2d" stop-opacity=".93"/><stop offset=".7" stop-color="#0f1b2d" stop-opacity=".35"/><stop offset="1" stop-color="#0f1b2d" stop-opacity="0"/></linearGradient></defs>
      <g stroke="#8fb0ff" stroke-opacity=".09" stroke-width="1">${grid}</g>
      <g stroke="#8fb0ff" stroke-opacity=".45" stroke-width="1.2"><line x1="0" y1="${oy}" x2="${W}" y2="${oy}"/><line x1="${ox}" y1="0" x2="${ox}" y2="${H}"/></g>
      ${curves.map(([f, a, b, c, lab, lx]) => `<path d="${path(f, a, b)}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" opacity="${lab ? .95 : .55}"/>` +
        (lab ? `<text x="${ox + lx * sx + 6}" y="${oy - f(lx) * sy - 6}" fill="${c}" font-family="STIX Two Text, serif" font-style="italic" font-size="17">${lab}</text>` : '')).join('')}
      <rect x="0" y="0" width="${W}" height="${H}" fill="url(#hfade)"/>
    </svg>`;
  }

  /* ---------------- Pages ---------------- */
  function pageHome() {
    const totalQ = QUESTIONS.length, exQ = QUESTIONS.filter(q => q.kind === 'exam').length;
    const rated = QUESTIONS.filter(q => S.rating[q.id] != null).length;
    // blueprint: marks per topic per paper
    const bp = TOPICS.map(t => {
      const row = PAPERS.map(p => marksOf(t.questions.filter(q => q.kind === 'exam' && q.paper === p.id)));
      return { t, row, avg: row.reduce((a, b) => a + b, 0) / PAPERS.length };
    });
    const paperTotals = PAPERS.map((p, i) => bp.reduce((a, r) => a + r.row[i], 0));
    const next = STUDY.find(x => !S.read[secKey(x.t, x.s)]);
    const last = S.attempts[S.attempts.length - 1];
    const best = S.attempts.reduce((m, a) => Math.max(m, a.score / a.total), -1);
    app.innerHTML = `
      <section class="hero">${heroPlot()}
        <div class="hero-in">
          <span class="label">St Andrews · School of Mathematics &amp; Statistics</span>
          <h1>MT1002 Mathematics</h1>
          <p>Lecture notes rebuilt section by section, every tutorial-sheet question and every past-paper question — each with hints and a full worked solution. Learn in lecture order, then sit the papers against the clock.</p>
          <div class="btn-row">
            ${next ? `<a class="btn primary" href="#/t/${next.t.slug}/s/${encodeURIComponent(next.s.id)}">Continue · ${esc(next.t.short)} §${esc(next.s.id)}</a>` : '<a class="btn primary" href="#/papers">All sections read — sit a paper</a>'}
            <a class="btn" href="#/papers">Past papers &amp; mock exam</a>
            <a class="btn" href="#/review">Review queue</a>
          </div>
        </div>
      </section>
      <div class="stats">
        <div class="stat"><span class="label">Sections read</span><div class="v">${Object.keys(S.read).length}<small> / ${STUDY.length}</small></div></div>
        <div class="stat"><span class="label">Questions tried</span><div class="v">${rated}<small> / ${totalQ}</small></div></div>
        <div class="stat"><span class="label">Papers sat</span><div class="v">${S.attempts.length}</div></div>
        <div class="stat"><span class="label">Best paper</span><div class="v">${best >= 0 ? Math.round(best * 100) + '<small>%</small>' : '—'}</div></div>
      </div>
      <h2>Course, in lecture order</h2>
      <div class="topic-grid">${TOPICS.map(t => { const st = topicStats(t); const L = look(t); return `
        <a class="tcard" href="#/t/${t.slug}" style="--c:${L.c}"><span class="glyph">${texBlock(L.g, false)}</span>
          <span><span class="n">Topic ${t.id}</span><span class="t">${esc(t.title)}</span>
          <span class="s">${st.secs} sections · ${st.qs} questions · ${t.questions.filter(q => q.kind === 'exam').length} past-paper</span>
          <div class="bar"><i style="width:${st.pct}%"></i></div></span></a>`; }).join('')}</div>
      <h2>What the exam looks like</h2>
      <p>Two hours, all questions compulsory, non-programmable calculator. Every paper so far has had one question per topic below, with the 9-mark second-order ODE always near the end. Marks by topic (from the three papers in this site):</p>
      <table class="blueprint"><thead><tr><th>Topic</th>${PAPERS.map(p => `<th class="num">${p.short}</th>`).join('')}<th class="num">Average</th></tr></thead>
        <tbody>${bp.map(r => `<tr><td><a href="#/t/${r.t.slug}">${esc(r.t.short)}</a></td>${r.row.map(m => `<td class="num">${m || '—'}</td>`).join('')}<td class="num">${r.avg.toFixed(1)}</td></tr>`).join('')}
        <tr><th>Total</th>${paperTotals.map(m => `<th class="num">${m}</th>`).join('')}<th></th></tr></tbody></table>
      <div class="grid2">
        <div class="panel"><h3>Progress</h3>
          <p class="mono" style="font-size:.85rem">${Object.keys(S.read).length}/${STUDY.length} sections read<br>${rated}/${totalQ} questions attempted<br>${exQ} past-paper parts available</p>
          ${last ? `<p class="mono" style="font-size:.85rem">Last paper: ${esc(last.title)} — ${last.score}/${last.total} (${Math.round(100 * last.score / last.total)}%)</p>` : ''}</div>
        <div class="panel"><h3>How to use this</h3>
          <ol style="font-size:.95rem;margin:0"><li>Read a section; try the questions listed at its end.</li><li>Use hints before the solution, then rate yourself honestly.</li><li>Anything rated <em>partly</em> or <em>missed</em> goes to the review queue.</li><li>Finish with full timed papers, then a mixed mock.</li></ol></div>
      </div>`;
  }

  function pageTopic(t) {
    const st = topicStats(t);
    const ex = t.questions.filter(q => q.kind === 'exam');
    const tut = t.questions.filter(q => q.kind !== 'exam');
    app.innerHTML = `
      <div class="crumbs"><a href="#/">MT1002</a> / Topic ${t.id}</div>
      <div class="tbanner"><div><span class="label" style="color:var(--tc)">Topic ${t.id} of ${TOPICS.length}</span><h1>${esc(t.title)}</h1>
        <div class="bar" style="max-width:320px"><i style="width:${st.pct}%"></i></div></div>
        <span class="glyph">${texBlock(look(t).g, false)}</span></div>
      <div class="notes">${t.intro || ''}</div>
      <div class="btn-row">
        ${t.sections[0] ? `<a class="btn primary" href="#/t/${t.slug}/s/${encodeURIComponent((t.sections.find(s => !S.read[secKey(t, s)]) || t.sections[0]).id)}">${st.read ? 'Continue reading' : 'Start reading'}</a>` : ''}
        <a class="btn" href="#/t/${t.slug}/practice">Practice (${t.questions.length})</a>
        <a class="btn ghost" href="#/t/${t.slug}/cards">Flashcards (${t.flashcards.length})</a>
        <a class="btn ghost" href="#/formulas/${t.slug}">Formulas</a>
      </div>
      <p class="mono faint" style="font-size:.78rem">${st.read}/${st.secs} sections read · ${st.rated}/${st.qs} questions attempted${st.score != null ? ' · self-rated ' + Math.round(st.score * 100) + '%' : ''} · notes: ${esc(t.notesFile || '')}</p>
      ${(t.examFocus || []).length ? `<h2>What the past papers ask</h2><ul class="notes">${t.examFocus.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
      <h2>Contents</h2>
      <ul class="toc">${t.sections.map(s => { const n = t.questions.filter(q => q.section === s.id).length; return `<li><a href="#/t/${t.slug}/s/${encodeURIComponent(s.id)}"><span class="no">${esc(s.id)}</span><span>${esc(s.title)}${n ? ` <span class="faint mono" style="font-size:.75rem">· ${n} q</span>` : ''}</span>${S.read[secKey(t, s)] ? '<span class="ok">read</span>' : ''}</a></li>`; }).join('')}</ul>
      <h2>On the past papers</h2>
      ${ex.length ? `<table><thead><tr><th>Paper</th><th>Part</th><th class="num">Marks</th><th>Status</th></tr></thead><tbody>${ex.map(q => `<tr><td>${esc((PAPERS.find(p => p.id === q.paper) || {}).short || q.paper)}</td><td><a href="#/q/${q.id}">Q${q.qnum}${partLabel(q)}</a></td><td class="num">${q.marks || ''}</td><td>${S.rating[q.id] == null ? '<span class="faint">—</span>' : ['<span class="chip bad">missed</span>', '<span class="chip mid">partly</span>', '<span class="chip good">got it</span>'][S.rating[q.id]]}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">None.</p>'}
      <p class="muted">${tut.length} tutorial / extra questions are under <a href="#/t/${t.slug}/practice">Practice</a>.</p>`;
    typeset(app);
  }

  function pageSection(t, sid) {
    const idx = t.sections.findIndex(s => s.id === sid);
    if (idx < 0) return pageTopic(t);
    const s = t.sections[idx];
    const gi = STUDY.findIndex(x => x.t === t && x.s === s);
    const prev = STUDY[gi - 1], next = STUDY[gi + 1];
    const qs = t.questions.filter(q => q.section === s.id);
    const k = secKey(t, s);
    app.innerHTML = `
      <div class="crumbs"><a href="#/">MT1002</a> / <a href="#/t/${t.slug}">${t.id}. ${esc(t.short)}</a> / §${esc(s.id)}</div>
      <h1 class="sec-head"><span class="no">${esc(s.id)}</span><span>${esc(s.title)}</span></h1>
      <div class="notes notes-card">${s.html || ''}</div>
      <div class="btn-row"><button class="btn ${S.read[k] ? '' : 'primary'}" id="markRead">${S.read[k] ? '✓ Marked as understood' : 'Mark section as understood'}</button></div>
      ${qs.length ? `<h2>Practise this section <span class="faint mono" style="font-size:.8rem">(${qs.length})</span></h2><div id="secQs"></div>` : ''}
      <div class="sec-foot">
        ${prev ? `<a href="#/t/${prev.t.slug}/s/${encodeURIComponent(prev.s.id)}">← ${prev.t !== t ? esc(prev.t.short) + ' ' : ''}§${esc(prev.s.id)} ${esc(prev.s.title)}</a>` : '<span></span>'}
        ${next ? `<a href="#/t/${next.t.slug}/s/${encodeURIComponent(next.s.id)}" style="text-align:right">${next.t !== t ? esc(next.t.short) + ' ' : ''}§${esc(next.s.id)} ${esc(next.s.title)} →</a>` : '<a href="#/papers">Past papers →</a>'}
      </div>`;
    $('#markRead').addEventListener('click', e => {
      if (S.read[k]) delete S.read[k]; else S.read[k] = Date.now();
      save(); e.target.textContent = S.read[k] ? '✓ Marked as understood' : 'Mark section as understood';
      e.target.classList.toggle('primary', !S.read[k]); renderSidebar(parseRoute());
    });
    typeset($('.notes', app));
    if (qs.length) mountCards($('#secQs'), qs, { hideReview: true });
  }

  function pagePractice(t) {
    const secs = t.sections.filter(s => t.questions.some(q => q.section === s.id));
    app.innerHTML = `
      <div class="crumbs"><a href="#/">MT1002</a> / <a href="#/t/${t.slug}">${t.id}. ${esc(t.short)}</a> / practice</div>
      <h1>${esc(t.title)} — questions</h1>
      <p class="muted">Every tutorial-sheet question and past-paper part for this topic. Try it on paper first, use a hint if stuck, then compare with the worked solution and rate yourself.</p>
      <div class="filters">
        <select id="fKind"><option value="">All sources</option><option value="exam">Past papers</option><option value="tutorial">Tutorial sheet</option><option value="drill">Extra practice</option></select>
        <select id="fSec"><option value="">All sections</option>${secs.map(s => `<option value="${esc(s.id)}">§${esc(s.id)} ${esc(s.title)}</option>`).join('')}</select>
        <select id="fStat"><option value="">Any status</option><option value="new">Not tried</option><option value="weak">Partly / missed</option><option value="good">Got it</option></select>
        <span id="fCount" class="faint"></span>
      </div>
      <div id="qs"></div>`;
    const go = () => {
      const k = $('#fKind').value, sc = $('#fSec').value, st = $('#fStat').value;
      const qs = t.questions.filter(q => (!k || q.kind === k) && (!sc || q.section === sc) &&
        (!st || (st === 'new' ? S.rating[q.id] == null : st === 'weak' ? S.rating[q.id] != null && S.rating[q.id] < 2 : S.rating[q.id] === 2)));
      $('#fCount').textContent = qs.length + ' shown';
      mountCards($('#qs'), qs);
    };
    $$('.filters select', app).forEach(s => s.addEventListener('change', go));
    go();
  }

  function pageQuestion(id) {
    const q = QBY[id]; if (!q) return pageHome();
    const t = q._t;
    app.innerHTML = `<div class="crumbs"><a href="#/">MT1002</a> / <a href="#/t/${t.slug}">${t.id}. ${esc(t.short)}</a> / question</div><div id="one"></div>
      <div class="btn-row"><a class="btn ghost" href="#/t/${t.slug}/practice">All ${esc(t.short)} questions</a>${q.paper ? `<a class="btn ghost" href="#/paper/${q.paper}">Open the full ${esc((PAPERS.find(p => p.id === q.paper) || {}).short)} paper</a>` : ''}</div>`;
    mountCards($('#one'), [q], { showTopic: true });
  }

  function pageCards(t) {
    let deck = t.flashcards.map((c, i) => ({ c, k: t.slug + ':' + i }));
    let onlyUnknown = false, order = deck.slice(), i = 0, flipped = false;
    app.innerHTML = `
      <div class="crumbs"><a href="#/">MT1002</a> / <a href="#/t/${t.slug}">${t.id}. ${esc(t.short)}</a> / flashcards</div>
      <h1>${esc(t.short)} — flashcards</h1>
      <p class="muted">Say the answer out loud (or write it), then flip. Click the card or press space to flip; ← → to move.</p>
      <div class="fc-wrap"><div class="fc" id="fc"></div>
      <div class="fc-nav"><button class="btn ghost" id="fPrev">← Prev</button><span id="fPos"></span>
        <span><button class="btn ghost" id="fKnow">I knew it</button> <button class="btn ghost" id="fNext">Next →</button></span></div>
      <div class="btn-row" style="justify-content:center"><button class="btn ghost" id="fShuf">Shuffle</button><button class="btn ghost" id="fUnk">Only cards I didn't know</button></div></div>`;
    if (!deck.length) { $('#fc').innerHTML = '<p class="empty">No flashcards for this topic.</p>'; return; }
    const draw = () => {
      if (!order.length) { $('#fc').innerHTML = '<p>All cards known. <br><span class="faint">Turn off the filter to see them again.</span></p>'; $('#fPos').textContent = ''; return; }
      i = (i + order.length) % order.length;
      const d = order[i];
      $('#fc').innerHTML = `<div class="side">${flipped ? 'Answer' : 'Prompt'}</div><div>${flipped ? d.c.back : d.c.front}</div>`;
      $('#fPos').textContent = `${i + 1} / ${order.length}${S.known[d.k] ? ' · known' : ''}`;
      $('#fKnow').textContent = S.known[d.k] ? 'Mark unknown' : 'I knew it';
      typeset($('#fc'));
    };
    const rebuild = () => { order = deck.filter(d => !onlyUnknown || !S.known[d.k]); i = 0; flipped = false; draw(); };
    $('#fc').onclick = () => { flipped = !flipped; draw(); };
    $('#fPrev').onclick = () => { i--; flipped = false; draw(); };
    $('#fNext').onclick = () => { i++; flipped = false; draw(); };
    $('#fKnow').onclick = () => { const d = order[i]; if (!d) return; if (S.known[d.k]) delete S.known[d.k]; else S.known[d.k] = 1; save(); if (onlyUnknown && S.known[d.k]) { order.splice(i, 1); flipped = false; } else { i++; flipped = false; } draw(); };
    $('#fShuf').onclick = () => { order = shuffle(order); i = 0; flipped = false; draw(); };
    $('#fUnk').onclick = e => { onlyUnknown = !onlyUnknown; e.target.classList.toggle('primary', onlyUnknown); rebuild(); };
    keyHandler = e => { if (e.key === ' ') { e.preventDefault(); flipped = !flipped; draw(); } else if (e.key === 'ArrowRight') { i++; flipped = false; draw(); } else if (e.key === 'ArrowLeft') { i--; flipped = false; draw(); } };
    draw();
  }

  function pageFormulas(slug) {
    app.innerHTML = `<div class="crumbs"><a href="#/">MT1002</a> / formula sheet</div><h1>Formula sheet</h1>
      <p class="muted">Results from the lecture notes you are expected to know. No formula sheet is provided in the exam.</p>` +
      TOPICS.map(t => `<h2 id="f-${t.slug}">${t.id}. ${esc(t.title)}</h2><div class="fsheet">${t.formulas.map(f => `<div class="frow"><div class="fn">${esc(f.name)}</div><div class="ft">${texBlock(f.tex, true)}</div></div>`).join('') || '<p class="empty">—</p>'}</div>`).join('');
    if (slug) { const el = $('#f-' + slug); if (el) setTimeout(() => el.scrollIntoView(), 0); }
  }

  function pageReview() {
    const weak = QUESTIONS.filter(q => S.rating[q.id] != null && S.rating[q.id] < 2).sort((a, b) => (S.rating[a.id] - S.rating[b.id]) || (a._t.id - b._t.id) || ((S.ratedAt[a.id] || 0) - (S.ratedAt[b.id] || 0)));
    const rows = TOPICS.map(t => ({ t, st: topicStats(t) })).filter(r => r.st.rated);
    rows.sort((a, b) => a.st.score - b.st.score);
    // sections behind weak questions
    const secCount = {};
    weak.forEach(q => { const k = q._t.slug + '|' + q.section; secCount[k] = (secCount[k] || 0) + 1; });
    const weakSecs = Object.entries(secCount).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, n]) => { const [sl, id] = k.split('|'); const t = topicBySlug(sl); const s = t && t.sections.find(x => x.id === id); return s ? { t, s, n } : null; }).filter(Boolean);
    app.innerHTML = `<div class="crumbs"><a href="#/">MT1002</a> / review</div><h1>Review queue</h1>
      <p class="muted">Questions you rated <em>missed</em> or <em>partly</em>, missed first. Re-read the linked section, then redo the question without the solution. Rate it <em>got it</em> to clear it.</p>
      ${rows.length ? `<h2>Self-rated mastery by topic</h2><table><thead><tr><th>Topic</th><th class="num">Tried</th><th class="num">Got it</th><th class="num">Score</th></tr></thead><tbody>${rows.map(r => `<tr><td><a href="#/t/${r.t.slug}">${esc(r.t.short)}</a></td><td class="num">${r.st.rated}/${r.st.qs}</td><td class="num">${r.st.got}</td><td class="num">${Math.round(r.st.score * 100)}%</td></tr>`).join('')}</tbody></table>` : ''}
      ${weakSecs.length ? `<h2>Sections to re-read</h2><ul class="toc">${weakSecs.map(x => `<li><a href="#/t/${x.t.slug}/s/${encodeURIComponent(x.s.id)}"><span class="no">${esc(x.s.id)}</span><span>${esc(x.t.short)} — ${esc(x.s.title)}</span><span class="ok" style="color:var(--bad)">${x.n} weak</span></a></li>`).join('')}</ul>` : ''}
      <h2>Questions (${weak.length})</h2><div id="rq"></div>`;
    if (!weak.length) $('#rq').innerHTML = '<p class="empty">Nothing in the queue. Rate questions after attempting them and the weak ones will collect here.</p>';
    else mountCards($('#rq'), weak, { showTopic: true });
  }

  /* ---------------- Papers & mock exams ---------------- */
  function buildMock() {
    const all = [].concat(...PAPERS.map(p => paperGroups(p.id)));
    const byClass = {};
    all.forEach(g => { const c = groupClass(g); (byClass[c] = byClass[c] || []).push(g); });
    // order slots by the average position they hold on the real papers
    const pos = {};
    all.forEach(g => { const c = groupClass(g); (pos[c] = pos[c] || []).push(g.qnum); });
    const classes = Object.keys(byClass).sort((a, b) => (pos[a].reduce((x, y) => x + y, 0) / pos[a].length) - (pos[b].reduce((x, y) => x + y, 0) / pos[b].length));
    return classes.map(c => { const g = byClass[c][Math.floor(Math.random() * byClass[c].length)]; return { paper: g.paper, qnum: g.qnum }; });
  }
  function runGroups(run) {
    return run.groups.map(ref => { const g = paperGroups(ref.paper).find(x => x.qnum === ref.qnum); return g; }).filter(Boolean);
  }

  function pagePapers() {
    const hist = S.attempts.slice().reverse();
    app.innerHTML = `<div class="crumbs"><a href="#/">MT1002</a> / papers</div><h1>Past papers &amp; mock exams</h1>
      <p class="muted">Sit a paper as in the exam: 2 hours, all questions, working on paper. When you finish (or time runs out) the worked solutions appear and you award yourself marks part by part. Your score and which topics lost marks are saved.</p>
      ${S.run && !S.run.finished ? `<div class="panel"><strong>In progress:</strong> ${esc(S.run.title)} — <a href="#/paper/${S.run.id}">resume</a></div>` : ''}
      <h2>Past papers</h2>
      <table><thead><tr><th>Paper</th><th class="num">Questions</th><th class="num">Marks</th><th>Best</th><th></th></tr></thead><tbody>
      ${PAPERS.map(p => { const gs = paperGroups(p.id); const tot = gs.reduce((a, g) => a + marksOf(g.parts), 0); const best = S.attempts.filter(a => a.id === p.id).reduce((m, a) => Math.max(m, a.score / a.total), -1);
        return `<tr><td>${esc(p.title)}<br><span class="faint mono" style="font-size:.72rem">${esc(p.file)}</span></td><td class="num">${gs.length}</td><td class="num">${tot}</td><td>${best >= 0 ? Math.round(best * 100) + '%' : '—'}</td><td><a class="btn ghost" href="#/paper/${p.id}">Open</a></td></tr>`; }).join('')}
      </tbody></table>
      <h2>Mock exam</h2>
      <p>A fresh paper with the same structure: for each slot on the real paper (complex numbers, matrices, proof, series, …) one complete question is drawn at random from the three past papers, so the mix changes each time.</p>
      <div class="btn-row"><button class="btn primary" id="newMock">Generate a mock paper</button></div>
      <h2>History</h2>
      ${hist.length ? `<table><thead><tr><th>Date</th><th>Paper</th><th class="num">Score</th><th>Weakest topic</th></tr></thead><tbody>${hist.map(a => { const w = Object.entries(a.perTopic || {}).filter(([, v]) => v[1]).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1])[0]; const wt = w && TOPICS.find(t => t.slug === w[0]);
        return `<tr><td class="mono" style="font-size:.8rem">${new Date(a.date).toLocaleDateString()}</td><td>${esc(a.title)}</td><td class="num">${a.score}/${a.total} (${Math.round(100 * a.score / a.total)}%)</td><td>${wt ? `<a href="#/t/${wt.slug}">${esc(wt.short)}</a> ${w[1][0]}/${w[1][1]}` : '—'}</td></tr>`; }).join('')}</tbody></table>` : '<p class="empty">No attempts yet.</p>'}`;
    $('#newMock').onclick = () => {
      if (S.run && !S.run.finished && !confirm('Discard the paper in progress?')) return;
      S.run = { id: 'mock', title: 'Mock paper ' + new Date().toLocaleDateString(), groups: buildMock(), start: null, finished: false, marks: {}, mode: 'timed' }; save();
      location.hash = '#/paper/mock';
    };
  }

  let timerInt = null;
  function pagePaper(pid) {
    const isMock = pid === 'mock';
    const P = PAPERS.find(p => p.id === pid);
    if (!isMock && !P) return pagePapers();
    if (isMock && !(S.run && S.run.id === 'mock')) { location.hash = '#/papers'; return; }
    let run = S.run && S.run.id === pid ? S.run : null;
    const groups = run ? runGroups(run) : paperGroups(pid);
    const total = groups.reduce((a, g) => a + marksOf(g.parts), 0);
    const title = isMock ? run.title : P.title;

    const header = `<div class="crumbs"><a href="#/">MT1002</a> / <a href="#/papers">papers</a> / ${esc(isMock ? 'mock' : P.short)}</div>
      <div class="paper-head"><span class="label">School of Mathematics &amp; Statistics · MT1002 Mathematics</span><h1>${esc(title)}</h1>
      <span class="mono" style="font-size:.8rem">2 hours · attempt ALL questions · ${total} marks${isMock ? ' · questions drawn from ' + Array.from(new Set(groups.map(g => (PAPERS.find(p => p.id === g.paper) || {}).short))).join(', ') : ''}</span></div>`;

    if (!run || (!run.start && !run.finished)) {
      app.innerHTML = header + `
        <p>Choose how to work through this paper.</p>
        <div class="grid2">
          <div class="panel"><h3>Exam conditions</h3><p>2-hour countdown. Solutions stay hidden until you finish; then mark yourself part by part.</p><button class="btn primary" id="startTimed">Start timed paper</button></div>
          <div class="panel"><h3>Study mode</h3><p>No timer. Hints and solutions available on every part; rate yourself as you go.</p><button class="btn" id="startStudy">Open in study mode</button></div>
        </div>
        <h2>Questions on this paper</h2>
        <table><thead><tr><th>Q</th><th>Topic</th><th class="num">Marks</th></tr></thead><tbody>${groups.map((g, i) => `<tr><td>${isMock ? i + 1 : g.qnum}${isMock ? ` <span class="faint mono" style="font-size:.72rem">(${esc((PAPERS.find(p => p.id === g.paper) || {}).short)} Q${g.qnum})</span>` : ''}</td><td>${Array.from(new Set(g.parts.map(q => q._t.short))).join(' + ')}</td><td class="num">${marksOf(g.parts)}</td></tr>`).join('')}</tbody></table>`;
      const begin = mode => {
        if (S.run && !S.run.finished && S.run.id !== pid && !confirm('Discard the other paper in progress (' + S.run.title + ')?')) return;
        S.run = Object.assign(run || { id: pid, title, groups: groups.map(g => ({ paper: g.paper, qnum: g.qnum })), marks: {}, finished: false }, { start: Date.now(), mode });
        save(); pagePaper(pid);
      };
      $('#startTimed').onclick = () => begin('timed');
      $('#startStudy').onclick = () => begin('study');
      return;
    }

    if (run.mode === 'study') {
      app.innerHTML = header + `<div class="btn-row"><button class="btn ghost" id="endStudy">Close paper</button></div><div id="pp"></div>`;
      const box = $('#pp');
      groups.forEach((g, i) => {
        const h = document.createElement('h2'); h.textContent = 'Question ' + (isMock ? i + 1 : g.qnum) + '  [' + marksOf(g.parts) + ' marks]'; box.appendChild(h);
        g.parts.forEach(q => box.appendChild(qcard(q, { showTopic: true })));
      });
      typeset(box);
      $('#endStudy').onclick = () => { S.run = null; save(); location.hash = '#/papers'; };
      return;
    }

    // Timed / marking view
    const finished = run.finished;
    let h = header;
    if (!finished) h += `<div class="timer" id="timer"></div><div class="btn-row"><button class="btn primary" id="finish">Finish &amp; mark</button><button class="btn ghost" id="abandon">Abandon</button></div>`;
    else {
      const sc = scoreRun(run, groups);
      h += `<div class="scorebox"><span class="label">Your mark</span><div class="big">${sc.score} / ${sc.total} <span class="muted" style="font-size:1rem">(${sc.total ? Math.round(100 * sc.score / sc.total) : 0}%)</span></div>
        <p class="mono" style="font-size:.8rem;margin:.4em 0 0">${sc.unmarked ? sc.unmarked + ' parts not yet marked — award marks below. ' : ''}${Object.entries(sc.perTopic).map(([s, v]) => esc((topicBySlug(s) || {}).short) + ' ' + v[0] + '/' + v[1]).join(' · ')}</p>
        <div class="btn-row"><button class="btn primary" id="saveScore">${run.saved ? 'Update saved score' : 'Save score to history'}</button><a class="btn ghost" href="#/papers">Back to papers</a><button class="btn ghost" id="closeRun">Close paper</button></div></div>`;
    }
    h += '<div id="pp" class="paper"></div>';
    app.innerHTML = h;
    const box = $('#pp');
    groups.forEach((g, i) => {
      const seen = new Set();
      const d = document.createElement('section'); d.className = 'pq';
      let inner = `<span class="pq-n">${isMock ? i + 1 : g.qnum}.</span>${isMock ? `<span class="faint mono" style="font-size:.72rem">[${esc((PAPERS.find(p => p.id === g.paper) || {}).short)} Q${g.qnum}]</span>` : ''}`;
      g.parts.forEach(q => {
        let stem = '';
        if (q.stem) {
          // parts often repeat earlier context; print only sentences not already shown in this question
          const blocks = q.stem.replace(/<\/?p>/g, '\n').split('\n').map(x => x.trim()).filter(Boolean);
          const keep = [];
          blocks.forEach(b => {
            const sents = /<(div|svg|table|ol|ul)/.test(b) ? [b] : b.split(/(?<=[.:])\s+(?=[A-Z(\\])/);
            const fresh = sents.filter(x => { const k = strip(x).toLowerCase(); if (!k || seen.has(k)) return false; seen.add(k); return true; });
            if (fresh.length) keep.push('<p>' + fresh.join(' ') + '</p>');
          });
          if (keep.length) stem = `<div class="qstem" style="color:var(--ink)">${keep.join('')}</div>`;
        }
        const m = run.marks[q.id];
        inner += `${stem}<div class="ppart" data-q="${q.id}"><span class="pl">${partLabel(q)}</span><div class="pbody">${q.prompt}
          ${finished ? `<div class="solution"><span class="label">Worked solution</span>${q.solution}${q.answer ? `<div class="answer"><span class="label">Answer</span>${q.answer}</div>` : ''}</div>
          <div class="markbar">${q.marks ? `<span class="label">Award marks</span>${Array.from({ length: +q.marks + 1 }, (_, k) => `<button data-m="${k}" class="${m === k ? 'on' : ''}">${k}</button>`).join('')}` : '<span class="label">Marks shared with the next part</span>'}
          <a class="review-link" href="#/t/${q._t.slug}/s/${encodeURIComponent(q.section)}">review §${esc(q.section)}</a></div>` : ''}
          </div><span class="pm">${q.marks ? "[" + q.marks + "]" : ""}</span></div>`;
      });
      d.innerHTML = inner; box.appendChild(d);
    });
    typeset(box);

    if (!finished) {
      const tick = () => {
        const left = run.start + PAPER_MS - Date.now();
        const el = $('#timer'); if (!el) { clearInterval(timerInt); return; }
        el.textContent = fmtTime(left) + ' left'; el.classList.toggle('low', left < 10 * 60 * 1000);
        if (left <= 0) { clearInterval(timerInt); toast('Time is up'); run.finished = true; run.elapsed = PAPER_MS; save(); pagePaper(pid); }
      };
      clearInterval(timerInt); timerInt = setInterval(tick, 1000); tick();
      $('#finish').onclick = () => { if (!confirm('Finish and reveal the solutions?')) return; run.finished = true; run.elapsed = Date.now() - run.start; save(); clearInterval(timerInt); pagePaper(pid); window.scrollTo(0, 0); };
      $('#abandon').onclick = () => { if (!confirm('Abandon this attempt?')) return; S.run = null; save(); clearInterval(timerInt); location.hash = '#/papers'; };
    } else {
      box.addEventListener('click', e => {
        const b = e.target.closest('[data-m]'); if (!b) return;
        const qid = b.closest('.ppart').dataset.q; const q = QBY[qid]; const k = +b.dataset.m;
        run.marks[qid] = k;
        const full = +q.marks || 1; S.rating[qid] = k >= full ? 2 : k > 0 ? 1 : 0; S.ratedAt[qid] = Date.now();
        save();
        $$('button', b.parentNode).forEach(x => x.classList.toggle('on', x === b));
        const sc = scoreRun(run, groups);
        $('.scorebox .big').innerHTML = `${sc.score} / ${sc.total} <span class="muted" style="font-size:1rem">(${Math.round(100 * sc.score / sc.total)}%)</span>`;
        $('.scorebox p').textContent = (sc.unmarked ? sc.unmarked + ' parts not yet marked — award marks below. ' : '') + Object.entries(sc.perTopic).map(([s, v]) => (topicBySlug(s) || {}).short + ' ' + v[0] + '/' + v[1]).join(' · ');
      });
      $('#saveScore').onclick = () => {
        const sc = scoreRun(run, groups);
        const rec = { id: pid, title, score: sc.score, total: sc.total, perTopic: sc.perTopic, date: Date.now(), elapsed: run.elapsed };
        if (run.saved != null && S.attempts[run.saved]) S.attempts[run.saved] = rec; else { S.attempts.push(rec); run.saved = S.attempts.length - 1; }
        save(); toast('Score saved'); $('#saveScore').textContent = 'Update saved score'; renderSidebar(parseRoute());
      };
      $('#closeRun').onclick = () => { S.run = null; save(); location.hash = '#/papers'; };
    }
  }
  function scoreRun(run, groups) {
    let score = 0, total = 0, unmarked = 0; const perTopic = {};
    groups.forEach(g => g.parts.forEach(q => {
      const m = +q.marks || 0; if (!m) return; total += m;
      const got = run.marks[q.id]; if (got == null) unmarked++; else score += got;
      const k = q._t.slug; perTopic[k] = perTopic[k] || [0, 0]; perTopic[k][1] += m; perTopic[k][0] += got || 0;
    }));
    return { score, total, unmarked, perTopic };
  }

  /* ---------------- Search ---------------- */
  let SEARCH = null;
  function buildSearch() {
    SEARCH = [];
    TOPICS.forEach(t => {
      t.sections.forEach(s => SEARCH.push({ kind: 'Notes · ' + t.short + ' §' + s.id, title: s.title, text: strip(s.html), href: `#/t/${t.slug}/s/${encodeURIComponent(s.id)}` }));
      t.questions.forEach(q => SEARCH.push({ kind: (q.kind === 'exam' ? 'Past paper · ' : 'Question · ') + t.short, title: kindLabel(q), text: strip((q.stem || '') + ' ' + q.prompt), href: `#/q/${q.id}` }));
      t.formulas.forEach(f => SEARCH.push({ kind: 'Formula · ' + t.short, title: f.name, text: f.tex, href: `#/formulas/${t.slug}` }));
    });
  }
  function openSearch() {
    if (!SEARCH) buildSearch();
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal"><input placeholder="Search notes, questions, formulas…  (e.g. integrating factor, ratio test, cosh)" autofocus><div class="results"></div></div>`;
    document.body.appendChild(bg);
    const inp = $('input', bg), res = $('.results', bg);
    let sel = 0, hits = [];
    const close = () => bg.remove();
    const draw = () => {
      const qs = inp.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      if (!qs.length) { res.innerHTML = '<div class="pad faint mono" style="font-size:.8rem">Type to search. Enter opens the highlighted result; Esc closes.</div>'; hits = []; return; }
      hits = SEARCH.map(x => { const hay = (x.title + ' ' + x.text).toLowerCase(); let sc = 0; for (const w of qs) { const i = hay.indexOf(w); if (i < 0) return null; sc += (x.title.toLowerCase().includes(w) ? 5 : 1); } return { x, sc, i: hay.indexOf(qs[0]) }; }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 40);
      sel = 0;
      res.innerHTML = hits.length ? hits.map((h, k) => { const txt = h.x.text; const i = Math.max(0, txt.toLowerCase().indexOf(qs[0]) - 50); return `<a class="res ${k === sel ? 'sel' : ''}" href="${h.x.href}"><span class="label">${esc(h.x.kind)}</span><span class="rt">${esc(h.x.title)}</span><div class="snip">${esc((i ? '…' : '') + txt.slice(i, i + 150))}…</div></a>`; }).join('') : '<div class="pad empty">No matches.</div>';
      $$('.rt', res).forEach(typeset);
    };
    inp.addEventListener('input', draw);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(hits.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); $$('.res', res).forEach((r, k) => r.classList.toggle('sel', k === sel)); const r = $$('.res', res)[sel]; if (r) r.scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter' && hits[sel]) { location.hash = hits[sel].x.href; close(); }
    });
    bg.addEventListener('click', e => { if (e.target === bg || e.target.closest('.res')) close(); });
    draw(); inp.focus();
  }

  /* ---------------- Progress modal ---------------- */
  function openData() {
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal"><div class="pad"><h3 style="margin-top:0">Progress</h3>
      <p class="muted" style="font-size:.95rem">Progress is stored in this browser only. Export it to move it to another device.</p>
      <div class="btn-row"><button class="btn" id="dExp">Export file</button><label class="btn ghost">Import file<input type="file" accept=".json,application/json" hidden id="dImp"></label><button class="btn ghost" id="dReset">Reset all progress</button><button class="btn ghost" id="dClose">Close</button></div></div></div>`;
    document.body.appendChild(bg);
    const close = () => bg.remove();
    bg.addEventListener('click', e => { if (e.target === bg) close(); });
    $('#dClose', bg).onclick = close;
    $('#dExp', bg).onclick = () => { const b = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mt1002-progress.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
    $('#dImp', bg).onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(txt => { try { S = Object.assign(blank(), JSON.parse(txt)); save(); toast('Progress imported'); close(); route(); } catch (err) { alert('That file could not be read.'); } }); };
    $('#dReset', bg).onclick = () => { if (confirm('Clear all ratings, read marks, scratch work, flashcards and paper history on this device?')) { S = blank(); save(); toast('Progress reset'); close(); route(); } };
  }

  /* ---------------- Router ---------------- */
  let keyHandler = null;
  function parseRoute() {
    const p = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    if (!p[0]) return {};
    if (p[0] === 't') return { page: p[2] === 's' ? 'section' : p[2] || 'topic', slug: p[1], sid: p[3] };
    if (p[0] === 'paper') return { page: 'paper', pid: p[1] };
    if (p[0] === 'q') return { page: 'q', qid: p[1], slug: QBY[p[1]] && QBY[p[1]]._t.slug };
    if (p[0] === 'formulas') return { page: 'formulas', slug: p[1] };
    return { page: p[0] };
  }
  function route() {
    const r = parseRoute();
    keyHandler = null; clearInterval(timerInt);
    document.body.classList.remove('sb-open');
    renderSidebar(r);
    const t = r.slug && topicBySlug(r.slug);
    setTC(t ? look(t).c : '#2456c7');
    if (r.page === 'topic' && t) pageTopic(t);
    else if (r.page === 'section' && t) pageSection(t, r.sid);
    else if (r.page === 'practice' && t) pagePractice(t);
    else if (r.page === 'cards' && t) pageCards(t);
    else if (r.page === 'q') pageQuestion(r.qid);
    else if (r.page === 'papers') pagePapers();
    else if (r.page === 'paper') pagePaper(r.pid);
    else if (r.page === 'review') pageReview();
    else if (r.page === 'formulas') pageFormulas(r.slug);
    else pageHome();
    // titles and labels may contain TeX; typeset any that were not covered by the page's own pass
    $$('h1, h2, .crumbs, .toc, .sec-foot, .topic-list, .fn, td, .btn, .qsrc', app).forEach(el => { if (el.textContent.includes('\\(') && !el.querySelector('.katex')) typeset(el); });
    if (r.page !== 'formulas') window.scrollTo(0, 0);
    const a = $('#sidebar a.active'); if (a) a.scrollIntoView({ block: 'nearest' });
  }

  $('#sbToggle').onclick = () => document.body.classList.toggle('sb-open');
  $('#scrim').onclick = () => document.body.classList.remove('sb-open');
  $('#searchBtn').onclick = openSearch;
  $('#dataBtn').onclick = openData;
  $('#themeBtn').onclick = () => {
    const cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nx = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nx); try { localStorage.setItem('mt1002-theme', nx); } catch (e) {}
  };
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (e.key === '/' && !typing && !$('.modal-bg')) { e.preventDefault(); openSearch(); return; }
    if (keyHandler && !typing && !$('.modal-bg')) keyHandler(e);
  });
  window.addEventListener('hashchange', route);
  route();
})();
