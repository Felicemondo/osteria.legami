'use strict';

/**
 * PRELOAD
 */
const preloader = document.querySelector("[data-preaload]");
window.addEventListener("load", function () {
  preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});

/**
 * add event listener on multiple elements
 */
const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}

/**
 * NAVBAR
 */
const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}
addEventOnElements(navTogglers, "click", toggleNavbar);

/**
 * HEADER & BACK TOP BTN
 */
const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");
let lastScrollPos = 0;

const hideHeader = function () {
  const isScrollBottom = lastScrollPos < window.scrollY;
  if (isScrollBottom) { header.classList.add("hide"); }
  else { header.classList.remove("hide"); }
  lastScrollPos = window.scrollY;
}

window.addEventListener("scroll", function () {
  if (window.scrollY >= 50) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
    hideHeader();
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});

/**
 * HERO SLIDER
 */
const heroSlider = document.querySelector("[data-hero-slider]");
const heroSliderItems = document.querySelectorAll("[data-hero-slider-item]");
const heroSliderPrevBtn = document.querySelector("[data-prev-btn]");
const heroSliderNextBtn = document.querySelector("[data-next-btn]");

let currentSlidePos = 0;
let lastActiveSliderItem = heroSliderItems[0];

const updateSliderPos = function () {
  lastActiveSliderItem.classList.remove("active");
  heroSliderItems[currentSlidePos].classList.add("active");
  lastActiveSliderItem = heroSliderItems[currentSlidePos];
}

const slideNext = function () {
  if (currentSlidePos >= heroSliderItems.length - 1) { currentSlidePos = 0; }
  else { currentSlidePos++; }
  updateSliderPos();
}
heroSliderNextBtn.addEventListener("click", slideNext);

const slidePrev = function () {
  if (currentSlidePos <= 0) { currentSlidePos = heroSliderItems.length - 1; }
  else { currentSlidePos--; }
  updateSliderPos();
}
heroSliderPrevBtn.addEventListener("click", slidePrev);

let autoSlideInterval;
const autoSlide = function () {
  autoSlideInterval = setInterval(function () { slideNext(); }, 7000);
}
addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseover", function () {
  clearInterval(autoSlideInterval);
});
addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseout", autoSlide);
window.addEventListener("load", autoSlide);

/**
 * PARALLAX EFFECT
 */
const parallaxItems = document.querySelectorAll("[data-parallax-item]");
let x, y;
window.addEventListener("mousemove", function (event) {
  x = (event.clientX / window.innerWidth * 10) - 5;
  y = (event.clientY / window.innerHeight * 10) - 5;
  x = x - (x * 2);
  y = y - (y * 2);
  for (let i = 0, len = parallaxItems.length; i < len; i++) {
    x = x * Number(parallaxItems[i].dataset.parallaxSpeed);
    y = y * Number(parallaxItems[i].dataset.parallaxSpeed);
    parallaxItems[i].style.transform = `translate3d(${x}px, ${y}px, 0px)`;
  }
});


/**
 * ─────────────────────────────────────────
 *  TRANSLATIONS  (IT / EN)
 * ─────────────────────────────────────────
 */
