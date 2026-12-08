/**
 * main.js — Moryjin Hub 2-in-1 Entry Point, Router, View Transitions & Accessibility Focus Routing
 */
import { iconSvg } from './icons.js';
import { getSavedLang, setSavedLang, t } from './i18n.js';
import { initThemeSync, toggleColorScheme } from './theme.js';
import { loadAppsWithLiveSync } from './services/github-releases.js';
import { createNovelsStore } from './services/novels-store.js';
import { renderHomeView } from './views/home-view.js';
import {
  renderAppsView,
  bindDialogLightDismissFallback,
  populateAppDialog,
} from './views/apps-view.js';
import { renderVerifyView } from './views/verify-view.js';
import { renderNovelsView } from './views/novels-view.js';
import { renderReaderView } from './views/reader-view.js';

const state = {
  lang: getSavedLang(),
  apps: [],
  syncStatus: 'fallback',
  catalog: null,
  novelsStore: createNovelsStore(),
};

const mainEl = document.getElementById('main-view');
const dialogEl = document.getElementById('app-detail-dialog');
const toastEl = document.getElementById('live-toast');
let toastTimer = null;

function announceToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    announceToast(t(state.lang, 'copiedToast'));
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.className = 'visually-hidden';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    announceToast(t(state.lang, 'copiedToast'));
  }
}

function openAppDialog(app) {
  if (!dialogEl) return;
  populateAppDialog(dialogEl, app, state.lang, copyText);
  dialogEl.showModal();
}

function parseRoute() {
  const hash = (window.location.hash || '#/').replace(/^#/, '');
  const parts = hash.split('/').filter(Boolean);
  if (parts.length === 0) return { view: 'home' };
  if (parts[0] === 'apps') return { view: 'apps' };
  if (parts[0] === 'verify') return { view: 'verify' };
  if (parts[0] === 'novels') return { view: 'novels', novelId: parts[1] || null };
  if (parts[0] === 'read' && parts[1]) {
    return {
      view: 'reader',
      novelId: parts[1],
      chapterNumber: Number(parts[2]) || 1,
      chapterLang: parts[3] === 'en' ? 'en' : 'ar',
    };
  }
  return { view: 'home' };
}

function paintChrome() {
  const lang = state.lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';

  const skip = document.getElementById('skip-link');
  if (skip) skip.textContent = t(lang, 'skipToContent');

  const brandName = document.getElementById('brand-name');
  const brandSub = document.getElementById('brand-sub');
  if (brandName) brandName.textContent = t(lang, 'siteName');
  if (brandSub) brandSub.textContent = t(lang, 'siteTag');

  const navMap = {
    home: ['home', t(lang, 'navHome')],
    apps: ['apps', t(lang, 'navApps')],
    novels: ['book', t(lang, 'navNovels')],
    verify: ['shield', t(lang, 'navVerify')],
  };
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const key = link.dataset.nav;
    const [ic, label] = navMap[key] || ['home', key];
    link.innerHTML = `${iconSvg(ic)}<span>${label}</span>`;
  });

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.innerHTML = `${iconSvg('globe')}<span>${t(lang, 'switchLang')}</span>`;

  const sunText = document.getElementById('theme-to-light-label');
  const moonText = document.getElementById('theme-to-dark-label');
  if (sunText) sunText.textContent = t(lang, 'switchThemeToLight');
  if (moonText) moonText.textContent = t(lang, 'switchThemeToDark');

  const closeBtn = document.getElementById('dialog-close-btn');
  if (closeBtn) closeBtn.setAttribute('aria-label', t(lang, 'closeDialog'));

  const footerNote = document.getElementById('footer-note');
  if (footerNote) footerNote.textContent = t(lang, 'footerNote');
}

function updateActiveNav(view) {
  const mapped = view === 'reader' ? 'novels' : view;
  document.querySelectorAll('[data-nav]').forEach((link) => {
    if (link.dataset.nav === mapped) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

async function renderCurrentRoute({ routeFocus = true } = {}) {
  if (!state.catalog || state.apps.length === 0) return;

  if (typeof window.__moryjinReaderCleanup === 'function') {
    window.__moryjinReaderCleanup();
    window.__moryjinReaderCleanup = null;
  }

  const route = parseRoute();
  updateActiveNav(route.view);

  const ctx = {
    lang: state.lang,
    apps: state.apps,
    syncStatus: state.syncStatus,
    catalog: state.catalog,
    novelsStore: state.novelsStore,
    openAppDialog,
    copyText,
    selectedNovelId: route.novelId,
    novelId: route.novelId,
    chapterNumber: route.chapterNumber,
    chapterLang: route.chapterLang,
  };

  const applyView = async () => {
    if (route.view === 'home') {
      document.title = `${t(state.lang, 'siteName')} | ${t(state.lang, 'siteTag')}`;
      renderHomeView(mainEl, ctx);
    } else if (route.view === 'apps') {
      document.title = `${t(state.lang, 'navApps')} | ${t(state.lang, 'siteName')}`;
      renderAppsView(mainEl, ctx);
    } else if (route.view === 'verify') {
      document.title = `${t(state.lang, 'navVerify')} | ${t(state.lang, 'siteName')}`;
      renderVerifyView(mainEl, ctx);
    } else if (route.view === 'novels') {
      document.title = `${t(state.lang, 'navNovels')} | ${t(state.lang, 'siteName')}`;
      renderNovelsView(mainEl, ctx);
    } else if (route.view === 'reader') {
      await renderReaderView(mainEl, ctx);
    }
    if (route.view !== 'reader') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const focusHeading = () => {
    if (!routeFocus) return;
    const h1 = document.getElementById('view-heading');
    if (h1) h1.focus({ preventScroll: true });
  };

  // Same-Document View Transitions with progressive fallback (Modern Web Guidance)
  if (typeof document.startViewTransition === 'function' && route.view !== 'reader') {
    const transition = document.startViewTransition(applyView);
    transition.finished.finally(focusHeading);
  } else {
    await applyView();
    focusHeading();
  }
}

async function bootstrap() {
  initThemeSync();
  paintChrome();
  bindDialogLightDismissFallback(dialogEl);

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    toggleColorScheme();
  });

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    state.lang = setSavedLang(state.lang === 'ar' ? 'en' : 'ar');
    paintChrome();
    renderCurrentRoute({ routeFocus: false });
  });

  document.getElementById('dialog-close-btn')?.addEventListener('click', () => {
    dialogEl?.close();
  });

  // Load local verified data immediately (zero blocking external calls)
  const [appsRes, catalogRes] = await Promise.all([
    fetch('data/apps-fallback.json').then((r) => r.json()),
    fetch('data/novels-catalog.json').then((r) => r.json()),
  ]);

  state.apps = appsRes.apps || [];
  state.catalog = catalogRes;
  await renderCurrentRoute({ routeFocus: false });

  window.addEventListener('hashchange', () => renderCurrentRoute({ routeFocus: true }));

  // Background live hydration from GitHub Releases API (silently preserves fallback on rate limit)
  const synced = await loadAppsWithLiveSync({ fallbackApps: state.apps });
  if (synced.status !== 'fallback') {
    state.apps = synced.apps;
    state.syncStatus = synced.status;
    const current = parseRoute().view;
    if (current === 'home' || current === 'apps' || current === 'verify') {
      renderCurrentRoute({ routeFocus: false });
    }
  }

  // Register offline PWA Service Worker cleanly (bypass HTTP cache on sw.js update checks)
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  }
}

bootstrap();
