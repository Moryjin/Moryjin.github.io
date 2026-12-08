/**
 * novels-store.js — Lazy Chapter Loader & Local Reading Progress Persistence
 * Keeps initial bundle light while serving all 414 bilingual chapters (AR/EN) on demand.
 */

const PROGRESS_KEY = 'moryjin_hub_reader_progress_v1';
const PREFS_KEY = 'moryjin_hub_reader_prefs_v1';

const DEFAULT_PREFS = {
  fontSize: 19,
  lineHeight: 1.95,
  surface: 'auto', // 'auto' | 'paper' | 'night'
};

export function createNovelsStore({
  fetchFn = typeof fetch === 'function' ? fetch.bind(globalThis) : null,
  storage = typeof localStorage !== 'undefined' ? localStorage : null,
} = {}) {
  const chapterCache = new Map();

  function getPrefs() {
    if (!storage) return { ...DEFAULT_PREFS };
    try {
      const raw = storage.getItem(PREFS_KEY);
      if (!raw) return { ...DEFAULT_PREFS };
      const parsed = JSON.parse(raw);
      return {
        fontSize: clamp(Number(parsed.fontSize) || DEFAULT_PREFS.fontSize, 15, 28),
        lineHeight: clamp(Number(parsed.lineHeight) || DEFAULT_PREFS.lineHeight, 1.5, 2.3),
        surface: ['auto', 'paper', 'night'].includes(parsed.surface) ? parsed.surface : 'auto',
      };
    } catch {
      return { ...DEFAULT_PREFS };
    }
  }

  function savePrefs(partial) {
    const merged = {
      ...getPrefs(),
      ...partial,
    };
    merged.fontSize = clamp(merged.fontSize, 15, 28);
    merged.lineHeight = clamp(merged.lineHeight, 1.5, 2.3);
    if (storage) {
      try {
        storage.setItem(PREFS_KEY, JSON.stringify(merged));
      } catch {
        // Ignore storage errors
      }
    }
    return merged;
  }

  function getProgressMap() {
    if (!storage) return {};
    try {
      const raw = storage.getItem(PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress(novelId, chapterNumber, lang, scrollRatio = 0) {
    if (!novelId) return;
    const map = getProgressMap();
    map[novelId] = {
      novelId,
      chapterNumber: Number(chapterNumber) || 1,
      lang: lang === 'en' ? 'en' : 'ar',
      scrollRatio: clamp(Number(scrollRatio) || 0, 0, 1),
      updatedAt: Date.now(),
    };
    if (storage) {
      try {
        storage.setItem(PROGRESS_KEY, JSON.stringify(map));
      } catch {
        // Ignore quota errors
      }
    }
    return map[novelId];
  }

  function getLastRead() {
    const map = getProgressMap();
    const entries = Object.values(map);
    if (entries.length === 0) return null;
    entries.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return entries[0];
  }

  function findChapterMeta(catalog, novelId, chapterNumber) {
    const novel = catalog?.novels?.find((n) => n.id === novelId);
    if (!novel) return null;
    const flat = [];
    for (const arc of novel.arcs || []) {
      for (const ch of arc.chapters || []) {
        flat.push({ ...ch, arc });
      }
    }
    const idx = flat.findIndex((c) => c.number === Number(chapterNumber));
    if (idx < 0) return null;
    return {
      novel,
      chapter: flat[idx],
      prev: idx > 0 ? flat[idx - 1] : null,
      next: idx < flat.length - 1 ? flat[idx + 1] : null,
      index: idx,
      total: flat.length,
    };
  }

  async function loadChapter(catalog, novelId, chapterNumber, lang = 'ar') {
    const meta = findChapterMeta(catalog, novelId, chapterNumber);
    if (!meta) throw new Error('CHAPTER_NOT_FOUND');
    const path = lang === 'en' ? meta.chapter.file_en : meta.chapter.file_ar;
    const cacheKey = `${novelId}:${chapterNumber}:${lang}`;
    if (chapterCache.has(cacheKey)) {
      return { meta, data: chapterCache.get(cacheKey), lang };
    }
    if (!fetchFn) throw new Error('FETCH_UNAVAILABLE');
    const res = await fetchFn(path);
    if (!res.ok) throw new Error(`CHAPTER_HTTP_${res.status}`);
    const raw = await res.json();
    const normalized = {
      number: raw.number ?? raw.chapter_number ?? meta.chapter.number,
      title: raw.title || (lang === 'en' ? meta.chapter.title_en : meta.chapter.title_ar),
      arcName: raw.arc_name || raw.arc_title || (lang === 'en' ? meta.chapter.arc.name_en : meta.chapter.arc.name_ar),
      epigraph: raw.epigraph || '',
      epigraphSource: raw.epigraph_source || '',
      paragraphs: Array.isArray(raw.paragraphs) ? raw.paragraphs : [],
      wordCount: raw.word_count || (lang === 'en' ? meta.chapter.words_en : meta.chapter.words_ar) || 0,
    };
    chapterCache.set(cacheKey, normalized);
    return { meta, data: normalized, lang };
  }

  return {
    getPrefs,
    savePrefs,
    getProgressMap,
    saveProgress,
    getLastRead,
    findChapterMeta,
    loadChapter,
  };
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
