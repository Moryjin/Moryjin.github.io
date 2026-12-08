/**
 * home-view.js — Asymmetric Split Hero 2-in-1 Landing View (Apps Store + MoriVerse)
 */
import { iconSvg } from '../icons.js';
import { t } from '../i18n.js';
import { formatBytes } from '../services/github-releases.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderHomeView(container, ctx) {
  const { lang, apps, syncStatus, catalog, novelsStore, openAppDialog } = ctx;
  const isEn = lang === 'en';
  const lastRead = novelsStore.getLastRead();
  const lastNovel = lastRead ? catalog.novels.find((n) => n.id === lastRead.novelId) : null;

  const statusKey =
    syncStatus === 'live' ? 'statusLive' : syncStatus === 'partial' ? 'statusPartial' : 'statusFallback';
  const statusPillClass = syncStatus === 'live' ? 'pill pill--ok' : 'pill pill--accent';

  container.innerHTML = `
    <section class="hero-split">
      <div class="hero-lead">
        <div>
          <span class="eyebrow">${iconSvg('shield')} ${esc(t(lang, 'heroEyebrow'))}</span>
          <h1 id="view-heading" tabindex="-1" class="hero-title">${esc(t(lang, 'heroTitle'))}</h1>
          <p class="hero-subtitle">${esc(t(lang, 'heroSub'))}</p>
        </div>
        <div class="btn-row">
          <a href="#/apps" class="btn btn--primary">${iconSvg('apps')} ${esc(t(lang, 'heroCtaApps'))}</a>
          <a href="#/novels" class="btn">${iconSvg('book')} ${esc(t(lang, 'heroCtaNovels'))}</a>
          <a href="#/verify" class="btn btn--ghost">${iconSvg('shield')} ${esc(t(lang, 'heroCtaVerify'))}</a>
        </div>
      </div>

      <aside class="hero-aside" aria-label="${esc(t(lang, 'siteTag'))}">
        <div class="btn-row" style="justify-content:space-between;">
          <span class="${statusPillClass}">${iconSvg('check')} ${esc(t(lang, statusKey))}</span>
          <span class="pill ltr-token">RSA-2048</span>
        </div>

        <div class="stats-grid">
          <div class="stat-tile">
            <span class="stat-tile__value">${apps.length}</span>
            <div class="stat-tile__label">${esc(t(lang, 'statApps'))}</div>
          </div>
          <div class="stat-tile">
            <span class="stat-tile__value">${catalog.total_novels}</span>
            <div class="stat-tile__label">${esc(t(lang, 'statNovels'))}</div>
          </div>
          <div class="stat-tile">
            <span class="stat-tile__value">${catalog.total_chapters_bilingual}</span>
            <div class="stat-tile__label">${esc(t(lang, 'statChapters'))}</div>
          </div>
          <div class="stat-tile">
            <span class="stat-tile__value">100%</span>
            <div class="stat-tile__label">${esc(t(lang, 'statPrivacy'))}</div>
          </div>
        </div>

        ${
          lastNovel
            ? `
            <a class="chapter-link" href="#/read/${esc(lastNovel.id)}/${lastRead.chapterNumber}/${esc(lastRead.lang)}">
              <span>
                <strong>${esc(t(lang, 'continueReading'))}</strong><br>
                <small style="color:var(--ink-secondary)">${esc(isEn ? lastNovel.title_en : lastNovel.title_ar)} · ${esc(t(lang, 'chapterLabel'))} ${lastRead.chapterNumber}</small>
              </span>
              ${iconSvg(isEn ? 'arrowRight' : 'arrowLeft')}
            </a>`
            : `
            <a class="chapter-link" href="#/read/valley/1/${esc(lang)}">
              <span>
                <strong>${esc(isEn ? 'Start The Valley of Eternal Light' : 'ابدأ قراءة وادي الضوء الأزلي')}</strong><br>
                <small style="color:var(--ink-secondary)">${esc(t(lang, 'chapterLabel'))} 1 · ${(catalog.novels.find((n) => n.id === 'valley')?.total_chapters ?? 149)} ${esc(isEn ? 'Bilingual Chapters' : 'فصلاً ثنائي اللغة')}</small>
              </span>
              ${iconSvg(isEn ? 'arrowRight' : 'arrowLeft')}
            </a>`
        }
      </aside>
    </section>

    <section class="section-block">
      <div class="section-head">
        <div>
          <span class="eyebrow">${iconSvg('apps')} ${esc(t(lang, 'featuredAppsEyebrow'))}</span>
          <h2 class="section-head__title">${esc(t(lang, 'featuredAppsTitle'))}</h2>
          <p class="section-head__desc">${esc(t(lang, 'featuredAppsDesc'))}</p>
        </div>
        <a href="#/apps" class="btn">${esc(t(lang, 'viewAllApps'))} ${iconSvg(isEn ? 'arrowRight' : 'arrowLeft')}</a>
      </div>

      <div class="apps-grid">
        ${apps
          .map(
            (app) => `
            <article class="app-card">
              <div class="app-card__top">
                <img class="app-card__icon" src="${esc(app.icon)}" alt="${esc(isEn ? app.name_en : app.name_ar)}" width="64" height="64" loading="lazy">
                <div>
                  <div class="app-card__title-row">
                    <h3 class="app-card__name">${esc(isEn ? app.name_en : app.name_ar)}</h3>
                    <span class="pill pill--accent ltr-token">${esc(app.version)}</span>
                    <span class="pill ltr-token">${esc(formatBytes(app.apk_size, lang))}</span>
                  </div>
                  <p class="app-card__tagline">${esc(isEn ? app.tagline_en : app.tagline_ar)}</p>
                </div>
              </div>
              <div class="app-card__banner-wrap">
                <img class="app-card__banner" src="${esc(app.banner)}" alt="${esc(isEn ? app.name_en : app.name_ar)}" loading="lazy">
              </div>
              <div class="btn-row">
                <a class="btn btn--primary" href="${esc(app.apk_url)}" rel="noopener noreferrer">${iconSvg('download')} ${esc(t(lang, 'downloadApk'))}</a>
                <button type="button" class="btn" data-open-app="${esc(app.id)}">${iconSvg('qr')} ${esc(t(lang, 'detailsAndQr'))}</button>
                <a class="btn btn--ghost" href="${esc(app.pages_url)}" target="_blank" rel="noopener noreferrer">${iconSvg('external')} ${esc(t(lang, 'officialSite'))}</a>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <div>
          <span class="eyebrow">${iconSvg('book')} ${esc(t(lang, 'featuredNovelsEyebrow'))}</span>
          <h2 class="section-head__title">${esc(t(lang, 'featuredNovelsTitle'))}</h2>
          <p class="section-head__desc">${esc(t(lang, 'featuredNovelsDesc'))}</p>
        </div>
        <a href="#/novels" class="btn">${esc(t(lang, 'viewAllNovels'))} ${iconSvg(isEn ? 'arrowRight' : 'arrowLeft')}</a>
      </div>

      <div class="novels-grid">
        ${catalog.novels
          .map(
            (n) => `
            <article class="novel-card">
              <div class="novel-card__cover-wrap">
                <img class="novel-card__cover" src="${esc(n.cover)}" alt="${esc(isEn ? n.title_en : n.title_ar)}" loading="lazy">
              </div>
              <div class="novel-card__body">
                <div class="btn-row">
                  <span class="pill pill--accent">${n.total_chapters} ${esc(t(lang, 'chaptersCount'))}</span>
                  <span class="pill">${(isEn ? n.total_words_en : n.total_words_ar).toLocaleString()} ${esc(t(lang, 'wordsCount'))}</span>
                </div>
                <h3 class="novel-card__title">${esc(isEn ? n.title_en : n.title_ar)}</h3>
                <p class="novel-card__desc">${esc(isEn ? n.description_en : n.description_ar)}</p>
                <div class="btn-row">
                  <a class="btn btn--primary" href="#/read/${esc(n.id)}/1/${esc(lang)}">${iconSvg('book')} ${esc(t(lang, 'readCh1'))}</a>
                  <a class="btn btn--ghost" href="#/novels/${esc(n.id)}">${esc(t(lang, 'browseChapters'))}</a>
                </div>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>
  `;

  container.querySelectorAll('[data-open-app]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const app = apps.find((a) => a.id === btn.dataset.openApp);
      if (app) openAppDialog(app);
    });
  });
}
