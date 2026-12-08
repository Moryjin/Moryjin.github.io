/**
 * novels-view.js — MoriVerse Literary Wing (3 Bilingual Novels, 12 Arcs, Characters & Universe 27 Codex)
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

export function renderNovelsView(container, ctx) {
  const { lang, catalog, selectedNovelId } = ctx;
  const isEn = lang === 'en';
  let activeTab = 'novels';
  let activeNovelId = selectedNovelId || catalog.novels[0]?.id || 'valley';
  let charGroup = 'all';

  container.innerHTML = `
    <div class="section-head">
      <div>
        <span class="eyebrow">${iconSvg('book')} ${esc(isEn ? catalog.universe_en : catalog.universe_ar)}</span>
        <h1 id="view-heading" tabindex="-1" class="section-head__title">${esc(t(lang, 'novelsPageTitle'))}</h1>
        <p class="section-head__desc">${esc(t(lang, 'novelsPageDesc'))}</p>
      </div>
      <div class="btn-row">
        <span class="pill pill--accent">${catalog.total_chapters_bilingual} ${esc(t(lang, 'chaptersCount'))}</span>
        <span class="pill">${(isEn ? catalog.total_words_en : catalog.total_words_ar).toLocaleString()} ${esc(t(lang, 'wordsCount'))}</span>
      </div>
    </div>

    <div class="toolbar-row">
      <div class="chip-group" role="tablist" aria-label="${esc(t(lang, 'novelsPageTitle'))}">
        <button type="button" class="chip" role="tab" data-tab="novels" aria-selected="true">${esc(t(lang, 'tabNovels'))}</button>
        <button type="button" class="chip" role="tab" data-tab="characters" aria-selected="false">${esc(t(lang, 'tabCharacters'))}</button>
        <button type="button" class="chip" role="tab" data-tab="lore" aria-selected="false">${esc(t(lang, 'tabLore'))}</button>
      </div>
    </div>

    <div id="novels-stage"></div>
  `;

  const stage = container.querySelector('#novels-stage');

  function paintNovelsTab() {
    const selected = catalog.novels.find((n) => n.id === activeNovelId) || catalog.novels[0];
    stage.innerHTML = `
      <div class="novels-grid" style="margin-block-end:36px;">
        ${catalog.novels
          .map((n) => {
            const isSel = n.id === selected.id;
            return `
            <article class="novel-card" style="${isSel ? 'border-color:var(--accent);' : ''}">
              <div class="novel-card__cover-wrap">
                <img class="novel-card__cover" src="${esc(n.cover)}" alt="${esc(isEn ? n.title_en : n.title_ar)}">
              </div>
              <div class="novel-card__body">
                <div class="btn-row">
                  <span class="pill pill--accent">${n.arcs.length === 1 ? (isEn ? '1 Arc' : 'أرك واحد') : `${n.arcs.length} ${esc(t(lang, 'arcsCount'))}`}</span>
                  <span class="pill">${n.total_chapters} ${esc(t(lang, 'chaptersCount'))}</span>
                </div>
                <h2 class="novel-card__title">${esc(isEn ? n.title_en : n.title_ar)}</h2>
                <p class="novel-card__desc">${esc(isEn ? n.description_en : n.description_ar)}</p>
                <div class="btn-row">
                  <a class="btn btn--primary" href="#/read/${esc(n.id)}/1/${esc(lang)}">${iconSvg('book')} ${esc(t(lang, 'readCh1'))}</a>
                  <button type="button" class="btn ${isSel ? 'btn--ghost' : ''}" data-select-novel="${esc(n.id)}">${esc(t(lang, 'browseChapters'))}</button>
                </div>
              </div>
            </article>`;
          })
          .join('')}
      </div>

      <section>
        <div class="section-head">
          <div>
            <span class="eyebrow">${esc(isEn ? selected.genre_en : selected.genre_ar)}</span>
            <h2 class="section-head__title">${esc(isEn ? selected.title_en : selected.title_ar)}</h2>
          </div>
          <span class="pill">${esc(isEn ? selected.status_en : selected.status_ar)}</span>
        </div>

        <div id="arcs-container">
          ${selected.arcs
            .map(
              (arc, idx) => `
              <div class="arc-block">
                <h3 style="margin:0;">
                  <button type="button" class="arc-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="arc-panel-${esc(selected.id)}-${esc(arc.id)}">
                    <span>
                      <strong>${esc(isEn ? arc.name_en : arc.name_ar)}</strong>
                      <span style="display:block;font-size:0.84rem;color:var(--ink-secondary);font-weight:400;margin-top:4px;">
                        ${arc.chapters.length} ${esc(t(lang, 'chaptersCount'))} · ${(isEn ? arc.words_en : arc.words_ar).toLocaleString()} ${esc(t(lang, 'wordsCount'))}
                      </span>
                    </span>
                    ${iconSvg('chevron')}
                  </button>
                </h3>
                <div id="arc-panel-${esc(selected.id)}-${esc(arc.id)}" class="arc-chapters" ${idx === 0 ? '' : 'hidden'}>
                  ${arc.chapters
                    .map(
                      (ch) => `
                      <a class="chapter-link" href="#/read/${esc(selected.id)}/${ch.number}/${esc(lang)}">
                        <span><strong>${ch.number}.</strong> ${esc(isEn ? ch.title_en : ch.title_ar)}</span>
                        <span class="ltr-token" style="color:var(--ink-muted);font-size:0.78rem;">${(isEn ? ch.words_en : ch.words_ar).toLocaleString()}</span>
                      </a>`
                    )
                    .join('')}
                </div>
              </div>`
            )
            .join('')}
        </div>
      </section>
    `;

    stage.querySelectorAll('[data-select-novel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeNovelId = btn.dataset.selectNovel;
        paintNovelsTab();
        stage.querySelector('#arcs-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    stage.querySelectorAll('.arc-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const panel = stage.querySelector(`#${CSS.escape(trigger.getAttribute('aria-controls'))}`);
        trigger.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.hidden = expanded;
      });
    });
  }

  function paintCharactersTab() {
    const items =
      charGroup === 'all' ? catalog.characters : catalog.characters.filter((c) => c.group === charGroup);
    stage.innerHTML = `
      <div class="chip-group" style="margin-block-end:22px;">
        <button type="button" class="chip" data-cgroup="all" aria-pressed="${charGroup === 'all'}">${esc(t(lang, 'filterAll'))}</button>
        <button type="button" class="chip" data-cgroup="valley" aria-pressed="${charGroup === 'valley'}">${esc(isEn ? 'Valley of Eternal Light' : 'وادي الضوء الأزلي')}</button>
        <button type="button" class="chip" data-cgroup="elegy" aria-pressed="${charGroup === 'elegy'}">${esc(isEn ? 'Elegy for a Human' : 'رثاء إنسان')}</button>
        <button type="button" class="chip" data-cgroup="queen" aria-pressed="${charGroup === 'queen'}">${esc(isEn ? 'Son of a Queen' : 'ابن ملكة')}</button>
      </div>
      <div class="cards-3">
        ${items
          .map(
            (c) => `
            <article class="dossier-card">
              <div class="dossier-card__head">
                <div class="monogram" aria-hidden="true">${esc(c.monogram)}</div>
                <div>
                  <h2 style="margin:0;font-size:1.1rem;">${esc(isEn ? c.name_en : c.name_ar)}</h2>
                  <p style="margin:3px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${esc(isEn ? c.role_en : c.role_ar)}</p>
                </div>
              </div>
              <p style="margin:0;font-size:0.9rem;color:var(--ink-secondary);">${esc(isEn ? c.desc_en : c.desc_ar)}</p>
              <p style="margin:0;font-size:0.84rem;"><strong style="color:var(--accent);">${esc(t(lang, 'physicalCost'))}</strong> ${esc(isEn ? c.cost_en : c.cost_ar)}</p>
              <blockquote class="dossier-quote">${esc(isEn ? c.quote_en : c.quote_ar)}</blockquote>
            </article>`
          )
          .join('')}
      </div>
    `;
    stage.querySelectorAll('[data-cgroup]').forEach((btn) => {
      btn.addEventListener('click', () => {
        charGroup = btn.dataset.cgroup;
        paintCharactersTab();
      });
    });
  }

  function paintLoreTab() {
    stage.innerHTML = `
      <div class="apps-grid">
        ${catalog.lore
          .map(
            (law) => `
            <article class="dossier-card">
              <span class="pill pill--accent ltr-token" style="width:fit-content;">${esc(law.num)}</span>
              <h2 style="margin:0;font-size:1.18rem;">${esc(isEn ? law.title_en : law.title_ar)}</h2>
              <p style="margin:0;color:var(--ink-secondary);font-size:0.94rem;">${esc(isEn ? law.body_en : law.body_ar)}</p>
            </article>`
          )
          .join('')}
      </div>
    `;
  }

  function paintCurrentTab() {
    container.querySelectorAll('[data-tab]').forEach((btn) => {
      const active = btn.dataset.tab === activeTab;
      btn.setAttribute('aria-selected', String(active));
      btn.classList.toggle('is-active', active);
    });
    if (activeTab === 'novels') paintNovelsTab();
    else if (activeTab === 'characters') paintCharactersTab();
    else paintLoreTab();
  }

  container.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      paintCurrentTab();
    });
  });

  paintCurrentTab();
}