const translations = {
  it: {
    'topbar.hours': 'Mar–Dom: 12:00–15:00 / 19:00–23:00',
    'nav.home': 'Home',
    'nav.kitchen': 'La cucina',
    'nav.history': 'Storia',
    'nav.experience': 'Esperienza',
    'nav.events': 'Eventi',
    'nav.visit': 'Vieni a trovarci',
    'nav.sidebar.hours': 'Mar–Sab: 19:00–23:30 / Dom: 12:00–15:30',
    'nav.book': 'Prenota per telefono',
    'hero.s1.sub': 'Osteria di famiglia a Marcianise',
    'hero.s1.title': 'Il gusto di casa,<br>nella tua osteria di famiglia',
    'hero.s1.text': "Legami è l'osteria che nasce dai gesti semplici della nostra terra: pane caldo, mani che ricordano, sapori veri da condividere attorno allo stesso tavolo.",
    'hero.s1.btn': 'Prenota il tuo tavolo',
    'hero.s2.sub': 'Cucina autentica campana',
    'hero.s2.title': 'I sapori della stagione,<br>ogni giorno in tavola',
    'hero.s2.text': 'Ingredienti freschi e locali, ricette tramandate di generazione in generazione: ogni piatto è un viaggio nella tradizione campana.',
    'hero.s2.btn': 'Prenota il tuo tavolo',
    'hero.s3.sub': 'Un luogo che profuma di casa',
    'hero.s3.title': 'Ogni piatto racconta<br>una storia di famiglia',
    'hero.s3.text': "Un'accoglienza calda, un ambiente raccolto, la tavola apparecchiata come a casa. Questo è Legami.",
    'hero.s3.btn': 'Prenota il tuo tavolo',
    'hero.booknow': 'Prenota ora',
    'service.sub': 'La nostra cucina',
    'service.title': 'Cosa troverai in tavola',
    'service.text': 'Antipasti, primi, secondi e dolci fatti in casa: una selezione autentica che cambia con le stagioni e i sapori del territorio campano.',
    'service.c1': 'Antipasti',
    'service.c2': 'Primi piatti',
    'service.c3': 'Dolci fatti in casa',
    'service.discover': 'Scopri',
    'about.sub': 'La nostra storia',
    'about.title': 'Una storia di legami veri',
    'about.text': "Osteria Legami nasce da una terra che ricorda: gesti semplici, pane caldo, mani che hanno imparato prima di parlare. Qui ogni piatto è un racconto di famiglia, un invito a sedersi e sentirsi subito a casa.",
    'about.book': 'Prenota per telefono',
    'features.sub': 'Perché sceglierci',
    'features.title': 'I nostri valori',
    'features.c1.title': 'Ingredienti del territorio',
    'features.c1.text': 'Materie prime locali e stagionali, selezionate con cura per garantire sapori autentici e genuini.',
    'features.c2.title': 'Ricette di famiglia',
    'features.c2.text': "Piatti che nascono dalla tradizione campana e dalle memorie di casa, tramandate nel tempo con amore.",
    'features.c3.title': 'Cura in ogni dettaglio',
    'features.c3.text': "Impiattamenti curati ma senza perdere la semplicità e il calore dell'osteria di famiglia.",
    'features.c4.title': 'Menu dinamico',
    'features.c4.text': 'Il menu cambia con le stagioni e la disponibilità del mercato: ogni visita è una nuova scoperta.',
    'event.sub': 'Le nostre serate',
    'event.title': 'Prossimi eventi',
    'event.c1.sub': 'Cena degustazione',
    'event.c1.title': 'Una serata tra sapori campani: menu degustazione con abbinamenti vino.',
    'event.c2.sub': 'Pranzo della domenica',
    'event.c2.title': 'La domenica a Legami: il pranzo in famiglia come una volta, ogni settimana.',
    'event.c3.sub': 'Evento privato',
    'event.c3.title': 'Celebra la tua ricorrenza in un ambiente raccolto e curato, riservato solo per voi.',
    'cta.book': 'Prenota il tuo tavolo',
    'footer.stay': 'Resta in contatto',
    'footer.sub.text': 'Iscriviti per ricevere ',
    'footer.sub.span': 'novità ed eventi in anteprima.',
    'footer.email': 'La tua email',
    'footer.subscribe': 'Iscriviti',
    'footer.hours': 'Mar–Dom: 12:00–15:00 / 19:00–23:00',
    'footer.book': 'Prenota: +39 0823 000000',
    'footer.nav.home': 'Home',
    'footer.nav.kitchen': 'La cucina',
    'footer.nav.history': 'Storia',
    'footer.nav.experience': 'Esperienza',
    'footer.nav.events': 'Eventi',
    'footer.privacy': 'Privacy',
    'footer.copyright': '© 2026 Legami – Osteria di famiglia. Tutti i diritti riservati.',
  },

  en: {
    'topbar.hours': 'Tue–Sun: 12:00–15:00 / 19:00–23:00',
    'nav.home': 'Home',
    'nav.kitchen': 'The Kitchen',
    'nav.history': 'History',
    'nav.experience': 'Experience',
    'nav.events': 'Events',
    'nav.visit': 'Come Visit Us',
    'nav.sidebar.hours': 'Tue–Sat: 7pm–11:30pm / Sun: 12pm–3:30pm',
    'nav.book': 'Book by Phone',
    'hero.s1.sub': 'Family Osteria in Marcianise',
    'hero.s1.title': 'The taste of home,<br>in your family osteria',
    'hero.s1.text': 'Legami is the osteria born from the simple gestures of our land: warm bread, hands that remember, true flavors to share around the same table.',
    'hero.s1.btn': 'Book Your Table',
    'hero.s2.sub': 'Authentic Campanian Cuisine',
    'hero.s2.title': 'Seasonal flavors,<br>every day on the table',
    'hero.s2.text': 'Fresh, local ingredients, recipes passed down from generation to generation: every dish is a journey through Campanian tradition.',
    'hero.s2.btn': 'Book Your Table',
    'hero.s3.sub': 'A place that feels like home',
    'hero.s3.title': 'Every dish tells<br>a family story',
    'hero.s3.text': 'A warm welcome, an intimate setting, the table set just like home. This is Legami.',
    'hero.s3.btn': 'Book Your Table',
    'hero.booknow': 'Book Now',
    'service.sub': 'Our Kitchen',
    'service.title': "What You'll Find on the Table",
    'service.text': 'Starters, first courses, mains and homemade desserts: an authentic selection that changes with the seasons and the flavors of the Campanian territory.',
    'service.c1': 'Starters',
    'service.c2': 'First Courses',
    'service.c3': 'Homemade Desserts',
    'service.discover': 'Discover',
    'about.sub': 'Our Story',
    'about.title': 'A Story of True Bonds',
    'about.text': 'Osteria Legami is born from a land that remembers: simple gestures, warm bread, hands that learned before they could speak. Here every dish is a family story, an invitation to sit and feel right at home.',
    'about.book': 'Book by Phone',
    'features.sub': 'Why Choose Us',
    'features.title': 'Our Values',
    'features.c1.title': 'Local Ingredients',
    'features.c1.text': 'Local and seasonal raw materials, carefully selected to guarantee authentic and genuine flavors.',
    'features.c2.title': 'Family Recipes',
    'features.c2.text': 'Dishes born from the Campanian tradition and home memories, passed down through time with love.',
    'features.c3.title': 'Care in Every Detail',
    'features.c3.text': 'Thoughtful plating without losing the simplicity and warmth of a family osteria.',
    'features.c4.title': 'Dynamic Menu',
    'features.c4.text': 'The menu changes with the seasons and market availability: every visit is a new discovery.',
    'event.sub': 'Our Evenings',
    'event.title': 'Upcoming Events',
    'event.c1.sub': 'Tasting Dinner',
    'event.c1.title': 'An evening of Campanian flavors: tasting menu with wine pairings.',
    'event.c2.sub': 'Sunday Lunch',
    'event.c2.title': 'Sundays at Legami: family lunch like the old days, every week.',
    'event.c3.sub': 'Private Event',
    'event.c3.title': 'Celebrate your occasion in an intimate, carefully curated setting, reserved just for you.',
    'cta.book': 'Book Your Table',
    'footer.stay': 'Stay in Touch',
    'footer.sub.text': 'Sign up to receive ',
    'footer.sub.span': 'news and events in advance.',
    'footer.email': 'Your email',
    'footer.subscribe': 'Subscribe',
    'footer.hours': 'Tue–Sun: 12:00–15:00 / 19:00–23:00',
    'footer.book': 'Book: +39 0823 000000',
    'footer.nav.home': 'Home',
    'footer.nav.kitchen': 'The Kitchen',
    'footer.nav.history': 'History',
    'footer.nav.experience': 'Experience',
    'footer.nav.events': 'Events',
    'footer.privacy': 'Privacy',
    'footer.copyright': '© 2026 Legami – Family Osteria. All rights reserved.',
  }
};

