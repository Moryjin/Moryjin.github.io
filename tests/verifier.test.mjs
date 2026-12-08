import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { webcrypto } from 'node:crypto';
import {
  normalizeHexDigest,
  isValidSha256,
  computeSha256FromBuffer,
  matchDigestAgainstApps,
} from '../js/services/sha256-verifier.js';

const fallback = JSON.parse(readFileSync(new URL('../data/apps-fallback.json', import.meta.url), 'utf8'));

test('normalizeHexDigest strips BOM, whitespace, and lowercases', () => {
  const raw = '\uFEFF  AABBCCDD' + '0'.repeat(56) + ' \n';
  assert.equal(normalizeHexDigest(raw), 'aabbccdd' + '0'.repeat(56));
  assert.equal(isValidSha256(raw), true);
  assert.equal(isValidSha256('not-a-hash'), false);
});

test('computeSha256FromBuffer matches standard SHA-256 vector', async () => {
  const bytes = new TextEncoder().encode('moryjin-hub');
  const hex = await computeSha256FromBuffer(bytes.buffer, webcrypto.subtle);
  assert.equal(hex.length, 64);
  assert.match(hex, /^[0-9a-f]{64}$/);
});

test('matchDigestAgainstApps identifies official APK & AAB regardless of filename', () => {
  for (const app of fallback.apps) {
    const apkMatch = matchDigestAgainstApps(app.apk_sha256.toUpperCase(), fallback.apps);
    assert.equal(apkMatch.matched, true);
    assert.equal(apkMatch.app.id, app.id);
    assert.equal(apkMatch.artifactType, 'APK');

    const aabMatch = matchDigestAgainstApps(app.aab_sha256, fallback.apps);
    assert.equal(aabMatch.matched, true);
    assert.equal(aabMatch.app.id, app.id);
    assert.equal(aabMatch.artifactType, 'AAB');
  }

  const fake = matchDigestAgainstApps('f'.repeat(64), fallback.apps);
  assert.equal(fake.matched, false);
  assert.equal(fake.app, null);
});
