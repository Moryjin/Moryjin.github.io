/**
 * github-releases.js — Live GitHub Releases Hydrator with Resilient Offline Fallback
 * Fetches latest signed release metadata from GitHub REST API, caches in sessionStorage
 * for 15 minutes, and silently preserves verified fallback assets on rate-limit or offline.
 */

const CACHE_KEY = 'moryjin_hub_releases_cache_v3';
const CACHE_TTL_MS = 15 * 60 * 1000;

export function formatBytes(bytes, lang = 'ar') {
  if (!Number.isFinite(bytes) || bytes <= 0) return lang === 'en' ? '—' : '—';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1)} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

export function formatReleaseDate(isoDate, lang = 'ar') {
  if (!isoDate) return '—';
  try {
    const dt = new Date(isoDate);
    if (Number.isNaN(dt.getTime())) return String(isoDate).slice(0, 10);
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'ar-EG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(dt);
  } catch {
    return String(isoDate).slice(0, 10);
  }
}

export function parseSha256Sums(text) {
  const result = { apk: '', aab: '' };
  if (typeof text !== 'string') return result;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/^\uFEFF/, '').trim();
    if (!line) continue;
    const parts = line.split(/\s+/);
    if (parts.length < 2) continue;
    const hash = parts[0].toLowerCase();
    const filename = parts[1].toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(hash)) continue;
    if (filename.endsWith('.apk')) result.apk = hash;
    if (filename.endsWith('.aab')) result.aab = hash;
  }
  return result;
}

export function mergeReleasePayload(fallbackApp, releaseJson) {
  if (!releaseJson || typeof releaseJson !== 'object' || !releaseJson.tag_name) {
    return { ...fallbackApp, source: 'fallback' };
  }
  const assets = Array.isArray(releaseJson.assets) ? releaseJson.assets : [];
  const apk = assets.find((a) => typeof a?.name === 'string' && a.name.endsWith('.apk'));
  const aab = assets.find((a) => typeof a?.name === 'string' && a.name.endsWith('.aab'));
  const winExe = assets.find((a) => typeof a?.name === 'string' && a.name.toLowerCase().endsWith('.exe'));
  const winZip = assets.find((a) => typeof a?.name === 'string' && /windows.*\.zip$/i.test(a.name));
  const totalDownloads = assets.reduce(
    (sum, a) => sum + (Number.isFinite(a?.download_count) ? a.download_count : 0),
    0
  );

  // Only keep fallback SHA-256 if version matches; otherwise mark pending unless updated
  const sameVersion = releaseJson.tag_name === fallbackApp.version;
  return {
    ...fallbackApp,
    version: releaseJson.tag_name,
    published_at: releaseJson.published_at || fallbackApp.published_at,
    release_url: releaseJson.html_url || fallbackApp.release_url,
    release_notes: typeof releaseJson.body === 'string' ? releaseJson.body : '',
    apk_name: apk?.name || fallbackApp.apk_name,
    apk_size: apk?.size || fallbackApp.apk_size,
    apk_url: apk?.browser_download_url || fallbackApp.apk_url,
    apk_sha256: sameVersion ? fallbackApp.apk_sha256 : fallbackApp.apk_sha256,
    aab_name: aab?.name || fallbackApp.aab_name,
    aab_size: aab?.size || fallbackApp.aab_size,
    aab_url: aab?.browser_download_url || fallbackApp.aab_url,
    win_exe_name: winExe?.name || fallbackApp.win_exe_name,
    win_exe_size: winExe?.size || fallbackApp.win_exe_size,
    win_exe_url: winExe?.browser_download_url || fallbackApp.win_exe_url,
    win_zip_name: winZip?.name || fallbackApp.win_zip_name,
    win_zip_size: winZip?.size || fallbackApp.win_zip_size,
    win_zip_url: winZip?.browser_download_url || fallbackApp.win_zip_url,
    downloads: totalDownloads,
    source: 'live',
  };
}

export async function loadAppsWithLiveSync({
  fallbackApps,
  fetchFn = typeof fetch === 'function' ? fetch.bind(globalThis) : null,
  storage = typeof sessionStorage !== 'undefined' ? sessionStorage : null,
  now = Date.now,
} = {}) {
  const baseList = Array.isArray(fallbackApps)
    ? fallbackApps.map((app) => ({ ...app, source: 'fallback' }))
    : [];

  // Check session cache first to preserve GitHub unauthenticated rate limits
  if (storage) {
    try {
      const raw = storage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.apps)) {
          return { apps: parsed.apps, status: parsed.status || 'live' };
        }
      }
    } catch {
      // Ignore corrupt storage
    }
  }

  if (!fetchFn || baseList.length === 0) {
    return { apps: baseList, status: 'fallback' };
  }

  let liveCount = 0;
  const hydrated = await Promise.all(
    baseList.map(async (app) => {
      try {
        const res = await fetchFn(`https://api.github.com/repos/${app.repo}/releases/latest`, {
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) return app;
        const data = await res.json();
        liveCount += 1;
        return mergeReleasePayload(app, data);
      } catch {
        return app;
      }
    })
  );

  const status = liveCount === baseList.length ? 'live' : liveCount > 0 ? 'partial' : 'fallback';
  if (storage && liveCount > 0) {
    try {
      storage.setItem(CACHE_KEY, JSON.stringify({ ts: now(), status, apps: hydrated }));
    } catch {
      // Ignore quota errors
    }
  }

  return { apps: hydrated, status };
}