let currentLang = 'it';

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;

  /* textContent */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  /* innerHTML – for elements with <br> or inline tags */
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  /* placeholder */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  document.documentElement.lang = lang;
  currentLang = lang;
}


/**
 * ─────────────────────────────────────────
 *  LANGUAGE SWITCHER  (topbar + mobile nav)
 * ─────────────────────────────────────────
 */
const langSwitchers = document.querySelectorAll('[data-lang-switcher]');

const langMeta = {
  it: { flag: '🇮🇹', label: 'IT' },
  en: { flag: '🇬🇧', label: 'EN' }
};

function closeAllDropdowns(except) {
  langSwitchers.forEach(sw => {
    if (sw === except) return;
    sw.classList.remove('open');
    const t = sw.querySelector('.lang-toggle');
    if (t) t.setAttribute('aria-expanded', 'false');
  });
}

function syncAllSwitchers(lang) {
  langSwitchers.forEach(sw => {
    const flagEl  = sw.querySelector('.lang-flag');
    const labelEl = sw.querySelector('.lang-label');
    if (flagEl  && langMeta[lang]) flagEl.textContent  = langMeta[lang].flag;
    if (labelEl && langMeta[lang]) labelEl.textContent = langMeta[lang].label;

    sw.querySelectorAll('.lang-option').forEach(opt => {
      const active = opt.dataset.lang === lang;
      opt.classList.toggle('is-active', active);
      opt.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  });
}

langSwitchers.forEach(sw => {
  const toggle  = sw.querySelector('.lang-toggle');
  const options = sw.querySelectorAll('.lang-option');
  if (!toggle) return;

  toggle.addEventListener('click', e => {
    e.stopPropagation();
    const willOpen = !sw.classList.contains('open');
    closeAllDropdowns(null); // close everything first
    if (willOpen) {
      sw.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });

  options.forEach(option => {
    option.addEventListener('click', () => {
      const lang = option.dataset.lang;
      syncAllSwitchers(lang);
      sw.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      applyTranslations(lang);
      document.dispatchEvent(new CustomEvent('langChange', { detail: { lang } }));
    });
  });

  sw.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      sw.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
});

document.addEventListener('click', () => {
  langSwitchers.forEach(sw => {
    sw.classList.remove('open');
    const t = sw.querySelector('.lang-toggle');
    if (t) t.setAttribute('aria-expanded', 'false');
  });
});


/**
 * ─────────────────────────────────────────
 *  ANCHOR SCROLL — keep URL clean (no hash saved on refresh)
 * ─────────────────────────────────────────
 *
 * Intercepts all in-page anchor clicks:
 * scrolls to the target manually and uses replaceState so
 * the hash is NEVER written to the URL → no jump on F5.
 */

// On load: strip any hash the browser may have stored from a previous visit
window.addEventListener('load', function () {
  if (window.location.hash) {
    history.replaceState(null, document.title, window.location.pathname + window.location.search);
  }
});

// Intercept every internal anchor click
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const hash = this.getAttribute('href');
    if (!hash || hash === '#') return;

    const target = document.querySelector(hash);
    if (!target) return;

    e.preventDefault();

    // Smooth-scroll to the section
    target.scrollIntoView({ behavior: 'smooth' });

    // Keep the URL exactly as it is (no hash appended)
    history.replaceState(null, document.title, window.location.pathname + window.location.search);
  });
});