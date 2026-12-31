import { sections, stories, live, mostRead } from './data.js';
import { art } from './art.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem('nl:' + key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem('nl:' + key, JSON.stringify(value)); } catch { /* storage blocked */ } },
};
const byId = id => stories.find(s => s.id === id);
const newest = [...stories].sort((a, b) => a.mins - b.mins);
const ago = m => m < 60 ? `${m} min ago` : `${Math.floor(m / 60)} hr ago`;
const link = s => `#/story/${s.id}`;
const main = $('#main');

const savedRaw = store.get('saved', []);
let saved = Array.isArray(savedRaw) ? savedRaw.filter(byId) : [];
let size = Number(store.get('size', 1)) || 1;

/* ---------- Components ---------- */
const saveBtn = s => `<button class="save" data-save="${s.id}" aria-pressed="${saved.includes(s.id)}" aria-label="Save: ${esc(s.title)}"><svg viewBox="0 0 24 24"><path d="M6 3.5h12v17l-6-4.5-6 4.5z"/></svg></button>`;
const meta = s => `<div class="meta"><b>${sections[s.section]}</b><span>${ago(s.mins)}</span><span>${s.read} min read</span>${saveBtn(s)}</div>`;
const pic = (s, cls = '') => s.art ? `<div class="pic ${cls}">${art(s.art)}</div>` : '';
const card = s => `<article class="card ${s.art ? '' : 'text'}">${pic(s)}<h3><a href="${link(s)}">${esc(s.title)}</a></h3><p>${esc(s.dek)}</p>${meta(s)}</article>`;
const wide = s => `<article class="card wide">${pic(s)}<div class="words"><h2><a href="${link(s)}">${esc(s.title)}</a></h2><p>${esc(s.dek)}</p>${meta(s)}</div></article>`;

/* ---------- Views ---------- */
function home() {
  const lead = stories.find(s => s.lead);
  const second = byId('stoppage-time');
  const brief = newest.filter(s => s.art && s !== lead && s !== second).slice(0, 7);
  return `
  <div class="wrap hero">
    <article class="card lead">${pic(lead)}<h1><a href="${link(lead)}">${esc(lead.title)}</a></h1><p>${esc(lead.dek)}</p>${meta(lead)}</article>
    <div class="side">
      ${card(second)}
      <section class="live"><h2>Latest updates</h2><ul>${live.map(l => `<li><a href="#/story/${l.id}"><time>${l.mins} min</time><span>${esc(l.text)}</span></a></li>`).join('')}</ul></section>
    </div>
  </div>
  <section class="band"><div class="wrap">
    <div class="head"><h2>The two-minute brief</h2><div class="arrows"><button data-scroll="-1" aria-label="Previous stories">←</button><button data-scroll="1" aria-label="More stories">→</button></div></div>
    <div class="brief" tabindex="0" role="region" aria-label="Brief">${brief.map(s => `<article class="card"><div class="meta"><b>${sections[s.section]}</b></div><h3><a href="${link(s)}">${esc(s.title)}</a></h3><ul>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></article>`).join('')}</div>
  </div></section>
  ${Object.entries(sections).map(([key, name], i) => `
    <section class="wrap row"><div class="head"><h2>${name}</h2><a class="more" href="#/section/${key}" aria-label="All ${name} stories">See all</a></div>
      <div class="grid">${stories.filter(s => s.section === key).map(card).join('')}</div></section>
    ${i === 2 ? `<section class="wrap row most"><div class="head"><h2>Most read</h2></div><ol>${mostRead.map(byId).map(s => `<li><a href="${link(s)}">${esc(s.title)}</a></li>`).join('')}</ol></section>` : ''}`).join('')}`;
}

function sectionView(key) {
  const [first, ...rest] = newest.filter(s => s.section === key);
  const others = newest.filter(s => s.section !== key && s.art).slice(0, 3);
  return `<div class="wrap"><div class="title"><h1>${sections[key]}</h1></div>
    <div class="grid list">${wide(first)}${rest.map(card).join('')}</div>
    <div class="head"><h2>Elsewhere today</h2></div><div class="grid list">${others.map(card).join('')}</div></div>`;
}

function savedView() {
  const items = saved.map(byId);
  return `<div class="wrap"><div class="title"><h1>Saved stories</h1><p>Kept in this browser only.</p></div>
    <div class="grid list">${items.length ? items.map(card).join('') : `<div class="empty"><h2>Nothing saved yet</h2><p>Use the bookmark on any story to keep it here.</p><a class="btn" href="#/">Browse stories</a></div>`}</div></div>`;
}

function storyView(s) {
  const related = [...newest.filter(x => x.section === s.section && x !== s), ...newest.filter(x => x.section !== s.section && x.art)].slice(0, 3);
  return `<article class="story wrap">
    <header>
      <div class="meta"><a href="#/section/${s.section}"><b>${sections[s.section]}</b></a><span>${ago(s.mins)}</span><span>${s.read} min read</span></div>
      <h1>${esc(s.title)}</h1><p class="dek">${esc(s.dek)}</p><p>By <strong>${esc(s.by)}</strong></p>
    </header>
    ${pic(s, 'hero-pic')}
    <div class="cols">
      <aside>
        <div class="points"><h2>Key points</h2><ul>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
        <div class="acts">
          <button class="btn" data-save="${s.id}" data-label aria-pressed="${saved.includes(s.id)}">${saved.includes(s.id) ? 'Saved' : 'Save'}</button>
          ${'speechSynthesis' in window ? '<button class="btn" id="listen" aria-pressed="false">Listen</button>' : ''}
          <button class="btn" id="copy">Copy link</button>
          <button class="btn" data-size="-1" aria-label="Smaller text">A−</button><button class="btn" data-size="1" aria-label="Larger text">A+</button>
        </div>
      </aside>
      <div class="prose">${s.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    </div></article>
    <section class="wrap"><div class="head"><h2>Read next</h2></div><div class="grid list">${related.map(card).join('')}</div></section>`;
}

