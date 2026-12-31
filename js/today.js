// Views for the bilingual app: Today's 10, Explore, a local story, and the settings sheet.
import { todaysTen } from './local.js';
import { art } from './art.js';
import { esc, store, prefs, t, place, ago, districts, local } from './i18n.js';

const icon = {
  listen: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  save: '<path d="M6 3.5h12v17l-6-4.5-6 4.5z"/>',
  share: '<path d="M4 20l1.3-4A8.3 8.3 0 1 1 8.4 19zM9 8.5c0 4 2.5 6.500 6.500 6.500l.8-1.900-2.100-1-1 .9c-1-.4-1.800-1.200-2.200-2.200l.9-1-1-2.100z"/>',
};
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${icon[n]}</svg>`;
export const localLink = s => `#/t/${s.id}`;
const shareUrl = s => {
  const url = `${location.origin}${location.pathname}#/t/${s.id}/${prefs.lang}`;
  return `https://wa.me/?text=${encodeURIComponent(`${s[prefs.lang].t}\n(${t('sample')})\n${url}`)}`;
};
export const actions = (s, saved) => `<div class="actions">
  <button data-listen="${s.id}" aria-pressed="false">${svg('listen')}<span>${t('listen')}</span></button>
  <button data-save="${s.id}" data-label aria-pressed="${saved.includes(s.id)}">${svg('save')}<span>${t(saved.includes(s.id) ? 'isSaved' : 'save')}</span></button>
  <a href="${esc(shareUrl(s))}" target="_blank" rel="noopener">${svg('share')}<span>${t('share')}</span></a></div>`;
const label = s => `<div class="meta"><b>${place(s)}</b><span>${ago(s.mins)}</span><span class="sample">${t('sample')}</span></div>`;

export const localCard = s => `<article class="card"><div class="pic">${art(s.art)}</div>${label(s)}<h3><a href="${localLink(s)}">${esc(s[prefs.lang].t)}</a></h3></article>`;

const today = () => new Date().toLocaleDateString('en-CA');
export function savedPlace() { const p = store.get('place', null); return p && p.date === today() && p.district === prefs.district && p.i >= 0 && p.i <= 10 ? p.i : 0; }
export const keepPlace = i => store.set('place', { date: today(), district: prefs.district, i });

export function deckView(saved) {
  const list = todaysTen(prefs.district);
  return `<div class="today"><div class="segs" aria-hidden="true">${list.map(() => '<i></i>').join('')}</div>
    <div class="deck" id="deck" tabindex="0" role="region" aria-label="${t('title')}">
      ${list.map((s, i) => `<article class="slide"><div class="shot">${art(s.art)}<span class="count">${i + 1} / ${list.length}</span>${i ? '' : `<span class="swipe">↑ ${t('swipe')}</span>`}</div>
        <div class="say">${label(s)}<h2><a href="${localLink(s)}">${esc(s[prefs.lang].t)}</a></h2><ul>${s[prefs.lang].p.map(p => `<li>${esc(p)}</li>`).join('')}</ul>${actions(s, saved)}</div></article>`).join('')}
      <section class="slide end"><div class="shot">${art('chai')}</div><div class="say"><h2>${t('done')}</h2><p>${t('doneText')}</p><div class="acts"><a class="btn solid" href="#/explore">${t('explore')}</a><button class="btn" data-jump="0">${t('again')}</button><button class="btn" data-install hidden>${t('install')}</button></div></div></section>
    </div>
    <div class="steps"><button data-step="-1" aria-label="${t('prev')}">↑</button><button data-step="1" aria-label="${t('next')}">↓</button></div></div>`;
}

export const strip = () => `<section class="band strip" lang="${prefs.lang}"><div class="wrap">
  <div class="head"><div><h2>${t('title')}: ${districts[prefs.district][prefs.lang]}</h2><p>${t('strip')}</p></div><a class="btn solid" href="#/today">${t('open')}</a></div>
  <div class="brief ten" tabindex="0" role="region" aria-label="${t('title')}">${todaysTen(prefs.district).map(localCard).join('')}</div></div></section>`;

export function exploreView(filter) {
  const key = Object.hasOwn(districts, filter) || filter === 'both' ? filter : '';
  const list = local.filter(s => !key || (key === 'both' ? !s.d : s.d === key)).sort((a, b) => a.mins - b.mins);
  const chip = (k, name) => `<a href="#/explore${k && '/' + k}" ${k === key ? 'aria-current="true"' : ''}>${name}</a>`;
  return `<div class="wrap"><div class="title"><h1>${t('explore')}</h1><p>${t('exploreText')}</p></div>
    <nav class="chips" aria-label="${t('yourDistrict')}">${chip('', t('all'))}${Object.entries(districts).map(([k, d]) => chip(k, d[prefs.lang])).join('')}${chip('both', t('both'))}</nav>
    <div class="grid list">${list.map(localCard).join('')}</div>
    <p class="mag"><a class="btn" href="#/magazine">${t('magazine')}</a></p></div>`;
}

export function localView(s, saved) {
  const x = s[prefs.lang];
  return `<article class="local wrap"><button class="more" data-back>← ${t('back')}</button>
    <div class="pic">${art(s.art)}</div>${label(s)}<h1>${esc(x.t)}</h1>
    <ul class="ticks">${x.p.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    <div class="prose">${x.b.map(p => `<p>${esc(p)}</p>`).join('')}</div>${actions(s, saved)}
    <section class="proof"><h2>${t('proof')}</h2><dl>
      <div><dt>${t('reporter')}</dt><dd>${esc(s.by[prefs.lang])}</dd></div><div><dt>${t('sources')}</dt><dd>${x.s.map(esc).join('<br>')}</dd></div>
      <div><dt>${t('checked')}</dt><dd>${ago(Math.ceil(s.mins / 2))}</dd></div><div><dt>${t('fix')}</dt><dd>${s.fix ? esc(s.fix[prefs.lang]) : t('noFix')}</dd></div></dl><p>${t('demo')}</p></section></article>`;
}

export const setupView = () => `<div class="setup" lang="${prefs.lang}">
  <p class="logo">Northlight</p>
  <h2>${t('yourLang')}</h2><div class="pick two"><button data-lang="te" lang="te" aria-pressed="${prefs.lang === 'te'}">తెలుగు</button><button data-lang="en" lang="en" aria-pressed="${prefs.lang === 'en'}">English</button></div>
  <h2>${t('yourDistrict')}</h2><div class="pick">${Object.entries(districts).map(([k, d]) => `<button data-district="${k}" aria-pressed="${prefs.chosen && k === prefs.district}">${d[prefs.lang]}<small>${d.state[prefs.lang]}</small></button>`).join('')}</div>
  ${prefs.chosen ? `<div class="acts"><button class="btn" data-theme-toggle>${t('theme')}</button><button class="btn" data-install hidden>${t('install')}</button><button class="btn solid" data-close>${t('close')}</button></div>${/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone ? `<p>${t('ios')}</p>` : ''}` : ''}
  <p>${t('demo')}</p></div>`;
