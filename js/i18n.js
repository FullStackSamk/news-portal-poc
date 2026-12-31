import { districts, local } from './local.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem('nl:' + key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem('nl:' + key, JSON.stringify(value)); } catch { /* storage blocked */ } },
};

const raw = store.get('prefs', null);
const valid = raw && ['en', 'te'].includes(raw.lang) && Object.hasOwn(districts, raw.district);
export const prefs = { lang: valid ? raw.lang : 'te', district: valid ? raw.district : 'hanumakonda', chosen: !!valid };
export function setPrefs(change) { Object.assign(prefs, change, { chosen: true }); store.set('prefs', { lang: prefs.lang, district: prefs.district }); }

const words = {
  en: { today: 'Today', explore: 'Explore', saved: 'Saved', listen: 'Listen', stop: 'Stop', save: 'Save', isSaved: 'Saved', share: 'WhatsApp', sample: 'Sample story', both: 'Telangana and AP',
    more: 'Read full story', next: 'Next story', prev: 'Previous story', swipe: 'Swipe up', done: 'You’re all caught up', doneText: 'That’s today’s 10. In the full app, the next 10 arrive at 6 am.', again: 'Read again', back: 'Back',
    proof: 'How we know this', reporter: 'Reported by', sources: 'Who we spoke to', checked: 'Last checked', fix: 'Correction', noFix: 'No corrections so far', title: 'Today’s 10', strip: 'Your district first. Ten stories, then you’re done.', open: 'Start reading',
    all: 'All', exploreText: 'Local stories from all four districts.', magazine: 'Open the Northlight magazine', savedText: 'Kept on this device. They open without internet too.', none: 'Nothing saved yet', noneText: 'Tap Save on any story to keep it here.', added: 'Story saved', removed: 'Removed from saved',
    noVoice: 'This device has no English voice', change: 'Change language or district', yourLang: 'Your language', yourDistrict: 'Your district', theme: 'Light or dark', install: 'Install app', ios: 'To install on iPhone: tap Share in Safari, then Add to Home Screen.', close: 'Done', search: 'Search stories', demo: 'Demo app. Stories, people and sources are invented.', demoNotice: 'Demo site. Every story and person here is fictional.' },
  te: { today: 'ఈరోజు', explore: 'అన్వేషణ', saved: 'సేవ్', listen: 'వినండి', stop: 'ఆపు', save: 'సేవ్', isSaved: 'సేవ్ అయింది', share: 'వాట్సాప్', sample: 'నమూనా వార్త', both: 'తెలంగాణ, ఏపీ',
    more: 'పూర్తి వార్త చదవండి', next: 'తర్వాతి వార్త', prev: 'మునుపటి వార్త', swipe: 'పైకి జరపండి', done: 'ఈరోజు వార్తలన్నీ చదివేశారు', doneText: 'ఈరోజు 10 వార్తలు పూర్తయ్యాయి. పూర్తి యాప్‌లో తర్వాతి 10 ఉదయం 6 గంటలకు వస్తాయి.', again: 'మళ్లీ చదవండి', back: 'వెనక్కి',
    proof: 'ఈ వార్త మాకెలా తెలుసు', reporter: 'రిపోర్టర్', sources: 'మేము మాట్లాడినవారు', checked: 'చివరిసారి పరిశీలించింది', fix: 'సవరణ', noFix: 'ఇప్పటివరకు సవరణలు లేవు', title: 'ఈరోజు 10', strip: 'ముందుగా మీ జిల్లా వార్తలు. పది వార్తలతో పూర్తి.', open: 'చదవడం మొదలుపెట్టండి',
    all: 'అన్నీ', exploreText: 'నాలుగు జిల్లాల స్థానిక వార్తలు.', magazine: 'నార్త్‌లైట్ ఇంగ్లిష్ మ్యాగజైన్', savedText: 'ఈ ఫోన్‌లోనే ఉంటాయి. ఇంటర్నెట్ లేకున్నా తెరుచుకుంటాయి.', none: 'ఇంకా ఏమీ సేవ్ చేయలేదు', noneText: 'ఏ వార్తలోనైనా సేవ్ నొక్కితే ఇక్కడ కనిపిస్తుంది.', added: 'వార్త సేవ్ అయింది', removed: 'సేవ్ నుంచి తీసేశాం',
    noVoice: 'ఈ పరికరంలో తెలుగు వాయిస్ లేదు', change: 'భాష లేదా జిల్లా మార్చండి', yourLang: 'మీ భాష', yourDistrict: 'మీ జిల్లా', theme: 'లైట్ లేదా డార్క్', install: 'యాప్ ఇన్‌స్టాల్ చేయండి', ios: 'ఐఫోన్‌లో: సఫారీలో Share నొక్కి, Add to Home Screen ఎంచుకోండి.', close: 'సరే', search: 'వార్తలు వెతకండి', demo: 'ఇది డెమో యాప్. వార్తలు, వ్యక్తులు, మూలాలు అన్నీ కల్పితం.', demoNotice: 'ఇది డెమో సైట్. ఇక్కడి వార్తలు, వ్యక్తులు అన్నీ కల్పితం.' },
};
export const t = key => words[prefs.lang][key];
export const place = s => s.d ? districts[s.d][prefs.lang] : t('both');
export function ago(m) {
  if (prefs.lang === 'en') return m < 60 ? `${m} min ago` : `${Math.floor(m / 60)} hr ago`;
  const h = Math.floor(m / 60);
  return m < 60 ? `${m} నిమిషాల క్రితం` : h === 1 ? '1 గంట క్రితం' : `${h} గంటల క్రితం`;
}
export { districts, local };
