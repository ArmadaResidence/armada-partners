// partners.armadaresidence.com → the partners pages of the Armada Residence website (4 Dec 2026). The legacy B2B site
// (legacy-sites/b2b.zip: /ar/ and /en/, seven pages each, and the two fact-sheet PDFs) moved into /partners/ on
// 9 Oct 2026. Each old page lands on its new twin in the same language, the whole query string kept (utm tags,
// ?request= of the enquiry links); any other path lands on /partners/. ?lang=en opens the English pages.
(function () {
  var base = 'https://armadaresidence.com';
  var pages = {
    '': '', 'index': '', 'partners': '',
    'groups-umrah': 'groups-umrah/', 'corporate': 'corporate/',
    'meetings-events': 'meetings-events/', 'enquiry': 'enquiry/',
    'airport-road': '#hotels', 'al-shafa-road': '#hotels'
  };
  var docs = {
    'armada-residence-fact-sheet-2026.pdf': 'Armada-Residence-Fact-Sheet-2026.pdf',
    'armada-residence-fact-sheet-2026-ar.pdf': 'Armada-Residence-Fact-Sheet-2026-AR.pdf'
  };
  var segs = location.pathname.split('/').filter(function (s) { return s; });
  var en = new URLSearchParams(location.search).get('lang') === 'en';
  if (segs.length && /^(ar|en)$/i.test(segs[0])) en = segs.shift().toLowerCase() === 'en';
  var last = (segs.length ? segs[segs.length - 1] : '').toLowerCase();
  var target;
  if (docs[last]) {
    target = '/docs/' + docs[last] + location.search + location.hash;
  } else {
    var page = pages[last.replace(/\.html?$/, '')];
    if (page === undefined) page = '';
    var hash = '';
    if (page.charAt(0) === '#') { hash = page; page = ''; }
    target = (en ? '/en' : '') + '/partners/' + page + location.search + (location.hash || hash);
  }
  location.replace(base + target);
})();
