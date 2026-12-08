/**
 * reader-view.js — Immersive Bilingual Literary Reader (AR Amiri / EN Crimson Text)
 * Lazy-loads any of the 392 chapters on demand, preserves scroll on AR<->EN toggle,
 * supports 3 reading surfaces (Auto/Paper/Night), font controls, and keyboard shortcuts.
 */
import { iconSvg } from '../icons.js';
import { t } from '../i18n.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function renderReaderView(container, ctx) {
  const { lang, novelId, chapterNumber, chapterLang, catalog, novelsStore } = ctx;
  const activeChapterLang = chapterLang === 'en' ? 'en' : 'ar';
  const isChapterEn = activeChapterLang === 'en';
  const prefs = novelsStore.getPrefs();

  // Remove any previous scroll/keyboard listeners attached by prior chapter
  if (typeof window.__moryjinReaderCleanup === 'function') {
    window.__moryjinReaderCleanup();
    window.__moryjinReaderCleanup = null;
  }

  container.innerHTML = `
    <div class="reader-progress" aria-hidden="true"><div class="reader-progress__bar" id="reader-bar"></div></div>
    <div class="reader-shell" id="reader-shell" data-surface="${esc(prefs.surface)}">
      <div class="reader-toolbar">
        <a href="#/novels/${esc(novelId)}" class="btn btn--ghost">${iconSvg(lang === 'en' ? 'arrowLeft' : 'arrowRight')} ${esc(t(lang, 'readerBack'))}</a>
        <span class="pill">${esc(t(lang, 'readerLoading'))}</span>
      </div>
      <div style="padding:48px 24px;text-align:center;color:var(--ink-secondary);">${esc(t(lang, 'readerLoading'))}</div>
    </div>
  `;

  let loaded;
  try {
    loaded = await novelsStore.loadChapter(catalog, novelId, chapterNumber, activeChapterLang);
  } catch {
    container.innerHTML = `
      <div class="verify-result verify-result--fail">
        <p style="margin:0">${esc(t(lang, 'readerError'))}</p>
        <div class="btn-row"><a class="btn" href="#/novels">${esc(t(lang, 'readerBack'))}</a></div>
      </div>`;
    return;
  }

  const { meta, data } = loaded;
  const minutes = Math.max(1, Math.round((data.wordCount || 600) / (isChapterEn ? 230 : 185)));
  const altLang = isChapterEn ? 'ar' : 'en';
  const novelTitle = isChapterEn ? meta.novel.title_en : meta.novel.title_ar;

  document.title = `${data.title} — ${novelTitle} | ${t(lang, 'siteName')}`;

  container.innerHTML = `
    <div class="reader-progress" aria-hidden="true"><div class="reader-progress__bar" id="reader-bar"></div></div>
    <article class="reader-shell reader-article" id="reader-shell" data-surface="${esc(prefs.surface)}" lang="${activeChapterLang}" dir="${isChapterEn ? 'ltr' : 'rtl'}">
      <div class="reader-toolbar" dir="${lang === 'en' ? 'ltr' : 'rtl'}">
        <a href="#/novels/${esc(novelId)}" class="btn btn--ghost">${iconSvg(lang === 'en' ? 'arrowLeft' : 'arrowRight')} ${esc(t(lang, 'readerBack'))}</a>

        <div class="btn-row">
          <a href="#/read/${esc(novelId)}/${meta.chapter.number}/${altLang}" class="btn btn--ghost" id="reader-switch-lang">
            ${iconSvg('globe')} ${esc(isChapterEn ? 'قراءة بالعربية (AR)' : 'Read in English (EN)')}
          </a>
          <button type="button" class="btn btn--icon btn--ghost" id="font-dec" aria-label="Decrease font size">A-</button>
          <button type="button" class="btn btn--icon btn--ghost" id="font-inc" aria-label="Increase font size">A+</button>
          <button type="button" class="btn btn--ghost" id="surface-cycle">${esc(
            prefs.surface === 'paper'
              ? t(lang, 'readerSurfacePaper')
              : prefs.surface === 'night'
                ? t(lang, 'readerSurfaceNight')
                : t(lang, 'readerSurfaceAuto')
          )}</button>
        </div>
      </div>

      <header class="reader-header">
        <span class="eyebrow">${esc(novelTitle)} · ${esc(data.arcName)}</span>
        <h1 id="view-heading" tabindex="-1" class="reader-header__title">${esc(data.title)}</h1>
        <div class="btn-row" style="justify-content:center;margin-top:10px;">
          <span class="pill pill--accent ltr-token">${data.number} / ${meta.total}</span>
          <span class="pill">${data.wordCount.toLocaleString()} ${esc(isChapterEn ? 'words' : 'كلمة')}</span>
          <span class="pill">${minutes} ${esc(isChapterEn ? 'min read' : 'دقيقة قراءة')}</span>
        </div>
        ${
          data.epigraph
            ? `<blockquote class="reader-epigraph" id="reader-epigraph"></blockquote>`
            : ''
        }
      </header>

      <div class="reader-prose" id="reader-prose" style="--reader-font-size:${prefs.fontSize}px;--reader-line-height:${prefs.lineHeight};"></div>

      <nav class="reader-nav" aria-label="Chapter pagination" dir="${lang === 'en' ? 'ltr' : 'rtl'}">
        ${
          meta.prev
            ? `<a class="chapter-link" href="#/read/${esc(novelId)}/${meta.prev.number}/${activeChapterLang}">
                <span><small style="color:var(--ink-muted);display:block;">${esc(t(lang, 'readerPrev'))}</small><strong>${meta.prev.number}. ${esc(isChapterEn ? meta.prev.title_en : meta.prev.title_ar)}</strong></span>
              </a>`
            : '<span></span>'
        }
        ${
          meta.next
            ? `<a class="chapter-link" href="#/read/${esc(novelId)}/${meta.next.number}/${activeChapterLang}">
                <span><small style="color:var(--ink-muted);display:block;">${esc(t(lang, 'readerNext'))}</small><strong>${meta.next.number}. ${esc(isChapterEn ? meta.next.title_en : meta.next.title_ar)}</strong></span>
              </a>`
            : '<span></span>'
        }
      </nav>
    </article>
  `;

  // Populate prose & epigraph via textContent (strict XSS safety)
  const epigraphEl = container.querySelector('#reader-epigraph');
  if (epigraphEl && data.epigraph) {
    epigraphEl.textContent = data.epigraphSource
      ? `${data.epigraph} — ${data.epigraphSource}`
      : data.epigraph;
  }

  const proseEl = container.querySelector('#reader-prose');
  const frag = document.createDocumentFragment();
  for (const para of data.paragraphs) {
    const p = document.createElement('p');
    p.textContent = String(para);
    frag.appendChild(p);
  }
  proseEl.appendChild(frag);

  // Restore saved scroll ratio if resuming same chapter
  const progressMap = novelsStore.getProgressMap();
  const prevState = progressMap[novelId];
  novelsStore.saveProgress(novelId, meta.chapter.number, activeChapterLang, prevState?.chapterNumber === meta.chapter.number ? prevState.scrollRatio : 0);

  const shell = container.querySelector('#reader-shell');
  const bar = container.querySelector('#reader-bar');
  let currentPrefs = { ...prefs };

  function updateFont(delta) {
    currentPrefs = novelsStore.savePrefs({ fontSize: currentPrefs.fontSize + delta });
    proseEl.style.setProperty('--reader-font-size', `${currentPrefs.fontSize}px`);
  }

  container.querySelector('#font-dec')?.addEventListener('click', () => updateFont(-1));
  container.querySelector('#font-inc')?.addEventListener('click', () => updateFont(1));

  const surfaces = ['auto', 'paper', 'night'];
  const surfaceBtn = container.querySelector('#surface-cycle');
  surfaceBtn?.addEventListener('click', () => {
    const next = surfaces[(surfaces.indexOf(currentPrefs.surface) + 1) % surfaces.length];
    currentPrefs = novelsStore.savePrefs({ surface: next });
    shell.dataset.surface = next;
    surfaceBtn.textContent =
      next === 'paper'
        ? t(lang, 'readerSurfacePaper')
        : next === 'night'
          ? t(lang, 'readerSurfaceNight')
          : t(lang, 'readerSurfaceAuto');
  });

  // Preserve reading ratio on language switch
  const switchLangEl = container.querySelector('#reader-switch-lang');
  switchLangEl?.addEventListener('click', () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    novelsStore.saveProgress(novelId, meta.chapter.number, altLang, window.scrollY / maxScroll);
  });

  if (prevState && prevState.chapterNumber === meta.chapter.number && prevState.scrollRatio > 0.03) {
    requestAnimationFrame(() => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: Math.round(maxScroll * prevState.scrollRatio), behavior: 'instant' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  let saveTimer = null;
  const onScroll = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (bar) bar.style.width = `${(ratio * 100).toFixed(1)}%`;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      novelsStore.saveProgress(novelId, meta.chapter.number, activeChapterLang, ratio);
    }, 350);
  };

  const onKeyDown = (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === '+' || e.key === '=') updateFont(1);
    else if (e.key === '-') updateFont(-1);
    else if (e.key === 'ArrowRight' && meta.prev) {
      window.location.hash = `#/read/${novelId}/${meta.prev.number}/${activeChapterLang}`;
    } else if (e.key === 'ArrowLeft' && meta.next) {
      window.location.hash = `#/read/${novelId}/${meta.next.number}/${activeChapterLang}`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  onScroll();

  window.__moryjinReaderCleanup = () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('keydown', onKeyDown);
    clearTimeout(saveTimer);
  };
}
