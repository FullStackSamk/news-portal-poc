import { sections, stories, live, mostRead } from './data.js';
import { art } from './art.js';
import { esc, store, prefs, setPrefs, t, districts, local } from './i18n.js';
import { localById } from './local.js';
import { deckView, strip, exploreView, localView, localCard, localLink, setupView, savedPlace, keepPlace } from './today.js';

const $ = s => document.querySelector(s);
const byId = id => stories.find(s => s.id === id);
const newest = [...stories].sort((a, b) => a.mins - b.mins);
const ago = m => m < 60 ? `${m} min ago` : `${Math.floor(m / 60)} hr ago`;
const link = s => `#/story/${s.id}`;
const main = $('#main');

const savedRaw = store.get('saved', []);
let saved = Array.isArray(savedRaw) ? savedRaw.filter(id => byId(id) || localById(id)) : [];
const phone = matchMedia('(max-width: 760px)');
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
  return `${strip()}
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
  const items = saved.map(id => byId(id) ? card(byId(id)) : localCard(localById(id)));
  return `<div class="wrap"><div class="title"><h1>${t('saved')}</h1><p>${t('savedText')}</p></div>
    <div class="grid list">${items.length ? items.join('') : `<div class="empty"><h2>${t('none')}</h2><p>${t('noneText')}</p><a class="btn" href="#/today">${t('title')}</a></div>`}</div></div>`;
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
let current = null, moved = false, slide = 0;
function render(first = false) {
  let [, view = '', arg = '', arg2 = ''] = location.hash.split('/');
  // A shared link opens in the sender's language if this reader has not chosen one yet
  if (view === 't' && !prefs.chosen && ['en', 'te'].includes(arg2)) prefs.lang = arg2;
  if (!view && phone.matches) view = 'today';
  stopSpeech();
  if ($('#search').open) $('#search').close();
  current = view === 'story' ? byId(arg) : view === 't' ? localById(arg) : null;
  const isSection = view === 'section' && Object.hasOwn(sections, arg);
  const app = ['today', 'explore', 'saved', 't'].includes(view);
  let title = 'Northlight News', html;
  if (!view || view === 'magazine') html = home();
  else if (view === 'today') { html = deckView(saved); title = `${t('title')} | Northlight`; }
  else if (view === 'explore') { html = exploreView(arg); title = `${t('explore')} | Northlight`; }
  else if (view === 't' && current) { html = localView(current, saved); title = `${current[prefs.lang].t} | Northlight`; }
  else if (isSection) { html = sectionView(arg); title = `${sections[arg]} | Northlight`; }
  else if (view === 'story' && current) { html = storyView(current); title = `${current.title} | Northlight`; }
  else if (view === 'saved') { html = savedView(); title = `${t('saved')} | Northlight`; }
  else { html = notFound(); title = 'Page not found | Northlight'; }
  chrome(app, view);
  main.lang = app ? prefs.lang : 'en';
  main.innerHTML = html;
  document.title = title;
  const active = isSection ? arg : view === 'story' ? current?.section : null;
  for (const a of $('#nav').children) a.dataset.key === active ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (view === 'today') startDeck();
  if (!first) { window.scrollTo(0, 0); (view === 'today' ? $('#deck') : main).focus({ preventScroll: true }); }
  if (!prefs.chosen && (view === 'today' || !view)) openSetup();
  installButtons(); progress();
}

// Header, tabs and labels that sit outside <main>
function chrome(app, view) {
  document.documentElement.lang = prefs.lang;
  document.body.classList.toggle('app', app);
  document.body.classList.toggle('reading', view === 'today');
  $('#place').firstChild.textContent = districts[prefs.district][prefs.lang];
  $('#place').setAttribute('aria-label', `${districts[prefs.district][prefs.lang]}. ${t('change')}`);
  $('#lang').innerHTML = `<span lang="te" class="${prefs.lang === 'te' ? 'on' : ''}">తె</span><span lang="en" class="${prefs.lang === 'en' ? 'on' : ''}">En</span>`;
  $('#lang').setAttribute('aria-label', prefs.lang === 'te' ? 'Switch to English' : 'తెలుగులోకి మార్చండి');
  $('#openSearch').setAttribute('aria-label', t('search'));
  $('.notice').textContent = t('demoNotice');
  for (const a of $('#tabs').children) {
    a.lastElementChild.textContent = t(a.dataset.tab);
    a.dataset.tab === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  }
}

/* ---------- Card deck ---------- */
function paintDeck() {
  [...$('.segs').children].forEach((el, i) => el.classList.toggle('on', i <= slide));
  $('.today').classList.toggle('started', slide > 0);
}
function goTo(i, smooth = true) {
  const deck = $('#deck'), n = deck.children.length, to = Math.max(0, Math.min(n - 1, i));
  deck.scrollTo({ top: to * deck.clientHeight, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' });
}
function startDeck() {
  const deck = $('#deck');
  slide = savedPlace(); goTo(slide, false); paintDeck();
  deck.addEventListener('scroll', () => {
    const i = Math.round(deck.scrollTop / deck.clientHeight);
    if (i !== slide) { slide = i; stopSpeech(); keepPlace(i); paintDeck(); }
  }, { passive: true });
  // Keep the same card in view when the phone rotates or the browser bar moves
  new ResizeObserver(() => { if (deck.isConnected) goTo(slide, false); }).observe(deck);
}

/* ---------- Settings and install ---------- */
const setup = $('#setup');
function openSetup() { setup.innerHTML = setupView(); installButtons(); if (!setup.open) setup.showModal(); }
setup.addEventListener('click', e => {
  if (e.target === setup && prefs.chosen) return setup.close();
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.lang) { if (prefs.chosen) { setPrefs({ lang: b.dataset.lang }); render(); } else prefs.lang = b.dataset.lang; openSetup(); setup.querySelector(`[data-lang=${prefs.lang}]`).focus(); }
  else if (b.dataset.district) { setPrefs({ district: b.dataset.district }); setup.close(); render(); }
  else if ('themeToggle' in b.dataset) toggleTheme();
  else if ('close' in b.dataset) setup.close();
});
setup.addEventListener('cancel', () => { if (!prefs.chosen) { setPrefs({}); render(); } });
$('#place').onclick = openSetup;
$('#lang').onclick = () => { const y = scrollY; setPrefs({ lang: prefs.lang === 'te' ? 'en' : 'te' }); render(true); window.scrollTo(0, y); };

let installer = null;
function installButtons() { for (const b of document.querySelectorAll('[data-install]')) b.hidden = !installer; }
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; installButtons(); });
addEventListener('appinstalled', () => { installer = null; installButtons(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* the site still works online */ });

/* ---------- Interactions ---------- */
let toastTimer;
function toast(text) {
  $('#toast').textContent = text; $('#toast').classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 2200);
}
function savedCount() { const n = $('#savedCount'); n.textContent = saved.length; n.hidden = !saved.length; $('#savedLink').setAttribute('aria-label', `${t('saved')}, ${saved.length}`); }
function toggleSave(id) {
  const on = !saved.includes(id);
  saved = on ? [id, ...saved] : saved.filter(x => x !== id);
  store.set('saved', saved); savedCount();
  if (location.hash === '#/saved') { main.innerHTML = savedView(); main.focus({ preventScroll: true }); }
  for (const b of document.querySelectorAll(`[data-save="${id}"]`)) { b.setAttribute('aria-pressed', on); if ('label' in b.dataset) (b.querySelector('span') || b).textContent = b.querySelector('span') ? t(on ? 'isSaved' : 'save') : on ? 'Saved' : 'Save'; }
  toast(t(on ? 'added' : 'removed'));
}
let speech = null;
function stopSpeech() {
  if (!('speechSynthesis' in window)) return;
  const b = speech?.button; speech = null; speechSynthesis.cancel();
  if (b) { (b.querySelector('span') || b).textContent = b.dataset.listen ? t('listen') : 'Listen'; b.setAttribute('aria-pressed', 'false'); }
}
function speak(button, lang, text, stopLabel) {
  if (speech?.button === button) return stopSpeech();
  stopSpeech();
  if (!('speechSynthesis' in window)) return toast(t('noVoice'));
  const voices = speechSynthesis.getVoices(), voice = voices.find(v => v.lang.replace('_', '-') === `${lang}-IN`) || voices.find(v => v.lang.startsWith(lang));
  if (voices.length && !voice) return toast(t('noVoice'));
  const u = new SpeechSynthesisUtterance(text);
  u.lang = `${lang}-IN`; if (voice) u.voice = voice;
  u.onend = u.onerror = () => { if (speech?.u === u) stopSpeech(); };
  speech = { u, button }; speechSynthesis.speak(u);
  (button.querySelector('span') || button).textContent = stopLabel; button.setAttribute('aria-pressed', 'true');
}
if ('speechSynthesis' in window) speechSynthesis.getVoices(); // starts loading the voice list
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
  else if (b.id === 'listen') speak(b, 'en', [current.title, ...current.body].join('. '), 'Stop');
  else if (b.dataset.listen) { const s = localById(b.dataset.listen), x = s[prefs.lang]; speak(b, prefs.lang, [x.t, ...(current ? x.b : x.p)].join('. '), t('stop')); }
  else if (b.dataset.step) goTo(slide + Number(b.dataset.step));
  else if (b.dataset.jump) goTo(0);
  else if ('back' in b.dataset) { if (moved) history.back(); else location.hash = '#/today'; }
  else if ('install' in b.dataset && installer) { installer.prompt(); await installer.userChoice; installer = null; installButtons(); }
  else if (b.id === 'copy') { try { await navigator.clipboard.writeText(location.href); toast('Link copied'); } catch { toast('Copy the link from the address bar'); } }
});
$('#skip').onclick = () => { main.focus(); main.scrollIntoView(); };
function toggleTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark'; store.set('theme', root.dataset.theme);
}
$('#theme').onclick = toggleTheme;

function search() {
  const q = $('#q').value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
  const pool = [...local, ...newest];
  const textOf = s => (s.te ? [s.en.t, s.te.t, ...s.en.p, ...s.te.p, ...s.en.b, ...s.te.b, s.by.en, s.by.te, s.d ? districts[s.d].en + ' ' + districts[s.d].te : ''] : [s.title, s.dek, s.by, sections[s.section], ...s.body]).join(' ').toLowerCase();
  const hits = words.length ? pool.filter(s => { const x = textOf(s); return words.every(w => x.includes(w)); }) : pool.slice(0, 5);
  const hl = t => { if (!words.length) return esc(t); const re = new RegExp(`(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi'); return t.split(re).map((x, i) => i % 2 ? `<mark>${esc(x)}</mark>` : esc(x)).join(''); };
  $('#results').innerHTML = (words.length ? '' : '<p>Latest stories</p>') + (hits.map(s => s.te ? `<a href="${localLink(s)}"><strong>${hl(s[prefs.lang].t)}</strong><span>${s.d ? districts[s.d][prefs.lang] : t('both')}</span></a>` : `<a href="${link(s)}" lang="en"><strong>${hl(s.title)}</strong><span>${sections[s.section]}, by ${hl(s.by)}</span></a>`).join('') || '<p>No stories match. Try a shorter word.</p>');
}
const openSearch = () => { $('#q').value = ''; search(); $('#search').showModal(); $('#q').focus(); };
$('#openSearch').onclick = openSearch;
$('#closeSearch').onclick = () => $('#search').close();
$('#q').oninput = search;
$('#searchForm').onsubmit = e => { e.preventDefault(); $('#results a')?.click(); };
$('#search').onclick = e => { if (e.target === $('#search') || e.target.closest('a')) $('#search').close(); };
document.addEventListener('keydown', e => {
  if (document.body.classList.contains('reading') && !e.target.closest('input, dialog') && ['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); goTo(slide + (e.key === 'ArrowDown' ? 1 : -1)); }
  if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.target.closest('input, dialog')) { e.preventDefault(); openSearch(); } });

const links = Object.entries(sections).map(([k, n]) => `<a href="#/section/${k}" data-key="${k}">${n}</a>`).join('');
$('#nav').innerHTML = links; $('#footNav').innerHTML = links;
addEventListener('hashchange', () => { moved = true; render(); });
phone.addEventListener('change', () => { if (!location.hash || location.hash === '#/') render(true); });
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);
applySize(); savedCount(); render(true);
