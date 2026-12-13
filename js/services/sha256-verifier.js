/**
 * sha256-verifier.js — 100% Client-Side APK/AAB Authenticity Verifier via WebCrypto
 * Computes SHA-256 locally without uploading any bytes and matches against official Moryjin digests.
 */

export function normalizeHexDigest(input) {
  if (typeof input !== 'string') return '';
  return input.replace(/^\uFEFF/, '').replace(/\s+/g, '').toLowerCase();
}

export function isValidSha256(hex) {
  return /^[0-9a-f]{64}$/.test(normalizeHexDigest(hex));
}

export function bufferToHex(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i += 1) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

export async function computeSha256FromBuffer(arrayBuffer, subtle = globalThis.crypto?.subtle) {
  if (!subtle || typeof subtle.digest !== 'function') {
    throw new Error('WEBCRYPTO_UNAVAILABLE');
  }
  const digest = await subtle.digest('SHA-256', arrayBuffer);
  return bufferToHex(digest);
}

export async function computeSha256FromFile(file, subtle = globalThis.crypto?.subtle) {
  if (!file || typeof file.arrayBuffer !== 'function') {
    throw new Error('INVALID_FILE');
  }
  const buf = await file.arrayBuffer();
  return computeSha256FromBuffer(buf, subtle);
}

export function matchDigestAgainstApps(computedHex, apps) {
  const target = normalizeHexDigest(computedHex);
  if (!isValidSha256(target) || !Array.isArray(apps)) {
    return { matched: false, app: null, artifactType: null, digest: target };
  }

  for (const app of apps) {
    if (normalizeHexDigest(app.apk_sha256) === target) {
      return { matched: true, app, artifactType: 'APK', digest: target };
    }
    if (normalizeHexDigest(app.aab_sha256) === target) {
      return { matched: true, app, artifactType: 'AAB', digest: target };
    }
    if (app.win_exe_sha256 && normalizeHexDigest(app.win_exe_sha256) === target) {
      return { matched: true, app, artifactType: 'Windows Setup EXE', digest: target };
    }
    if (app.win_zip_sha256 && normalizeHexDigest(app.win_zip_sha256) === target) {
      return { matched: true, app, artifactType: 'Windows Portable ZIP', digest: target };
    }
  }
  return { matched: false, app: null, artifactType: null, digest: target };
}
