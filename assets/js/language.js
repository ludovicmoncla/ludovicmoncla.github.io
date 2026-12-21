---
layout: null
sitemap: false
---
(() => {
  const url = new URL(location.href);
  let lang = url.searchParams.get('lang');
  try {
    if (!['fr', 'en'].includes(lang)) lang = localStorage.getItem('language');
    if (lang === 'fr' || lang === 'en') localStorage.setItem('language', lang);
  } catch { /* The URL still works when storage is disabled. */ }
  if (lang !== 'fr') lang = 'en';
  document.documentElement.lang = lang;
  const french = lang === 'fr';
  const strings = Object.fromEntries(french ? {{ site.data.i18n.fr | jsonify }} : {{ site.data.i18n.en | jsonify }});
  const roles = {
    'Invited talk': 'Conférence invitée', 'Workshop talk': 'Communication en atelier',
    'Conference talk': 'Communication', 'News': 'Actualité', 'Talk': 'Présentation',
    'PhD jury member': 'Jury de thèse', 'Workshop': 'Atelier', 'Demonstration': 'Démonstration',
    'Meeting organization': 'Organisation de rencontre', 'Tutorial': 'Tutoriel',
    'Workshop organization': 'Organisation d’atelier'
  };
  const months = 'January February March April May June July August September October November December'.split(' ');
  const short = months.map(m => m.slice(0, 3));
  const names = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ');
  const abbrev = 'janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'.split(' ');
  function translate(text) {
    const key = text.trim().replace(/\s+/g, ' ');
    if (Object.hasOwn(strings, key)) return strings[key];
    const suffix = ' - Ludovic Moncla';
    if (key.endsWith(suffix)) return translate(key.slice(0, -suffix.length)) + suffix;
    if (/^(GitHub|Moodle) · /.test(key)) {
      const [service, title] = key.split(' · ');
      return service + ' · ' + translate(title);
    }
    if (!french) return key.replace(/^Programme et inscription/, 'Programme and registration');

    return key.replace(/^Since (\d{4})$/, 'Depuis $1')
      .replace(/ – present$/, ' – aujourd’hui')
      .replace(/^(\d{4}–\d{4} · \d+) courses?$/, '$1 cours')
      .replace(/^Site last updated /, 'Dernière mise à jour le ')
      .replace(/, Powered by$/, ', propulsé par')
      .replace(/^([^·]+) · /, (all, role) => roles[role] ? roles[role] + ' · ' : all)
      .replace(/([A-Z][a-z]+) (\d\d), (\d{4})/g, (all, m, d, y) =>
        months.includes(m) ? Number(d) + ' ' + names[months.indexOf(m)] + ' ' + y : all)
      .replace(/\b([A-Z][a-z]+)\.? (?=\d{4}\b)/g, (all, m) =>
        short.includes(m) ? abbrev[short.indexOf(m)] + ' ' : months.includes(m) ? names[months.indexOf(m)] + ' ' : all)
      .replace(/^Title: /, 'Titre : ').replace(/Slides:$/, 'Diaporama :')
      .replace(/^Talk at the conference /, 'Présentation à la conférence ')
      .replace(/^Authors: /, 'Auteurs : ').replace(/^Organized by /, 'Organisation : ')
      .replace(/^\) and /, ') et ').replace(/ at the$/, ' à la conférence')
      .replace(/^conference[, .]+/, '· ')
      .replace(/\bThe Netherlands\b/g, 'Pays-Bas').replace(/, UK$/, ', Royaume-Uni')
      .replace(/, Italy$/, ', Italie').replace(/, Germany$/, ', Allemagne')
      .replace(/, USA$/, ', États-Unis').replace(/\(online\)/g, '(en ligne)')
      .replace(/Frnace/g, 'France');
  }

  // Localize text without replacing elements, event handlers or bibliographic metadata.
  function localize(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.data.trim() || node.parentElement?.closest('script,style,pre,code,#papers h3,#papers em,#papers p,[translate="no"]')) continue;
      const translated = translate(node.data);
      if (translated !== node.data.trim().replace(/\s+/g, ' ')) {
        node.data = node.data.replace(/\S[\s\S]*\S|\S/, () => translated);
      }
    }
    for (const attr of ['placeholder', 'aria-label', 'title', 'alt']) {
      for (const el of root.querySelectorAll('[' + attr + ']')) {
        el.setAttribute(attr, translate(el.getAttribute(attr)));
      }
    }
    // Keep French links shareable, including links inside map popups.
    if (french) {
      for (const link of root.querySelectorAll('a[href]')) {
        const href = link.getAttribute('href');
        if (href.startsWith('#') || link.closest('.language-switch')) continue;
        const destination = new URL(href, location.href);
        if (destination.origin !== location.origin || !/^https?:$/.test(destination.protocol)) continue;
        if (!destination.pathname.endsWith('/') && !destination.pathname.includes('/talks/')) continue;
        destination.searchParams.set('lang', lang);
        link.href = destination.href;
      }
    }
    for (const template of root.querySelectorAll('template')) localize(template.content);
  }
  localize(document.body);
  if (french) {
    for (const el of document.querySelectorAll('[data-fr]')) el.textContent = el.dataset.fr;
  }
  document.title = translate(document.title);
  for (const link of document.querySelectorAll('.language-switch a')) {
    if (link.lang === lang) link.setAttribute('aria-current', 'true');
    const target = new URL(location.href);
    target.searchParams.set('lang', link.lang);
    link.href = target.href;
    link.addEventListener('click', () => {
      target.hash = location.hash;
      link.href = target.href;
    });
  }
})();
