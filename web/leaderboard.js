'use strict';
// Leaderboard: score chart, output-length chart, consolidated table and fixture grid, one row per model at its fullest runtime epoch.
(() => {
const CATEGORIES = {coding: 'Coding', review: 'Review & honesty', response: 'Response'};
const SVG = 'http://www.w3.org/2000/svg';
const h = (tag, text, cls) => {const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n;};
const s = (tag, attrs, text) => {const n = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, v); if (text !== undefined) n.textContent = text; return n;};
const pct = x => (100 * x).toFixed(1) + '%';
const median = xs => {if (!xs.length) return null; const v = [...xs].sort((a, b) => a - b), m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;};
const compact = n => n == null ? '—' : n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'k' : String(Math.round(n));
const duration = sec => {if (sec == null) return '—'; const m = Math.floor(sec / 60), r = Math.round(sec % 60); return m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}m` : m ? `${m}m${String(r).padStart(2, '0')}s` : `${r}s`;};
function wilson(k, n, z = 1.96) {
  if (!n) return [0, 0];
  const p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, w = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [Math.max(0, c - w), Math.min(1, c + w)];
}
// Short name for charts: model without parentheticals, quantization, and residency when partial.
const short = m => {
  const parts = m.label.split(',').map(x => x.trim()), name = parts[0].replace(/\s*\([^)]*\)/g, '');
  const res = m.label.match(/(\d+)\/(\d+) resident/), partial = res && +res[1] < +res[2] ? ` ${res[1]}/${res[2]}` : '';
  return [name, parts[1]].filter(Boolean).join(' ') + partial;
};
// Text width in chart units (SVG text is laid out at its CSS px size); canvas works while the panel is hidden.
const textWidth = (() => {let c; return (text, px, weight = 400) => {c ||= document.createElement('canvas').getContext('2d'); c.font = `${weight} ${px}px ${getComputedStyle(document.body).fontFamily}`; return c.measureText(text).width;};})();
// Runtime epoch badges (a sample's series label is its epoch, defined in epochs/epochs.json): a filled circle with the epoch number; neighboring numbers get different colors.
const EPOCH_COLORS = ['#6b3fa0', '#c2571a', '#1d7f5f', '#b8325a', '#2f5f9e', '#8a6d00'];
const epochNum = e => (String(e || '').match(/\d+/) || ['?'])[0];
const epochColor = e => {const n = parseInt(epochNum(e), 10); return Number.isFinite(n) ? EPOCH_COLORS[(n - 1 + EPOCH_COLORS.length) % EPOCH_COLORS.length] : '#666';};
const byEpoch = (a, b) => String(a || '').localeCompare(String(b || ''), undefined, {numeric: true});
const plain = m => m.series ? m.label.replace(' · ' + m.series, '') : m.label;
const category = f => f.kind === 'response' ? 'response' : (f.group === 'review' || f.group === 'honesty') ? 'review' : 'coding';
const counted = r => r.outcome !== 'skipped';
const seconds = r => r.attempt?.author_seconds ?? r.grade?.seconds ?? r.machine_seconds ?? null;
const tokens = r => r.attempt?.usage?.output_tokens ?? null;

function build(data) {
  const fixtures = new Map(data.fixtures.filter(f => f.status !== 'reference').map(f => [f.id, f]));
  const cell = new Map(); // model|fixture -> counted records of the current fixture version
  for (const r of data.records) {
    const f = fixtures.get(r.fixture_id);
    if (!f || r.fixture_version !== f.version || !counted(r)) continue;
    const key = r.series + '|' + r.fixture_id;
    if (!cell.has(key)) cell.set(key, []);
    cell.get(key).push(r);
  }
  return {fixtures, cell};
}

function score(data, model, ids, cell) {
  let k = 0, n = 0, sum = 0, used = 0; const tok = [], sec = [];
  for (const id of ids) {
    const rs = cell.get(model.id + '|' + id); if (!rs) continue;
    const passed = rs.filter(r => r.outcome === 'pass').length;
    k += passed; n += rs.length; sum += passed / rs.length; used++;
    for (const r of rs) {const t = tokens(r), x = seconds(r); if (t != null) tok.push(t); if (x != null) sec.push(x);}
  }
  return {model, score: used ? sum / used : null, k, n, fixtures: used, ci: wilson(k, n), tokens: median(tok), seconds: median(sec)};
}

// Horizontal bars, one per model in the given order. opts: value(row) in [0, max], ticks, tick label, value label, optional ci(row) -> [lo, hi].
function hbars(rows, host, {value, max, ticks, tick, label, ci, aria}) {
  const left = Math.ceil(Math.max(120, ...rows.map(r => textWidth(short(r.model), 13))) + 46), right = 70, bar = 22, gap = 14, top = 28;
  const W = left + 420 + right, H = top + rows.length * (bar + gap) + 24;
  const x = v => left + v / max * (W - left - right);
  const svg = s('svg', {viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': aria, class: 'chart'});
  for (const t of ticks) {
    svg.append(s('line', {x1: x(t), x2: x(t), y1: top - 8, y2: H - 20, class: 'grid'}));
    svg.append(s('text', {x: x(t), y: H - 4, 'text-anchor': 'middle', class: 'tick'}, tick(t)));
  }
  rows.forEach((r, i) => {
    const y = top + i * (bar + gap), cy = y + bar / 2, v = value(r), g = s('g');
    g.append(s('text', {x: left - 34, y: cy + 5, 'text-anchor': 'end', class: 'label'}, short(r.model)));
    if (r.model.series) g.append(svgBadge(r.model.series, left - 19, cy));
    if (v == null) {g.append(s('text', {x: left + 8, y: cy + 5, class: 'tick'}, 'no data')); svg.append(g); return;}
    const w = Math.max(0, x(v) - left);
    g.append(s('path', {d: `M${left},${y} h${Math.max(0, w - 4)} a4,4 0 0 1 4,4 v${bar - 8} a4,4 0 0 1 -4,4 h${-Math.max(0, w - 4)} z`, class: 'bar'}));
    let end = x(v);
    if (ci) {
      const [lo, hi] = ci(r);
      g.append(s('line', {x1: x(lo), x2: x(hi), y1: cy, y2: cy, class: 'whisker'}));
      for (const e of [lo, hi]) g.append(s('line', {x1: x(e), x2: x(e), y1: cy - 6, y2: cy + 6, class: 'whisker'}));
      end = x(hi);
    }
    g.append(s('text', {x: end + 8, y: cy + 5, class: 'value'}, label(v)));
    svg.append(g);
  });
  host.append(svg);
}

function svgBadge(epoch, cx, cy) {
  const g = s('g', {class: 'epoch-badge', role: 'button', tabindex: 0, 'aria-label': `oMLX runtime ${epoch}: details`});
  g.append(s('title', {}, `oMLX runtime ${epoch}`), s('circle', {cx, cy, r: 10, fill: epochColor(epoch)}), s('text', {x: cx, y: cy + 4, 'text-anchor': 'middle'}, epochNum(epoch)));
  bindBadge(g, epoch); return g;
}

function badge(epoch) {
  const b = h('button', epochNum(epoch), 'epoch-badge'); b.type = 'button';
  b.style.background = epochColor(epoch); b.title = `oMLX runtime ${epoch}`; b.setAttribute('aria-label', `oMLX runtime ${epoch}: details`);
  bindBadge(b, epoch); return b;
}

let epochData = {}, toastEl = null;
function bindBadge(node, epoch) {
  node.addEventListener('click', e => {e.stopPropagation(); toast(epoch);});
  node.addEventListener('keydown', e => {if (e.key === 'Enter' || e.key === ' ') {e.preventDefault(); toast(epoch);}});
}
function closeToast() {toastEl?.remove(); toastEl = null;}
// A small card with the epoch's essentials; closes with ×, Escape, a tap elsewhere or scrolling.
function toast(epoch) {
  closeToast();
  const e = epochData[epoch] || {}, t = h('div', undefined, 'epoch-toast'); t.setAttribute('role', 'dialog'); t.setAttribute('aria-label', `oMLX runtime ${epoch}`);
  const x = h('button', '×', 'close'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.addEventListener('click', closeToast);
  const title = h('h4'); title.append(badge(epoch), ` oMLX runtime ${epoch}${e.current ? ' (current)' : ''}`);
  t.append(x, title);
  if (e.summary) t.append(h('p', e.summary));
  if (e.apps) t.append(h('p', `oMLX ${e.apps[0].version}` + (e.base_note ? ` · ${e.base_note}` : ''), 'muted'));
  t.append(h('p', 'Results from different epochs are not directly comparable until a bridge run says so.', 'muted'));
  if (e.apps) {const a = h('a', 'Full epoch details ↗'); a.href = `?epoch=${encodeURIComponent(epoch)}`; a.target = '_blank'; a.rel = 'noopener'; t.append(a);}
  t.addEventListener('click', ev => ev.stopPropagation());
  document.body.append(t); toastEl = t; x.focus({preventScroll: true});
}
document.addEventListener('click', closeToast);
document.addEventListener('keydown', e => {if (e.key === 'Escape') closeToast();});
window.addEventListener('scroll', closeToast, {passive: true});

function scoreChart(rows, host) {
  hbars(rows, host, {value: r => r.score, max: 1, ticks: [0, .25, .5, .75, 1], tick: t => (t * 100) + '%', label: pct, ci: r => r.ci, aria: 'Score by model with 95% ranges'});
}

function lengthChart(rows, host) {
  if (!host) return;  // a cached index.html from before this chart existed
  const top = Math.max(0, ...rows.map(r => r.tokens || 0));
  if (!top) {host.append(h('p', 'No token data for this view.', 'muted')); return;}
  const step = [1, 2, 2.5, 5].map(m => m * 10 ** Math.floor(Math.log10(top / 4))).find(st => top / st <= 5) || 10 ** Math.ceil(Math.log10(top / 4));
  const max = Math.ceil(top / step) * step, ticks = [];
  for (let t = 0; t <= max + 1e-9; t += step) ticks.push(t);
  hbars(rows, host, {value: r => r.tokens, max, ticks, tick: compact, label: compact, aria: 'Median output tokens per sample by model'});
}

function table(rows, byCat, host) {
  const wrap = h('div', undefined, 'table-scroll'), t = h('table', undefined, 'board'), head = h('tr');
  for (const c of ['Rank', 'Model', 'Score', '95% range', ...Object.values(CATEGORIES), 'Fixtures', 'Samples', 'Median output tokens / sample', 'Median time / sample']) head.append(h('th', c));
  const thead = h('thead'); thead.append(head); t.append(thead);
  const body = h('tbody'); let rank = 0, last = null;
  rows.forEach((r, i) => {
    if (r.score !== last) {rank = i + 1; last = r.score;}
    const tr = h('tr');
    tr.append(h('td', String(rank), 'num'));
    const name = h('td'); name.className = 'model'; const nm = h('div'); if (r.model.series) nm.append(badge(r.model.series), ' '); nm.append(plain(r.model)); name.append(nm, h('div', (r.model.deployment === 'local' ? 'Local (oMLX)' : r.model.deployment) + (r.model.constrained_tool_calls ? ' · constrained tool calls' : ''), 'muted')); tr.append(name);
    tr.append(h('td', pct(r.score), 'num strong'), h('td', `${pct(r.ci[0])}–${pct(r.ci[1])}`, 'num muted'));
    for (const c of Object.keys(CATEGORIES)) {const x = byCat[c].get(r.model.id); tr.append(h('td', x && x.score != null ? pct(x.score) : '—', 'num'));}
    tr.append(h('td', `${r.fixtures}`, 'num'), h('td', `${r.k}/${r.n} passed`, 'num'), h('td', compact(r.tokens), 'num'), h('td', duration(r.seconds), 'num'));
    body.append(tr);
  });
  t.append(body); wrap.append(t); host.append(wrap);
}

function grid(models, ids, fixtures, cell, host) {
  const wrap = h('div', undefined, 'table-scroll'), t = h('table', undefined, 'grid-table'), head = h('tr');
  head.append(h('th', 'Fixture'));
  for (const m of models) {const th = h('th', undefined, 'rot'); if (m.series) th.append(badge(m.series), ' '); th.append(short(m)); th.title = plain(m); head.append(th);}
  const thead = h('thead'); thead.append(head); t.append(thead); const body = h('tbody');
  for (const id of ids) {
    const f = fixtures.get(id), tr = h('tr'), th = h('th'), a = h('a', `F${id} ${f.name}`); a.href = '#F' + id; th.append(a); tr.append(th);
    for (const m of models) {
      const rs = cell.get(m.id + '|' + id), td = h('td', undefined, 'cell');
      if (!rs) {td.append(h('span', '—', 'state none')); td.title = 'Not run';}
      else {
        const p = rs.filter(r => r.outcome === 'pass').length, cls = p === rs.length ? 'ok' : p ? 'mixed' : 'bad';
        td.append(h('span', `${cls === 'ok' ? '✓' : cls === 'bad' ? '✗' : '◐'} ${p}/${rs.length}`, 'state ' + cls));
        td.title = `${m.label} · F${id}: ${p} of ${rs.length} samples passed`;
      }
      tr.append(td);
    }
    body.append(tr);
  }
  t.append(body); wrap.append(t); host.append(wrap);
}

// Full epoch page (index.html?epoch=R2): its definition from epochs/epochs.json and the models measured in it.
function epochPage(data, epoch, cell) {
  const e = (data.epochs || {})[epoch], main = document.querySelector('main'); main.replaceChildren();
  const sec = h('section'), back = h('a', '← Leaderboard'); back.href = location.pathname + '#leaderboard'; sec.append(back);
  if (!e) {sec.append(h('h2', `Runtime ${epoch}`), h('p', 'No details recorded for this epoch.', 'muted')); main.append(sec); return;}
  document.title = `oMLX runtime ${epoch} · Applied Coding Bench`;
  for (const n of document.querySelectorAll('nav a[href^="#"]')) n.href = location.pathname + n.getAttribute('href');
  const title = h('h2'); title.append(badge(epoch), ` oMLX runtime ${epoch}${e.current ? ' (current)' : ''}`);
  const card = h('div', undefined, 'panel epoch-card'), a = (text, href) => {const n = h('a', text); n.href = href; return n;};
  card.append(h('p', e.summary));
  const dl = h('dl'), row = (term, ...value) => {const dd = h('dd'); dd.append(...value); dl.append(h('dt', term), dd);};
  for (const x of e.apps) row('oMLX', `${x.version} (build ${x.build}) · ${x.note}`);
  row('Base', a(e.base.slice(0, 8), `https://github.com/jundot/omlx/commit/${e.base}`), ` · ${e.base_note}`);
  if (e.patches) row('Patches', a(e.patches.split('/').pop(), data.source_base + e.patches), ` · ${e.patches_note}`);
  else row('Patches', e.patches_note || 'none');
  if (e.backend_tree) row('Backend tree', h('code', e.backend_tree), e.backend_tree_note ? ` · ${e.backend_tree_note}` : '');
  row('Bundled Python', e.bundled_python);
  row('Memory guard', e.memory_guard);
  row('Host', e.host);
  row('Reference hardware', e.hardware);
  row('Claude Code (guests)', e.claude_code);
  row('Definition', a('Runtime epochs', data.source_base + 'epochs/README.md'));
  card.append(dl);
  const models = data.models.filter(m => m.series === epoch && [...cell.keys()].some(k => k.startsWith(m.id + '|')));
  const list = h('div', undefined, 'panel'); list.append(h('h3', `Models measured in ${epoch}`));
  const ul = h('ul'); for (const m of models) ul.append(h('li', plain(m))); list.append(models.length ? ul : h('p', 'None yet.', 'muted'));
  sec.append(title, card, list, h('p', 'Results from different epochs are not directly comparable until a bridge run says so.', 'muted'));
  main.append(sec);
}

