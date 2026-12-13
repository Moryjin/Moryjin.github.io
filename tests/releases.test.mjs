import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  formatBytes,
  parseSha256Sums,
  mergeReleasePayload,
  loadAppsWithLiveSync,
} from '../js/services/github-releases.js';

const fallback = JSON.parse(readFileSync(new URL('../data/apps-fallback.json', import.meta.url), 'utf8'));

test('parseSha256Sums strips UTF-8 BOM and extracts APK & AAB digests', () => {
  const apkHash = 'a'.repeat(64);
  const aabHash = 'b'.repeat(64);
  const parsed = parseSha256Sums(`\uFEFF${apkHash}  vaelith-v1.0.0-ren-android.apk\r\n${aabHash}  vaelith-v1.0.0-ren-play.aab\n`);
  assert.equal(parsed.apk, apkHash);
  assert.equal(parsed.aab, aabHash);
});

test('formatBytes formats MB and KB cleanly', () => {
  assert.equal(formatBytes(10_485_760), '10.0 MB');
  assert.equal(formatBytes(512_000), '500 KB');
  assert.equal(formatBytes(0), '—');
});

test('loadAppsWithLiveSync degrades silently to verified fallback on GitHub API 403 rate limit', async () => {
  const rateLimitedFetch = async () => ({ ok: false, status: 403, json: async () => ({}) });
  const res = await loadAppsWithLiveSync({
    fallbackApps: fallback.apps,
    fetchFn: rateLimitedFetch,
    storage: null,
  });
  assert.equal(res.status, 'fallback');
  assert.equal(res.apps.length, 3);
  assert.equal(res.apps[0].apk_sha256.length, 64);
});

test('mergeReleasePayload hydrates live download count and version', () => {
  const merged = mergeReleasePayload(fallback.apps[0], {
    tag_name: 'v1.0.0',
    published_at: '2026-12-13T00:00:00Z',
    html_url: 'https://github.com/Moryjin/Vaelith/releases/tag/v1.0.0',
    body: 'Release notes',
    assets: [
      { name: 'vaelith-v1.0.0-ren-android.apk', size: 11_000_000, download_count: 42, browser_download_url: 'https://example.com/a.apk' },
    ],
  });
  assert.equal(merged.version, 'v1.0.0');
  assert.equal(merged.downloads, 42);
  assert.equal(merged.source, 'live');
});
