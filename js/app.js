import { initLakeComoMap } from './map3d.js?v=6';
import { initVilla3D } from './villa3d.js?v=6';
import { initBookingSystem } from './booking.js?v=6';
import { initSections } from './sections.js?v=6';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const LOCALES = {
  en: {
    name: 'English',
    language: 'Language',
    choose: 'Choose language',
    menu: 'Menu',
    navigation: 'Sections',
    seasons: 'Seasons',
    itinerary: 'Suggested day plans',
  },
  it: {
    name: 'Italiano',
    language: 'Lingua',
    choose: 'Scegliete la lingua',
    menu: 'Menu',
    navigation: 'Sezioni',
    seasons: 'Stagioni',
    itinerary: 'Itinerari consigliati',
  },
  fr: {
    name: 'Français',
    language: 'Langue',
    choose: 'Choisir la langue',
    menu: 'Menu',
    navigation: 'Rubriques',
    seasons: 'Saisons',
    itinerary: 'Idées de journée',
  },
  de: {
    name: 'Deutsch',
    language: 'Sprache',
    choose: 'Sprache auswählen',
    menu: 'Menü',
    navigation: 'Abschnitte',
    seasons: 'Jahreszeiten',
    itinerary: 'Ausflugsvorschläge',
  },
};

let currentLocale = 'en';
let mapController = null;
let villa3dController = null;
let bookingController = null;
let sectionsController = null;
let returnTarget = null;

function getLocale() {
  return currentLocale;
}

/* ==========================================================================
   Mobile Menu
   ========================================================================== */
const menu = $('#menu');
const menuButton = $('#menu-btn');

function showMenu(open, returnFocus = false) {
  if (!menu || !menuButton) return;
  if (open) toggleLocales(false);
  menu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
  document.body.classList.toggle('menu-open', open);
  document.documentElement.classList.toggle('menu-open', open);
  if (!open && returnFocus) {
    menuButton.focus();
  }
}

menuButton?.addEventListener('click', () => showMenu(menu.hidden));
menu?.addEventListener('click', (event) => {
  if (event.target.closest('a')) showMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu && !menu.hidden) {
    showMenu(false, true);
  }
});
matchMedia('(min-width: 1121px)').addEventListener('change', (event) => {
  if (event.matches) showMenu(false);
});

/* ==========================================================================
   Multilingual i18n (EN / IT / FR / DE)
   ========================================================================== */
const languageButton = $('#lang');
const localeList = $('#locale-list');
const localeOptions = $$('[data-locale]');
const translations = $$('[data-it]').map((el) => ({
  el,
  en: el.innerHTML,
  it: el.dataset.it,
  fr: el.dataset.fr,
  de: el.dataset.de,
}));

function setLocale(code) {
  const safeCode = Object.hasOwn(LOCALES, code) ? code : 'en';
  currentLocale = safeCode;
  const messages = LOCALES[safeCode];
  document.documentElement.lang = safeCode;

  for (const item of translations) {
    item.el.innerHTML = item[safeCode] ?? item.en;
  }

  const localeBadge = $('#current-locale');
  if (localeBadge) localeBadge.textContent = safeCode.toUpperCase();

  const localeTitle = localeList?.querySelector('.locale-title');
  if (localeTitle) localeTitle.textContent = messages.language;

  languageButton?.setAttribute('aria-label', `${messages.choose}, ${messages.name}`);

  const ariaMap = {
    '.wide-nav': messages.navigation,
    '#menu': messages.menu,
    '#menu-btn': messages.menu,
    '.journey-tabs': messages.itinerary,
  };
  for (const [selector, label] of Object.entries(ariaMap)) {
    const node = $(selector);
    if (node) node.setAttribute('aria-label', label);
  }

  localeOptions.forEach((option) => {
    option.setAttribute('aria-pressed', String(option.dataset.locale === safeCode));
  });

  bookingController?.setLocale?.(safeCode);
  sectionsController?.setLocale?.(safeCode);
  mapController?.setLocale?.(safeCode);
  villa3dController?.setLocale?.(safeCode);
}