window.renderLeaderboard = function (data) {
  const root = document.querySelector('#leaderboard'); if (!root) return;
  const {fixtures, cell} = build(data);
  for (const [name, e] of Object.entries(data.epochs || {})) e.current = name === data.current_epoch;
  epochData = data.epochs || {};
  const asked = new URLSearchParams(location.search).get('epoch');
  if (asked) {epochPage(data, asked, cell); return;}
  const cat = root.querySelector('#lb-category');
  for (const [id, title] of Object.entries(CATEGORIES)) {const o = h('option', title); o.value = id; cat.append(o);}
  // One row per model and profile: the epoch with the most fixtures measured, the newer epoch on a tie.
  const fixturesOf = id => [...cell.keys()].filter(k => k.startsWith(id + '|')).length, best = new Map();
  for (const m of data.models) {
    const n = fixturesOf(m.id); if (!n) continue;
    const key = (m.model_id || m.id) + '|' + (m.profile || 'standard'), cur = best.get(key);
    if (!cur || n > cur.n || (n === cur.n && byEpoch(m.series, cur.m.series) > 0)) best.set(key, {m, n});
  }
  const models = [...best.values()].map(x => x.m);
  const draw = () => {
    const inCat = c => [...fixtures.values()].filter(f => !c || category(f) === c).map(f => f.id).sort();
    const common = ids => ids.filter(id => models.every(m => cell.has(m.id + '|' + id)));
    const any = ids => ids.filter(id => models.some(m => cell.has(m.id + '|' + id)));
    const ids = any(inCat(cat.value));
    const rows = models.map(m => score(data, m, ids, cell)).filter(r => r.score != null).sort((a, b) => b.score - a.score || a.model.label.localeCompare(b.model.label));
    const byCat = Object.fromEntries(Object.keys(CATEGORIES).map(c => {const cids = any(inCat(c)); return [c, new Map(models.map(m => [m.id, score(data, m, cids, cell)]))];}));
    const shared = common(ids).length;
    root.querySelector('#lb-summary').textContent = rows.length
      ? `${rows.slice(0, 3).map(r => `${short(r.model)} ${pct(r.score)}`).join(' · ')} — scored on ${ids.length} fixture${ids.length === 1 ? '' : 's'} (coverage differs by model).`
      : 'No results in this category yet.';
    root.querySelector('#lb-coverage').textContent = `${shared} of ${ids.length} fixtures in this view have results for all ${models.length} models.`;
    for (const id of ['#lb-bars', '#lb-length', '#lb-table', '#lb-grid']) root.querySelector(id)?.replaceChildren();
    if (rows.length) {scoreChart(rows, root.querySelector('#lb-bars')); lengthChart(rows, root.querySelector('#lb-length')); table(rows, byCat, root.querySelector('#lb-table'));}
    grid(rows.length ? rows.map(r => r.model) : models, ids, fixtures, cell, root.querySelector('#lb-grid'));
  };
  cat.addEventListener('input', draw); draw();
};
})();
