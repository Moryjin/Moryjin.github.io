import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createNovelsStore } from '../js/services/novels-store.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appsData = JSON.parse(readFileSync(path.join(ROOT, 'data/apps-fallback.json'), 'utf8'));
const catalog = JSON.parse(readFileSync(path.join(ROOT, 'data/novels-catalog.json'), 'utf8'));

test('All 4 official apps have valid icons, banners, URLs, and 64-hex SHA-256 hashes', () => {
  assert.equal(appsData.apps.length, 4);
  for (const app of appsData.apps) {
    assert.equal(existsSync(path.join(ROOT, app.icon)), true, `Missing icon: ${app.icon}`);
    assert.equal(existsSync(path.join(ROOT, app.banner)), true, `Missing banner: ${app.banner}`);
    assert.match(app.apk_sha256, /^[0-9a-f]{64}$/);
    assert.match(app.aab_sha256, /^[0-9a-f]{64}$/);
    assert.ok(app.apk_url.startsWith('https://github.com/Moryjin/'));
  }
});

test('All 3 bilingual novels and all 392 chapter JSON files exist and are readable', () => {
  assert.equal(catalog.total_novels, 3);
  assert.equal(catalog.total_chapters_bilingual, 392);
  let checked = 0;
  for (const novel of catalog.novels) {
    assert.equal(existsSync(path.join(ROOT, novel.cover)), true, `Missing cover: ${novel.cover}`);
    for (const arc of novel.arcs) {
      for (const ch of arc.chapters) {
        assert.equal(existsSync(path.join(ROOT, ch.file_ar)), true, `Missing ${ch.file_ar}`);
        assert.equal(existsSync(path.join(ROOT, ch.file_en)), true, `Missing ${ch.file_en}`);
        checked += 2;
      }
    }
  }
  assert.equal(checked, 392);
  const valley = catalog.novels.find((n) => n.id === 'valley');
  assert.equal(valley.total_chapters, 149);
  const lastArc = valley.arcs[valley.arcs.length - 1];
  const lastCh = lastArc.chapters[lastArc.chapters.length - 1];
  assert.equal(lastCh.number, 149);
  assert.equal(lastCh.title_ar, 'شهادة الدم الحر');
});

test('novels-store loads bilingual chapter lazily and preserves reading progress', async () => {
  const mem = new Map();
  const mockStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v)),
  };
  const fsFetch = async (relPath) => ({
    ok: true,
    status: 200,
    json: async () => JSON.parse(readFileSync(path.join(ROOT, relPath), 'utf8')),
  });

  const store = createNovelsStore({ fetchFn: fsFetch, storage: mockStorage });
  const ar = await store.loadChapter(catalog, 'valley', 1, 'ar');
  const en = await store.loadChapter(catalog, 'valley', 1, 'en');
  assert.ok(ar.data.paragraphs.length > 5);
  assert.ok(en.data.paragraphs.length > 5);
  assert.equal(ar.meta.next.number, 2);

  store.saveProgress('valley', 42, 'ar', 0.65);
  const last = store.getLastRead();
  assert.equal(last.novelId, 'valley');
  assert.equal(last.chapterNumber, 42);
  assert.equal(last.scrollRatio, 0.65);
});
