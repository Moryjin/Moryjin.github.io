/**
 * apps-view.js — Full Official Moryjin Android App Store Wing + Native <dialog closedby="any"> QR Modal
 */
import { iconSvg } from '../icons.js';
import { t } from '../i18n.js';
import { formatBytes, formatReleaseDate } from '../services/github-releases.js';
import { generateQrSvgString } from '../services/qr-generator.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderAppsView(container, ctx) {
  const { lang, apps, syncStatus, openAppDialog, copyText } = ctx;
  const isEn = lang === 'en';
  let activeCategory = 'all';
  let query = '';

  const statusKey =
    syncStatus === 'live' ? 'statusLive' : syncStatus === 'partial' ? 'statusPartial' : 'statusFallback';

  container.innerHTML = `
    <div class="section-head">
      <div>
        <span class="eyebrow">${iconSvg('apps')} ${esc(t(lang, 'featuredAppsEyebrow'))}</span>
        <h1 id="view-heading" tabindex="-1" class="section-head__title">${esc(t(lang, 'appsPageTitle'))}</h1>
        <p class="section-head__desc">${esc(t(lang, 'appsPageDesc'))}</p>
      </div>
      <span class="pill ${syncStatus === 'live' ? 'pill--ok' : 'pill--accent'}">${iconSvg('check')} ${esc(t(lang, statusKey))}</span>
    </div>

    <div class="toolbar-row">
      <div class="chip-group" role="group" aria-label="${esc(t(lang, 'appsPageTitle'))}">
        <button type="button" class="chip" data-cat="all" aria-pressed="true">${esc(t(lang, 'filterAll'))}</button>
        <button type="button" class="chip" data-cat="productivity" aria-pressed="false">${esc(t(lang, 'filterProductivity'))}</button>
        <button type="button" class="chip" data-cat="knowledge" aria-pressed="false">${esc(t(lang, 'filterKnowledge'))}</button>
        <button type="button" class="chip" data-cat="messaging" aria-pressed="false">${esc(t(lang, 'filterMessaging'))}</button>
      </div>

      <div class="search-field">
        <label for="apps-search" class="visually-hidden">${esc(t(lang, 'searchAppsPlaceholder'))}</label>
        ${iconSvg('search')}
        <input id="apps-search" type="search" placeholder="${esc(t(lang, 'searchAppsPlaceholder'))}" autocomplete="off">
      </div>
    </div>

    <div id="apps-list" class="apps-grid"></div>
  `;

  const listEl = container.querySelector('#apps-list');

  function paintList() {
    const q = query.trim().toLowerCase();
    const filtered = apps.filter((app) => {
      const catOk = activeCategory === 'all' || app.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        app.name_ar,
        app.name_en,
        app.tagline_ar,
        app.tagline_en,
        ...(app.highlights_ar || []),
        ...(app.highlights_en || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="verify-result"><p style="margin:0">${esc(t(lang, 'noSearchMatches'))}</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (app) => `
        <article class="app-card">
          <div class="app-card__top">
            <img class="app-card__icon" src="${esc(app.icon)}" alt="${esc(isEn ? app.name_en : app.name_ar)}" width="64" height="64">
            <div>
              <div class="app-card__title-row">
                <h2 class="app-card__name">${esc(isEn ? app.name_en : app.name_ar)}</h2>
                <span class="pill pill--accent ltr-token">${esc(app.version)}</span>
                <span class="pill pill--ok">Zero-AI</span>
              </div>
              <p class="app-card__tagline">${esc(isEn ? app.tagline_en : app.tagline_ar)}</p>
            </div>
          </div>

          <div class="app-card__banner-wrap">
            <img class="app-card__banner" src="${esc(app.banner)}" alt="${esc(isEn ? app.name_en : app.name_ar)}" loading="lazy">
          </div>

          <ul class="app-card__highlights">
            ${(isEn ? app.highlights_en : app.highlights_ar).map((item) => `<li>${esc(item)}</li>`).join('')}
          </ul>

          <div class="app-card__meta">
            <span class="pill ltr-token">APK · ${esc(formatBytes(app.apk_size, lang))}</span>
            <span class="pill ltr-token">AAB · ${esc(formatBytes(app.aab_size, lang))}</span>
            <span class="pill">${esc(formatReleaseDate(app.published_at, lang))}</span>
          </div>

          <div class="btn-row">
            <a class="btn btn--primary" href="${esc(app.apk_url)}" rel="noopener noreferrer">${iconSvg('download')} ${esc(t(lang, 'downloadApk'))}</a>
            <button type="button" class="btn" data-open-app="${esc(app.id)}">${iconSvg('qr')} ${esc(t(lang, 'detailsAndQr'))}</button>
            <button type="button" class="btn btn--ghost" data-copy-sha="${esc(app.apk_sha256)}">${iconSvg('copy')} ${esc(t(lang, 'copySha'))}</button>
          </div>
        </article>`
      )
      .join('');

    listEl.querySelectorAll('[data-open-app]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const app = apps.find((a) => a.id === btn.dataset.openApp);
        if (app) openAppDialog(app);
      });
    });

    listEl.querySelectorAll('[data-copy-sha]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copySha));
    });
  }

  container.querySelectorAll('[data-cat]').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCategory = chip.dataset.cat;
      container.querySelectorAll('[data-cat]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      paintList();
    });
  });

  container.querySelector('#apps-search')?.addEventListener('input', (e) => {
    query = e.target.value;
    paintList();
  });

  paintList();
}