function initialLocale() {
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested && Object.hasOwn(LOCALES, requested)) return requested;
  try {
    const saved = localStorage.getItem('villa-language');
    if (saved && Object.hasOwn(LOCALES, saved)) return saved;
  } catch {
    // ignore storage restrictions
  }
  const browserMatch = (navigator.languages || [navigator.language || 'en'])
    .map((l) => l.toLowerCase().split('-')[0])
    .find((l) => Object.hasOwn(LOCALES, l));
  return browserMatch || 'en';
}

function toggleLocales(open, returnFocus = false) {
  if (!localeList || !languageButton) return;
  if (open && menu && !menu.hidden) showMenu(false);
  localeList.hidden = !open;
  languageButton.setAttribute('aria-expanded', String(open));
  if (open) {
    localeList.querySelector('[aria-pressed="true"]')?.focus();
  } else if (returnFocus) {
    languageButton.focus();
  }
}

languageButton?.addEventListener('click', () => toggleLocales(localeList.hidden));
localeOptions.forEach((option) => {
  option.addEventListener('click', () => {
    const code = option.dataset.locale;
    setLocale(code);
    try {
      localStorage.setItem('villa-language', code);
    } catch {
      // ignore
    }
    const url = new URL(location.href);
    url.searchParams.set('lang', code);
    history.replaceState(history.state, '', url);
    toggleLocales(false, true);
  });
});

document.addEventListener('click', (event) => {
  if (menu && !menu.hidden && !event.target.closest('#menu') && !event.target.closest('#menu-btn')) {
    showMenu(false);
  }
  if (localeList && !localeList.hidden && !event.target.closest('.locale-control')) {
    toggleLocales(false);
  }
});

localeList?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.stopPropagation();
    toggleLocales(false, true);
  }
});

/* ==========================================================================
   Scroll Sync (Masthead + Four Seasons Almanac)
   ========================================================================== */
const mast = $('#mast');
const stories = $$('[data-story]');
const almanac = $('.almanac');
const plates = $$('[data-plate]');
const ticks = $$('[data-tick]');
let scrollQueued = false;