const notFound = () => `<div class="wrap title list"><h1>Page not found</h1><p>That story may have moved.</p><p><a class="btn" href="#/">Go to the home page</a></p></div>`;

/* ---------- Router ---------- */
let current = null;
function render(first = false) {
  const [, view = '', arg = ''] = location.hash.split('/');
  stopSpeech();
  if ($('#search').open) $('#search').close();
  current = view === 'story' ? byId(arg) : null;
  const isSection = view === 'section' && Object.hasOwn(sections, arg);
  let title = 'Northlight News', html;
  if (!view) html = home();
  else if (isSection) { html = sectionView(arg); title = `${sections[arg]} | Northlight`; }
  else if (current) { html = storyView(current); title = `${current.title} | Northlight`; }
  else if (view === 'saved') { html = savedView(); title = 'Saved stories | Northlight'; }
  else { html = notFound(); title = 'Page not found | Northlight'; }
  main.innerHTML = html;
  document.title = title;
  const active = isSection ? arg : current?.section;
  for (const a of $('#nav').children) a.dataset.key === active ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (!first) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  progress();
}

/* ---------- Interactions ---------- */
let toastTimer;
function toast(text) {
  $('#toast').textContent = text; $('#toast').classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 2200);
}
function savedCount() { const n = $('#savedCount'); n.textContent = saved.length; n.hidden = !saved.length; $('#savedLink').setAttribute('aria-label', `Saved stories, ${saved.length}`); }
function toggleSave(id) {
  const on = !saved.includes(id);
  saved = on ? [id, ...saved] : saved.filter(x => x !== id);
  store.set('saved', saved); savedCount();
  if (location.hash === '#/saved') { main.innerHTML = savedView(); main.focus({ preventScroll: true }); }
  for (const b of document.querySelectorAll(`[data-save="${id}"]`)) { b.setAttribute('aria-pressed', on); if ('label' in b.dataset) b.textContent = on ? 'Saved' : 'Save'; }
  toast(on ? 'Story saved' : 'Removed from saved');
}
let speech = null;
function stopSpeech() {
  if (!('speechSynthesis' in window)) return;
  speech = null; speechSynthesis.cancel();
  const b = $('#listen'); if (b) { b.textContent = 'Listen'; b.setAttribute('aria-pressed', 'false'); }
}
function toggleSpeech() {
  if (speech) return stopSpeech();
  const u = new SpeechSynthesisUtterance([current.title, ...current.body].join('. '));
  u.lang = 'en'; u.onend = u.onerror = () => { if (speech === u) stopSpeech(); };
  speech = u; speechSynthesis.speak(u);
  $('#listen').textContent = 'Stop'; $('#listen').setAttribute('aria-pressed', 'true');
}
function applySize() { document.documentElement.style.setProperty('--size', size); }
function progress() {
  const p = $('.prose'); let v = 0;
  if (p) { const r = p.getBoundingClientRect(); const end = r.bottom + scrollY - innerHeight; v = end > 0 ? Math.min(1, scrollY / end) : 1; }
  $('#progress').style.transform = `scaleX(${v})`;
}

document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.save) toggleSave(b.dataset.save);
  else if (b.dataset.scroll) { const el = $('.brief'); el.scrollBy({ left: b.dataset.scroll * el.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  else if (b.dataset.size) { size = Math.min(1.4, Math.max(.8, +(size + b.dataset.size * .1).toFixed(1))); store.set('size', size); applySize(); progress(); }
  else if (b.id === 'listen') toggleSpeech();
  else if (b.id === 'copy') { try { await navigator.clipboard.writeText(location.href); toast('Link copied'); } catch { toast('Copy the link from the address bar'); } }
});
$('#skip').onclick = () => { main.focus(); main.scrollIntoView(); };
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark'; store.set('theme', root.dataset.theme);
};

function search() {
  const q = $('#q').value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
  const hits = words.length ? newest.filter(s => { const t = [s.title, s.dek, s.by, sections[s.section], ...s.body].join(' ').toLowerCase(); return words.every(w => t.includes(w)); }) : newest.slice(0, 5);
  const hl = t => { if (!words.length) return esc(t); const re = new RegExp(`(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi'); return t.split(re).map((x, i) => i % 2 ? `<mark>${esc(x)}</mark>` : esc(x)).join(''); };
  $('#results').innerHTML = (words.length ? '' : '<p>Latest stories</p>') + (hits.map(s => `<a href="${link(s)}"><strong>${hl(s.title)}</strong><span>${sections[s.section]}, by ${hl(s.by)}</span></a>`).join('') || '<p>No stories match. Try a shorter word.</p>');
}
const openSearch = () => { $('#q').value = ''; search(); $('#search').showModal(); $('#q').focus(); };
$('#openSearch').onclick = openSearch;
$('#closeSearch').onclick = () => $('#search').close();
$('#q').oninput = search;
$('#searchForm').onsubmit = e => { e.preventDefault(); $('#results a')?.click(); };
$('#search').onclick = e => { if (e.target === $('#search') || e.target.closest('a')) $('#search').close(); };
document.addEventListener('keydown', e => { if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.target.closest('input, dialog')) { e.preventDefault(); openSearch(); } });

const links = Object.entries(sections).map(([k, n]) => `<a href="#/section/${k}" data-key="${k}">${n}</a>`).join('');
$('#nav').innerHTML = links; $('#footNav').innerHTML = links;
addEventListener('hashchange', () => render());
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);
applySize(); savedCount(); render(true);
