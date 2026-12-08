import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { generateQrMatrix, generateQrSvgString } from '../js/services/qr-generator.js';

const fallback = JSON.parse(readFileSync(new URL('../data/apps-fallback.json', import.meta.url), 'utf8'));

test('QR generator produces valid finder patterns and SVG for every official APK URL', () => {
  for (const app of fallback.apps) {
    const qr = generateQrMatrix(app.apk_url);
    assert.ok(qr.version >= 1 && qr.version <= 8, `unexpected version ${qr.version}`);
    assert.equal(qr.size, qr.version * 4 + 17);
    // Verify top-left 7x7 finder box center (3,3) and border (0,0) are dark
    assert.equal(qr.modules[0][0], true);
    assert.equal(qr.modules[3][3], true);
    assert.equal(qr.modules[1][1], false);
    // Verify bottom-left and top-right finder centers
    assert.equal(qr.modules[qr.size - 4][3], true);
    assert.equal(qr.modules[3][qr.size - 4], true);

    const svg = generateQrSvgString(app.apk_url, { label: `QR for ${app.name_en}` });
    assert.ok(svg.startsWith('<svg '));
    assert.ok(svg.includes('role="img"'));
    assert.ok(svg.includes('</svg>'));
  }
});
