// Besøksstatistikk – deaktivert frem til publisering og personvern er avklart.
(() => {
  'use strict';
  const config = {
    enabled: false,
    siteCode: '',     // Koden fra GoatCounter, uten .goatcounter.com.
    publishedUrl: '' // Nøyaktig HTTPS-adresse til nettstedets rot, med / til slutt.
  };
  const pages = new Map([
    ['heim', ['/hjem', 'Hjem']],
    ['om', ['/om', 'Om SMT']],
    ['arrangement', ['/arrangement', 'Arrangement']],
    ['heimfall', ['/heimfall', 'Heimfall Metallfestival']],
    ['arkiv', ['/arkiv', 'Arkiv']],
    ['saudaband', ['/saudaband', 'Saudaband']],
    ['medlemskap', ['/medlemskap', 'Medlemskap']],
    ['kontakt', ['/kontakt', 'Kontakt']]
  ]);
  function isPublished() {
    if (!config.enabled || location.protocol !== 'https:' ||
        !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(config.siteCode)) return false;
    try {
      const target = new URL(config.publishedUrl);
      if (target.protocol !== 'https:' || target.search || target.hash ||
          target.username || target.password || !target.pathname.endsWith('/')) return false;
      return location.origin === target.origin &&
        [target.pathname, target.pathname + 'index.html'].includes(location.pathname);
    } catch { return false; }
  }
  function pageView(id) {
    try {
      const page = pages.get(id);
      if (!page || !isPublished() || navigator.globalPrivacyControl === true ||
          navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
      // GoatCounters dokumenterte /count-endepunkt (GET), uten ekstern JS.
      // Ingen skjermstørrelse, henvisningsadresse, søkeparametre eller klikkdata.
      const url = new URL('https://' + config.siteCode + '.goatcounter.com/count');
      url.searchParams.set('p', page[0]);
      url.searchParams.set('t', page[1]);
      url.searchParams.set('rnd', Math.random().toString(36).slice(2));
      fetch(url.toString(), {
        method: 'GET', mode: 'no-cors', credentials: 'omit',
        referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true
      }).catch(() => {}); // Statistikkfeil skal aldri påvirke navigasjonen.
    } catch { /* Ingen statistikk hvis nettleseren blokkerer funksjonen. */ }
  }
  window.SMTAnalytics = Object.freeze({ pageView });
})();
