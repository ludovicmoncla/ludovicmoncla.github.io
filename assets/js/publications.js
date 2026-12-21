(() => {
  const supplementalDois = JSON.parse(document.getElementById('hal-dois').textContent);
  const papers = document.getElementById('papers');
  const query = document.getElementById('query');
  const kind = document.getElementById('kind');
  const summary = document.getElementById('publication-summary');
  const french = document.documentElement.lang === 'fr';
  const types = french ? {
    ART: 'Article de revue', COMM: 'Communication', COUV: 'Chapitre d’ouvrage',
    PROCEEDINGS: 'Actes de conférence', ISSUE: 'Numéro de revue', THESE: 'Thèse',
    SOFTWARE: 'Logiciel', POSTER: 'Poster', UNDEFINED: 'Prépublication',
    OTHER: 'Autre', OUV: 'Ouvrage', REPORT: 'Rapport', HDR: 'Habilitation'
  } : {
    ART: 'Journal article', COMM: 'Conference paper', COUV: 'Book chapter',
    PROCEEDINGS: 'Proceedings', ISSUE: 'Journal issue', THESE: 'PhD thesis',
    SOFTWARE: 'Software', POSTER: 'Poster', UNDEFINED: 'Preprint',
    OTHER: 'Other', OUV: 'Book', REPORT: 'Report', HDR: 'Habilitation'
  };
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function filter() {
    const terms = normalize(query.value.trim()).split(/\s+/);
    const counts = new Map();
    let count = 0;
    for (const section of papers.children) {
      const before = count;
      const year = section.querySelector('h2 span').textContent;
      for (const article of section.querySelectorAll('article')) {
        const content = normalize(year + ' ' + article.textContent);
        const code = article.dataset.kind;
        const matches = terms.every(term => content.includes(term));
        if (matches) counts.set(code, (counts.get(code) || 0) + 1);
        article.hidden = !matches || (kind.value !== '' && kind.value !== code);
        if (!article.hidden) count++;
      }
      section.querySelector('h2 small').textContent = '(' + (count - before) + ')';
      section.hidden = before === count;
    }
    for (const button of summary.children) {
      button.querySelector('strong').textContent = counts.get(button.value) || 0;
      button.setAttribute('aria-pressed', String(kind.value === button.value));
    }
    document.getElementById('count').textContent = french
      ? count + (count > 1 ? ' notices' : ' notice')
      : count === 1 ? '1 record' : count + ' records';
  }

  function setup() {
    const selected = kind.value;
    kind.length = 1;
    const codes = new Map();
    for (const article of papers.querySelectorAll('article')) {
      const code = article.dataset.kind;
      codes.set(code, (codes.get(code) || 0) + 1);
      article.lastElementChild.prepend((types[code] || code) + ' ');
    }
    summary.replaceChildren();
    for (const [code] of [...codes].sort((a, b) => b[1] - a[1])) {
      const label = types[code] || code;
      kind.add(new Option(label, code));
      const button = add(summary, 'button', '');
      button.type = 'button';
      button.value = code;
      add(button, 'strong', '');
      button.append(' ' + label);
      button.onclick = () => {
        kind.value = kind.value === code ? '' : code;
        filter();
      };
    }
    if (codes.has(selected)) kind.value = selected;
    filter();
  }

  if (papers) {
    setup();
    document.getElementById('filters').hidden = false;
    query.addEventListener('input', filter);
    kind.addEventListener('change', filter);
  }

  function add(parent, tag, text, url) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (url && /^https?:\/\//i.test(url)) element.href = url;
    parent.append(element);
    return element;
  }

  function renderReference(parent, record, prefix = '') {
    const article = add(parent, 'article', '');
    article.dataset.kind = record.docType_s;
    add(add(article, 'h3', ''), 'a', record.title_s[0], record.uri_s);
    add(article, 'p', prefix + record.authFullName_s.join(', '));
    add(article, 'em', record.journalTitle_s || record.conferenceTitle_s || record.bookTitle_s || '');
    const links = add(article, 'div', '');
    add(links, 'a', 'HAL', record.uri_s);
    const halId = record.uri_s.split('/').pop().replace(/v\d+$/, '');
    const doi = record.doiId_s || supplementalDois[halId];
    if (doi) add(links, 'a', doi.startsWith('10.48550/') ? 'DOI · arXiv' : 'DOI', 'https://doi.org/' + doi);
    if (record.fileMain_s) add(links, 'a', french ? 'Texte intégral' : 'Full text', record.fileMain_s).className = 'full-text';
  }

  function updateStudents(docs) {
    for (const panel of document.querySelectorAll('.student-papers')) {
      const names = [panel.dataset.author, panel.dataset.name].map(normalize);
      const shared = docs.filter(doc => doc.authFullName_s.some(name => names.includes(normalize(name))));
      const list = document.createDocumentFragment();
      for (const record of shared) {
        renderReference(list, record, record.producedDateY_i + ' · ');
      }
      panel.querySelector('.references').replaceChildren(list);
      panel.querySelector('summary b').textContent = '(' + shared.length + ')';
      panel.querySelector('details').hidden = !shared.length;
      panel.querySelector('.no-papers').hidden = !!shared.length;
    }
  }

  async function refresh() {
    const params = new URLSearchParams({
      q: 'authIdHal_s:ludovic-moncla', rows: 1000, wt: 'json', sort: 'producedDate_tdate desc',
      fl: 'title_s,authFullName_s,producedDateY_i,journalTitle_s,conferenceTitle_s,bookTitle_s,uri_s,doiId_s,fileMain_s,docType_s'
    });
    const result = await fetch('https://api.archives-ouvertes.fr/search/?' + params);
    const {docs, numFound} = (await result.json()).response;
    if (!docs.length || docs.length !== numFound) return;
    if (!papers) return updateStudents(docs);
    const list = document.createDocumentFragment();
    let section, year;
    for (const record of docs) {
      if (!section || year !== record.producedDateY_i) {
        year = record.producedDateY_i;
        section = add(list, 'section', '');
        const heading = add(section, 'h2', '');
        add(heading, 'span', year || (french ? 'Sans date' : 'Undated'));
        heading.append(' ');
        add(heading, 'small', '');
      }
      renderReference(section, record);
    }
    papers.replaceChildren(list);
    setup();
  }
  refresh().catch(() => console.warn('HAL unavailable. Showing saved records.'));
})();
