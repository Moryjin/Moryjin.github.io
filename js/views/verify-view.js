/**
 * verify-view.js — 100% Client-Side APK/AAB SHA-256 Authenticity Lab
 */
import { iconSvg } from '../icons.js';
import { t } from '../i18n.js';
import { formatBytes } from '../services/github-releases.js';
import {
  computeSha256FromFile,
  isValidSha256,
  matchDigestAgainstApps,
} from '../services/sha256-verifier.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderVerifyView(container, ctx) {
  const { lang, apps, copyText } = ctx;
  const isEn = lang === 'en';

  container.innerHTML = `
    <div class="section-head">
      <div>
        <span class="eyebrow">${iconSvg('shield')} WebCrypto · 100% Client-Side</span>
        <h1 id="view-heading" tabindex="-1" class="section-head__title">${esc(t(lang, 'verifyPageTitle'))}</h1>
        <p class="section-head__desc">${esc(t(lang, 'verifyPageDesc'))}</p>
      </div>
    </div>

    <div class="dropzone" id="apk-dropzone" tabindex="0" role="button" aria-label="${esc(t(lang, 'dropzoneTitle'))}">
      <span style="color:var(--accent);width:36px;height:36px;display:inline-flex;">${iconSvg('upload')}</span>
      <strong style="font-size:1.1rem;">${esc(t(lang, 'dropzoneTitle'))}</strong>
      <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem;">${esc(t(lang, 'dropzoneHint'))}</p>
      <input id="apk-file-input" type="file" accept=".apk,.aab,*/*" class="visually-hidden">
    </div>

    <form id="manual-hash-form" style="margin-block:22px;display:grid;gap:10px;max-width:760px;">
      <label for="manual-hash-input" style="font-weight:700;font-size:0.92rem;">${esc(t(lang, 'manualHashLabel'))}</label>
      <div class="btn-row">
        <input id="manual-hash-input" type="text" class="sha-box" style="flex:1;min-inline-size:240px;background:var(--bg-elevated);" placeholder="ebbf6d6a842..." autocomplete="off" spellcheck="false">
        <button type="submit" class="btn btn--primary">${iconSvg('shield')} ${esc(t(lang, 'manualHashBtn'))}</button>
      </div>
    </form>

    <div id="verify-output" aria-live="polite"></div>

    <section class="section-block">
      <div class="section-head">
        <h2 class="section-head__title" style="font-size:1.35rem;">${esc(t(lang, 'officialHashesTitle'))}</h2>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <caption class="visually-hidden">${esc(t(lang, 'officialHashesTitle'))}</caption>
          <thead>
            <tr>
              <th scope="col">${esc(t(lang, 'colApp'))}</th>
              <th scope="col">${esc(t(lang, 'colVersion'))}</th>
              <th scope="col">${esc(t(lang, 'colSize'))}</th>
              <th scope="col">${esc(t(lang, 'colSha'))}</th>
              <th scope="col"><span class="visually-hidden">${esc(t(lang, 'copySha'))}</span></th>
            </tr>
          </thead>
          <tbody>
            ${apps
              .map(
                (app) => `
                <tr>
                  <td><strong>${esc(isEn ? app.name_en : app.name_ar)}</strong></td>
                  <td><span class="pill pill--accent ltr-token">${esc(app.version)}</span></td>
                  <td><span class="ltr-token">${esc(formatBytes(app.apk_size, lang))}</span></td>
                  <td><code class="ltr-token" style="overflow-wrap:anywhere;">${esc(app.apk_sha256)}</code></td>
                  <td>
                    <button type="button" class="btn btn--ghost" data-copy-sha="${esc(app.apk_sha256)}">${iconSvg('copy')} ${esc(t(lang, 'copySha'))}</button>
                  </td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  const dropzone = container.querySelector('#apk-dropzone');
  const fileInput = container.querySelector('#apk-file-input');
  const outputEl = container.querySelector('#verify-output');
  const manualForm = container.querySelector('#manual-hash-form');
  const manualInput = container.querySelector('#manual-hash-input');

  function showMatchResult(hex, sourceLabel) {
    const res = matchDigestAgainstApps(hex, apps);
    outputEl.innerHTML = '';
    const box = document.createElement('div');
    box.className = `verify-result ${res.matched ? 'verify-result--ok' : 'verify-result--fail'}`;

    const head = document.createElement('div');
    head.className = 'btn-row';
    head.innerHTML = res.matched
      ? `<span class="pill pill--ok">${iconSvg('check')} ${esc(t(lang, 'verifyMatchTitle'))}</span>`
      : `<span class="pill pill--danger">${iconSvg('alert')} ${esc(t(lang, 'verifyFailTitle'))}</span>`;
    box.appendChild(head);

    const desc = document.createElement('p');
    desc.style.margin = '0';
    if (res.matched) {
      const appName = isEn ? res.app.name_en : res.app.name_ar;
      desc.textContent = `${t(lang, 'verifyMatchDesc')} ${appName} (${res.app.version} · ${res.artifactType})${sourceLabel ? ` — ${sourceLabel}` : ''}.`;
    } else {
      desc.textContent = t(lang, 'verifyFailDesc');
    }
    box.appendChild(desc);

    const hashBox = document.createElement('div');
    hashBox.className = 'sha-box';
    hashBox.textContent = res.digest || hex;
    box.appendChild(hashBox);

    outputEl.appendChild(box);
  }

  async function handleFile(file) {
    if (!file) return;
    outputEl.innerHTML = `<div class="verify-result"><p style="margin:0">${esc(t(lang, 'verifyingNow'))} (${esc(file.name)})</p></div>`;
    try {
      const hex = await computeSha256FromFile(file);
      showMatchResult(hex, file.name);
    } catch {
      outputEl.innerHTML = `<div class="verify-result verify-result--fail"><p style="margin:0">WebCrypto error while hashing file.</p></div>`;
    }
  }

  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('is-dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('is-dragover');
    if (e.dataTransfer?.files?.[0]) handleFile(e.dataTransfer.files[0]);
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files?.[0]) handleFile(fileInput.files[0]);
  });

  manualForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = manualInput.value.trim();
    if (!isValidSha256(raw)) {
      outputEl.innerHTML = `<div class="verify-result verify-result--fail"><p style="margin:0">${esc(isEn ? 'Please enter a valid 64-character SHA-256 hex digest.' : 'الرجاء إدخال بصمة SHA-256 صحيحة مكوّنة من 64 خانة ست عشرية.')}</p></div>`;
      return;
    }
    showMatchResult(raw, '');
  });

  container.querySelectorAll('[data-copy-sha]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copySha));
  });
}