function updateScroll() {
  scrollQueued = false;
  mast?.classList.toggle('solid', window.scrollY > 54);

  if (almanac && stories.length) {
    const focusLine = window.innerHeight * 0.52;
    let current = stories[0].dataset.story;
    for (const story of stories) {
      if (story.getBoundingClientRect().top <= focusLine) {
        current = story.dataset.story;
      }
    }
    almanac.dataset.current = current;
    plates.forEach((plate) => plate.classList.toggle('active', plate.dataset.plate === current));
    ticks.forEach((tick) => tick.classList.toggle('on', tick.dataset.tick === current));
  }

  // Highlight active section in top navigation
  const navLinks = $$('.wide-nav a[href^="#"]');
  let activeHash = '';
  const offset = (mast?.offsetHeight || 74) + 80;
  for (const link of navLinks) {
    const target = document.getElementById(link.hash.slice(1));
    if (target && target.getBoundingClientRect().top <= offset) {
      activeHash = link.hash;
    }
  }
  navLinks.forEach((link) => {
    if (link.hash === activeHash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scheduleScroll() {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(updateScroll);
  }
}

window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
updateScroll();

/* ==========================================================================
   Hosts' Notebook Deep Links & Itinerary Tabs
   ========================================================================== */
function revealGuide(hash) {
  if (!hash || hash.length < 2) return;
  const target = document.getElementById(hash.slice(1));
  const row = target?.closest('.guide-row');
  if (row) row.open = true;
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || link.hasAttribute('data-map-place')) return;
  const hash = link.getAttribute('href');
  if (!hash || hash.length < 2) return;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  event.preventDefault();
  revealGuide(hash);
  if (hash === '#terrain') ensureMap();
  if (hash === '#villa-3d') ensureVilla3D();
  if (menu && !menu.hidden) showMenu(false);

  const barHeight = mast?.offsetHeight || 74;
  const top = target.getBoundingClientRect().top + window.scrollY - barHeight - 8;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  history.replaceState(history.state, '', hash);
});
window.addEventListener('hashchange', () => revealGuide(location.hash));
revealGuide(location.hash);

$$('.journey-tabs button').forEach((button) => {
  button.addEventListener('click', () => {
    $$('[data-day]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    $$('[data-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.panel !== button.dataset.day;
    });
  });
});

/* Graceful image fallback for hero / editorial images */
for (const photo of $$('main > section > figure img, .hero-media img, .supper-img img')) {
  const hideBroken = () => {
    photo.hidden = true;
    const caption = photo.closest('figure')?.querySelector('figcaption');
    if (caption) caption.hidden = true;
  };
  photo.addEventListener('error', hideBroken);
  if (photo.complete && !photo.naturalWidth) hideBroken();
}

/* ==========================================================================
   Initialize Feature Modules (Booking, Gallery/Google/Instagram, 3D Map)
   ========================================================================== */
function ensureMap() {
  if (mapController) return mapController;
  const stageEl = $('#map-stage');
  if (!stageEl) return null;
  mapController = initLakeComoMap({
    stageEl,
    pickerEl: $('#place-picker'),
    selectionEl: $('#map-selection'),
    directionsEl: $('#map-directions'),
    websiteEl: $('#map-website'),
    returnEl: $('#map-return'),
    sourceEl: $('#terrain-source'),
    getLocale,
  });
  return mapController;
}

// Mount booking system
const bookingRoot = $('#booking-root');
if (bookingRoot) {
  bookingController = initBookingSystem({ rootEl: bookingRoot, getLocale });
}

// Mount photo gallery, Google Business & Reviews, and Instagram "What's On"
sectionsController = initSections({
  galleryEl: $('#gallery-root'),
  googleEl: $('#reviews-root'),
  instagramEl: $('#whats-on-root'),
  getLocale,
});

// Mount 3D architectural villa mockup eagerly so it always renders reliably
const villa3dRoot = $('#villa3d-root');
function ensureVilla3D() {
  if (villa3dController || !villa3dRoot) return villa3dController;
  try {
    villa3dController = initVilla3D({ containerEl: villa3dRoot, getLocale });
  } catch (err) {
    console.error('Failed to initialize 3D villa mockup:', err);
  }
  return villa3dController;
}
ensureVilla3D();

// Lazy-init 3D map when scrolled into view
const terrainSection = $('#terrain');
if (terrainSection && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        ensureMap();
        observer.disconnect();
      }
    },
    { rootMargin: '220px' }
  );
  observer.observe(terrainSection);
} else {
  ensureMap();
}

// Deep-linking any [data-map-place] button/link anywhere on the page into the 3D map
document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-map-place]');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return;
  }
  event.preventDefault();
  returnTarget = link;
  const returnEl = $('#map-return');
  if (returnEl) returnEl.hidden = false;

  const ctrl = ensureMap();
  ctrl?.selectPlace?.(link.dataset.mapPlace);
  $('#terrain')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  $('#map-title')?.focus({ preventScroll: true });
});

$('#map-return')?.addEventListener('click', (event) => {
  if (!returnTarget) return;
  event.preventDefault();
  returnTarget.focus({ preventScroll: true });
  returnTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Apply initial language across the entire site
setLocale(initialLocale());

/* ==========================================================================
   Legal / GDPR / Cancellation & Alloggiati Web Modal
   ========================================================================== */
const legalModal = $('#legal-modal');
if (legalModal) {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-legal]');
    if (trigger) {
      if (typeof legalModal.showModal === 'function') {
        legalModal.showModal();
      } else {
        legalModal.setAttribute('open', '');
      }
      const sectionKey = trigger.dataset.openLegal;
      const targetBlock = document.getElementById(`legal-${sectionKey}`);
      targetBlock?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (event.target.closest('[data-close-legal]') || event.target === legalModal) {
      legalModal.close?.();
      legalModal.removeAttribute('open');
    }
  });
}
