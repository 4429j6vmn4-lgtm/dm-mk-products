// Language: Macedonian by default (store customers), English on request.
// ?lang=en / ?lang=mk in the address, or the МК | EN switch in the menu (remembered).
(function () {
  const STORE_KEY = 'dm-lang';
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'mk' || q === 'en') localStorage.setItem(STORE_KEY, q);
  const LANG = localStorage.getItem(STORE_KEY) === 'en' ? 'en' : 'mk';

  const T = {
    en: {
      'title': 'dm.mk | In-store music and dm brands',
      'nav.home': 'Home', 'nav.products': 'Products', 'nav.music': 'Music', 'nav.categories': 'Categories',
      'hero.badge': 'dm.mk · Collection',
      'hero.title': 'Everyday essentials,<br><span class="gradient-text">simply chosen.</span>',
      'hero.sub': 'Care, home and lifestyle products for everyone. Clear choices, honest quality, made for your day.',
      'hero.shop': 'Shop Collection', 'hero.cats': 'Explore Categories', 'hero.music': '♫ In-Store Music',
      'music.title': 'In-Store Music',
      'music.desc': 'Continuous DJ mixes by Dino Ringov for dm stores. Press play once and it keeps going, mix after mix.',
      'music.all': 'All styles', 'music.store': '⛶ Store mode', 'music.exit': '✕ Exit store mode',
      'music.mixcloud': 'All mixes on Mixcloud →', 'music.buyx': 'New: buy the track X by Dino Ringov · $5 (PayPal) →', 'music.upnext': 'Up next', 'music.mixes': '{n} mixes',
      'music.tap': 'Tap to start the music',
      'np.ready': 'Ready', 'np.playing': 'Now playing', 'np.paused': 'Paused', 'np.loading': 'Loading…',
      'np.unavailable': 'Unavailable', 'np.loadingMixes': 'Loading mixes…', 'np.failed': 'Could not load the mixes',
      'np.failedHint': 'Check the internet connection and reload the page.', 'aria.play': 'Play', 'aria.pause': 'Pause',
      'prod.title': 'dm brands',
      'prod.desc': "Everyday favourites from dm's own brands. Ask in store for availability and prices.",
      'prod.search': 'Search products or brands...', 'prod.all': 'All', 'prod.more': 'Load More',
      'prod.view': 'View', 'prod.ondm': 'On dm.mk ↗', 'prod.brandLink': 'See the brand on dm.mk ↗',
      'cat.face': 'Face care', 'cat.hair': 'Hair', 'cat.body': 'Body care', 'cat.baby': 'Baby', 'cat.home': 'Home', 'cat.health': 'Health & food',
      'cats.title': 'Browse by category', 'cats.desc': 'Find the right product for every part of your day.',
      'cats.face': 'Balea, alverde and more.', 'cats.hair': 'Shampoo, oils and salon care.', 'cats.body': 'Shower, lotion and deodorant.',
      'cats.baby': 'babylove wipes and nappies.', 'cats.home': 'Denkmit and Profissimo.', 'cats.health': 'Mivolis, Dontodent and dmBio.',
      'foot.desc': 'In-store music and everyday dm brands.', 'foot.site': 'This site', 'foot.music': 'In-store music',
      'foot.brands': 'dm brands', 'foot.cats': 'Categories', 'foot.dm': 'dm Macedonia', 'foot.dmbrands': 'Brands at dm ↗',
      'foot.rights': 'All rights reserved.', 'lang.switch': 'МК', 'lang.label': 'Прикажи на македонски'
    },
    mk: {
      'title': 'dm.mk | Музика во продавница и dm марки',
      'nav.home': 'Почетна', 'nav.products': 'Производи', 'nav.music': 'Музика', 'nav.categories': 'Категории',
      'hero.badge': 'dm.mk · Колекција',
      'hero.title': 'Секојдневни производи,<br><span class="gradient-text">едноставно избрани.</span>',
      'hero.sub': 'Производи за нега, дом и секојдневие за секого. Јасен избор и искрен квалитет за вашиот ден.',
      'hero.shop': 'Погледнете производи', 'hero.cats': 'Категории', 'hero.music': '♫ Музика во продавница',
      'music.title': 'Музика во продавницата',
      'music.desc': 'Континуирани DJ миксови од Dino Ringov за dm продавниците. Притиснете play еднаш и музиката продолжува, микс по микс.',
      'music.all': 'Сите стилови', 'music.store': '⛶ Режим за продавница', 'music.exit': '✕ Излез од режимот',
      'music.mixcloud': 'Сите миксови на Mixcloud →', 'music.buyx': 'Ново: купете ја песната X од Dino Ringov · $5 (PayPal) →', 'music.upnext': 'Следно', 'music.mixes': '{n} миксови',
      'music.tap': 'Допрете за да започне музиката',
      'np.ready': 'Подготвено', 'np.playing': 'Сега свири', 'np.paused': 'Паузирано', 'np.loading': 'Се вчитува…',
      'np.unavailable': 'Недостапно', 'np.loadingMixes': 'Се вчитуваат миксовите…', 'np.failed': 'Миксовите не можат да се вчитаат',
      'np.failedHint': 'Проверете ја интернет врската и освежете ја страницата.', 'aria.play': 'Пушти', 'aria.pause': 'Пауза',
      'prod.title': 'dm марки',
      'prod.desc': 'Омилени секојдневни производи од сопствените марки на dm. Прашајте во продавница за достапност и цени.',
      'prod.search': 'Пребарај производи или марки...', 'prod.all': 'Сите', 'prod.more': 'Прикажи повеќе',
      'prod.view': 'Погледни', 'prod.ondm': 'На dm.mk ↗', 'prod.brandLink': 'Марката на dm.mk ↗',
      'cat.face': 'Нега на лице', 'cat.hair': 'Коса', 'cat.body': 'Нега на тело', 'cat.baby': 'Бебиња', 'cat.home': 'Дом', 'cat.health': 'Здравје и исхрана',
      'cats.title': 'Категории', 'cats.desc': 'Вистинскиот производ за секој дел од денот.',
      'cats.face': 'Balea, alverde и повеќе.', 'cats.hair': 'Шампони, масла и професионална нега.', 'cats.body': 'Туширање, лосиони и дезодоранси.',
      'cats.baby': 'babylove марамчиња и пелени.', 'cats.home': 'Denkmit и Profissimo.', 'cats.health': 'Mivolis, Dontodent и dmBio.',
      'foot.desc': 'Музика во продавница и секојдневни dm марки.', 'foot.site': 'Оваа страница', 'foot.music': 'Музика во продавница',
      'foot.brands': 'dm марки', 'foot.cats': 'Категории', 'foot.dm': 'dm Македонија', 'foot.dmbrands': 'Марки во dm ↗',
      'foot.rights': 'Сите права задржани.', 'lang.switch': 'EN', 'lang.label': 'Show in English'
    }
  };

  window.LANG = LANG;
  window.t = (key, vars) => {
    let s = (T[LANG][key] ?? T.en[key] ?? key);
    for (const k in vars || {}) s = s.replace('{' + k + '}', vars[k]);
    return s;
  };

  function apply() {
    document.documentElement.lang = LANG;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    const sw = document.getElementById('lang-switch');
    if (sw) {
      sw.textContent = t('lang.switch');
      sw.setAttribute('aria-label', t('lang.label'));
      sw.addEventListener('click', () => {
        localStorage.setItem(STORE_KEY, LANG === 'mk' ? 'en' : 'mk');
        const u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.toString();
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
