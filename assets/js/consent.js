/* MIG IRP – consimțământ cookie + Google Analytics 4 (Consent Mode v2).
   Setați aici ID-ul de măsurare GA4 (Admin → Fluxuri de date → Web). Cât timp rămâne
   valoarea implicită, Google Analytics NU se încarcă (bannerul funcționează în continuare). */
const GA_ID = 'G-Z8H3CCPEZX';

(() => {
  'use strict';
  const KEY = 'migirp_consent';
  const VERSION = 1;
  const COOKIE_MAX_AGE = 60 * 60 * 24 * 395; // ~13 luni (secunde), sub implicitul Google de 2 ani
  const GA_ENABLED = /^G-[A-Z0-9]{4,}$/.test(GA_ID) && GA_ID !== 'G-XXXXXXXXXX';

  const LG = (document.documentElement.lang || 'ro').slice(0, 2);
  const T = {
    ro: { title: 'Cookie-uri și statistici',
      text: 'Folosim Google Analytics pentru a măsura traficul pe site, numai dacă sunteți de acord. Fără acordul dumneavoastră nu se plasează niciun cookie de analiză. Vă puteți schimba oricând opțiunea din „Setări cookie”, în subsolul paginii.',
      accept: 'Accept', reject: 'Refuz', policy: 'Politica privind cookie-urile' },
    en: { title: 'Cookies and statistics',
      text: 'We use Google Analytics to measure traffic on this website, only if you agree. Without your consent no analytics cookies are set. You can change your choice at any time via “Cookie settings” in the page footer.',
      accept: 'Accept', reject: 'Reject', policy: 'Cookie policy' },
    fr: { title: 'Cookies et statistiques',
      text: 'Nous utilisons Google Analytics pour mesurer la fréquentation du site, uniquement avec votre accord. Sans votre consentement, aucun cookie de mesure d’audience n’est déposé. Vous pouvez modifier votre choix à tout moment via « Paramètres des cookies », en bas de page.',
      accept: 'Accepter', reject: 'Refuser', policy: 'Politique relative aux cookies' },
    de: { title: 'Cookies und Statistik',
      text: 'Wir verwenden Google Analytics, um die Nutzung der Website zu messen – nur mit Ihrer Einwilligung. Ohne Einwilligung werden keine Analyse-Cookies gesetzt. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ in der Fußzeile ändern.',
      accept: 'Akzeptieren', reject: 'Ablehnen', policy: 'Cookie-Richtlinie' }
  }[LG] || null;
  const L = T || {
    title: 'Cookie-uri și statistici',
    text: 'Folosim Google Analytics pentru a măsura traficul pe site, numai dacă sunteți de acord. Fără acordul dumneavoastră nu se plasează niciun cookie de analiză. Vă puteți schimba oricând opțiunea din „Setări cookie”, în subsolul paginii.',
    accept: 'Accept', reject: 'Refuz', policy: 'Politica privind cookie-urile'
  };

  // Rădăcina site-ului, dedusă din adresa acestui script (merge și pe subfoldere).
  const sc = (document.currentScript && document.currentScript.src) || '';
  const base = sc.replace(/assets\/js\/consent\.js.*$/, '') || '/';
  const policyHref = base + (T && LG !== 'ro' ? LG + '/' : '') + 'legal/cookies.html';

  /* ---------- stocarea alegerii ---------- */
  const read = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && v.v === VERSION && typeof v.analytics === 'boolean') return v;
    } catch (e) { /* localStorage indisponibil sau corupt */ }
    return null;
  };
  const write = (analytics) => {
    try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, analytics, ts: new Date().toISOString() })); } catch (e) { /* ignorat */ }
  };

  /* ---------- Google Consent Mode v2 + GA4 ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });
  gtag('set', 'ads_data_redaction', true);

  let gaLoaded = false;
  const grant = () => {
    if (!GA_ENABLED) return;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (gaLoaded) return;
    gaLoaded = true;
    window['ga-disable-' + GA_ID] = false;
    gtag('js', new Date());
    gtag('config', GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: COOKIE_MAX_AGE
    });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  };
  const deleteGaCookies = () => {
    const host = location.hostname;
    const parts = host.split('.');
    const domains = ['', host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').map(c => c.split('=')[0].trim())
      .filter(n => n === '_ga' || n.indexOf('_ga_') === 0 || n === '_gid' || n === '_gat')
      .forEach(n => domains.forEach(d => {
        document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '') + '; SameSite=Lax';
      }));
  };
  const deny = () => {
    gtag('consent', 'update', { analytics_storage: 'denied' });
    if (GA_ENABLED) window['ga-disable-' + GA_ID] = true;
    deleteGaCookies();
  };

  /* ---------- bannerul ---------- */
  let banner = null;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  let trigger = null;
  const close = () => {
    if (banner) banner.hidden = true;
    if (trigger) { trigger.focus(); trigger = null; }
  };
  const choose = (analytics) => {
    write(analytics);
    if (analytics) grant(); else deny();
    close();
  };

  const build = () => {
    banner = el('section', 'cc-banner');
    banner.id = 'cookie-consent';
    banner.setAttribute('aria-labelledby', 'cc-title');
    banner.hidden = true;
    const inner = el('div', 'cc-inner');
    const txt = el('div', 'cc-text');
    const h = el('h2', 'cc-title', L.title); h.id = 'cc-title'; h.tabIndex = -1;
    const p = el('p', null, L.text + ' ');
    const a = el('a', null, L.policy); a.href = policyHref;
    p.appendChild(a);
    txt.append(h, p);
    const actions = el('div', 'cc-actions');
    const rej = el('button', 'cc-btn cc-reject', L.reject); rej.type = 'button';
    const acc = el('button', 'cc-btn cc-accept', L.accept); acc.type = 'button';
    rej.addEventListener('click', () => choose(false));
    acc.addEventListener('click', () => choose(true));
    actions.append(rej, acc);
    inner.append(txt, actions);
    banner.appendChild(inner);
    // Imediat după linkul „Sari la conținut”, ca să fie găsit devreme de cititoarele de ecran.
    const skip = document.querySelector('.skip');
    if (skip && skip.parentNode === document.body) skip.after(banner); else document.body.prepend(banner);
  };

  const open = (focus) => {
    if (!banner) build();
    banner.hidden = false;
    if (focus) banner.querySelector('.cc-title').focus();
  };

  const init = () => {
    const c = read();
    if (c) { if (c.analytics) grant(); } else open(false);
    document.querySelectorAll('[data-cookie-settings]').forEach(link => {
      link.addEventListener('click', e => { e.preventDefault(); trigger = link; open(true); });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && banner && !banner.hidden && read()) close();
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