export function bindDialogLightDismissFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialog.close();
  });
}

export function populateAppDialog(dialog, app, lang, copyText) {
  const isEn = lang === 'en';
  const titleEl = dialog.querySelector('#app-dialog-title');
  const bodyEl = dialog.querySelector('#app-dialog-body');
  if (titleEl) {
    titleEl.textContent = `${isEn ? app.name_en : app.name_ar} · ${app.version}`;
  }

  const qrSvg = generateQrSvgString(app.apk_url, {
    label: `QR Code for ${app.name_en} ${app.version}`,
  });

  bodyEl.innerHTML = `
    <div class="app-card__banner-wrap">
      <img class="app-card__banner" src="${esc(app.banner)}" alt="${esc(isEn ? app.name_en : app.name_ar)}">
    </div>

    <div class="qr-panel">
      <div class="qr-box">${qrSvg}</div>
      <div>
        <h3 style="margin:0 0 6px;font-size:1.05rem;">${esc(t(lang, 'qrHeading'))}</h3>
        <p style="margin:0 0 14px;color:var(--ink-secondary);font-size:0.9rem;">${esc(t(lang, 'qrDesc'))}</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="${esc(app.apk_url)}" rel="noopener noreferrer">${iconSvg('download')} ${esc(t(lang, 'downloadApk'))} (${esc(formatBytes(app.apk_size, lang))})</a>
          ${app.win_exe_url ? `<a class="btn" href="${esc(app.win_exe_url)}" rel="noopener noreferrer">${iconSvg('download')} ${esc(isEn ? 'Windows Setup' : 'مثبّت ويندوز')}${app.win_exe_size ? ` (${esc(formatBytes(app.win_exe_size, lang))})` : ''}</a>` : ''}
          ${app.win_zip_url ? `<a class="btn btn--ghost" href="${esc(app.win_zip_url)}" rel="noopener noreferrer">${iconSvg('download')} ${esc(isEn ? 'Windows Portable' : 'ويندوز محمول')}</a>` : ''}
          <a class="btn btn--ghost" href="${esc(app.repo_url)}" target="_blank" rel="noopener noreferrer">${iconSvg('external')} ${esc(t(lang, 'sourceCode'))}</a>
          <a class="btn btn--ghost" href="${esc(app.pages_url)}" target="_blank" rel="noopener noreferrer">${iconSvg('globe')} ${esc(t(lang, 'officialSite'))}</a>
        </div>
      </div>
    </div>

    <div>
      <div class="btn-row" style="justify-content:space-between;margin-bottom:8px;">
        <strong>APK SHA-256</strong>
        <button type="button" class="btn btn--ghost" id="dialog-copy-sha">${iconSvg('copy')} ${esc(t(lang, 'copySha'))}</button>
      </div>
      <div class="sha-box" id="dialog-sha-value"></div>
    </div>

    <div>
      <h3 style="margin:0 0 8px;font-size:1rem;">${esc(t(lang, 'releaseNotesLabel'))}</h3>
      <p style="margin:0;color:var(--ink-secondary);font-size:0.9rem;" id="dialog-meta-line"></p>
    </div>
  `;

  // Use textContent for SHA-256 and GitHub metadata (XSS-safe)
  const shaBox = bodyEl.querySelector('#dialog-sha-value');
  if (shaBox) shaBox.textContent = app.apk_sha256;

  const metaLine = bodyEl.querySelector('#dialog-meta-line');
  if (metaLine) {
    metaLine.textContent = `${app.apk_name} · ${formatBytes(app.apk_size, lang)} · ${formatReleaseDate(app.published_at, lang)}`;
  }

  bodyEl.querySelector('#dialog-copy-sha')?.addEventListener('click', () => copyText(app.apk_sha256));
}
