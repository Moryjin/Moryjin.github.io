/**
 * qr-generator.js — Pure Local ISO/IEC 18004 QR Code SVG Generator (Versions 1..8, ECC Level L, Byte Mode)
 * Zero external CDN dependencies, zero network tracking, scannable by all iOS/Android cameras.
 */

// GF(256) with primitive polynomial 0x11D
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
{
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
}

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeRemainder(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i += 1) {
    const factor = data[i] ^ res[0];
    res.copyWithin(0, 1);
    res[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j += 1) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return res;
}

// Level L specifications for QR Versions 1..8: [version, totalCodewords, ecPerBlock, blocks, alignPositions]
const VERSION_SPECS = [
  null,
  { v: 1, total: 26, ec: 7, blocks: [19], align: [] },
  { v: 2, total: 44, ec: 10, blocks: [34], align: [6, 18] },
  { v: 3, total: 70, ec: 15, blocks: [55], align: [6, 22] },
  { v: 4, total: 100, ec: 20, blocks: [80], align: [6, 26] },
  { v: 5, total: 134, ec: 26, blocks: [108], align: [6, 30] },
  { v: 6, total: 172, ec: 18, blocks: [68, 68], align: [6, 34] },
  { v: 7, total: 196, ec: 20, blocks: [78, 78], align: [6, 22, 38] },
  { v: 8, total: 242, ec: 24, blocks: [97, 97], align: [6, 24, 42] },
];

// Version information bits (Versions 7..8)
const VERSION_INFO = {
  7: 0x07c94,
  8: 0x085bc,
};

// Precomputed 15-bit BCH format strings for ECC Level L (01) and masks 0..7
const FORMAT_BITS_L = [
  0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976,
];

function selectVersion(byteLength) {
  for (let v = 1; v < VERSION_SPECS.length; v += 1) {
    const spec = VERSION_SPECS[v];
    const dataCap = spec.blocks.reduce((a, b) => a + b, 0);
    // Byte mode header: 4 bits mode + 8 bits length + 4 bits terminator = 2 bytes overhead
    if (byteLength + 2 <= dataCap) return spec;
  }
  throw new Error('QR_PAYLOAD_TOO_LARGE');
}

function encodeDataCodewords(bytes, spec) {
  const dataCap = spec.blocks.reduce((a, b) => a + b, 0);
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((val >>> i) & 1);
  };

  // Mode indicator 0100 (Byte), 8-bit character count (Versions 1..9)
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);

  // Terminator up to 4 zero bits
  const maxBits = dataCap * 8;
  const term = Math.min(4, maxBits - bits.length);
  pushBits(0, term);

  // Pad to byte boundary
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j += 1) byte = (byte << 1) | bits[i + j];
    codewords.push(byte);
  }

  let padToggle = true;
  while (codewords.length < dataCap) {
    codewords.push(padToggle ? 0xec : 0x11);
    padToggle = !padToggle;
  }

  // Split into blocks and interleave data + EC codewords
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (const len of spec.blocks) {
    const blk = codewords.slice(offset, offset + len);
    offset += len;
    dataBlocks.push(blk);
    ecBlocks.push(rsComputeRemainder(blk, spec.ec));
  }

  const out = [];
  const maxDataLen = Math.max(...spec.blocks);
  for (let i = 0; i < maxDataLen; i += 1) {
    for (const blk of dataBlocks) {
      if (i < blk.length) out.push(blk[i]);
    }
  }
  for (let i = 0; i < spec.ec; i += 1) {
    for (const ec of ecBlocks) out.push(ec[i]);
  }
  return out;
}

function createMatrix(size) {
  return Array.from({ length: size }, () => new Int8Array(size)); // 0=unset, 1=dark, -1=light
}

function setModule(matrix, isFunc, r, c, dark) {
  matrix[r][c] = dark ? 1 : -1;
  isFunc[r][c] = 1;
}

function drawFinder(matrix, isFunc, top, left) {
  const size = matrix.length;
  for (let dr = -1; dr <= 7; dr += 1) {
    for (let dc = -1; dc <= 7; dc += 1) {
      const r = top + dr;
      const c = left + dc;
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
      const dark =
        inBox &&
        (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
      setModule(matrix, isFunc, r, c, dark);
    }
  }
}

function drawAlignment(matrix, isFunc, cr, cc) {
  for (let dr = -2; dr <= 2; dr += 1) {
    for (let dc = -2; dc <= 2; dc += 1) {
      const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      setModule(matrix, isFunc, cr + dr, cc + dc, dark);
    }
  }
}

function drawFormatBits(matrix, isFunc, maskId) {
  const size = matrix.length;
  const bits = FORMAT_BITS_L[maskId];
  for (let i = 0; i <= 5; i += 1) setModule(matrix, isFunc, 8, i, ((bits >>> (14 - i)) & 1) === 1);
  setModule(matrix, isFunc, 8, 7, ((bits >>> 8) & 1) === 1);
  setModule(matrix, isFunc, 8, 8, ((bits >>> 7) & 1) === 1);
  setModule(matrix, isFunc, 7, 8, ((bits >>> 6) & 1) === 1);
  for (let i = 9; i < 15; i += 1) setModule(matrix, isFunc, 14 - i, 8, ((bits >>> (14 - i)) & 1) === 1);

  for (let i = 0; i < 8; i += 1) setModule(matrix, isFunc, 8, size - 1 - i, ((bits >>> i) & 1) === 1);
  for (let i = 8; i < 15; i += 1) setModule(matrix, isFunc, size - 15 + i, 8, ((bits >>> i) & 1) === 1);
  setModule(matrix, isFunc, size - 8, 8, true); // Dark module
}

function drawVersionBits(matrix, isFunc, version) {
  const info = VERSION_INFO[version];
  if (!info) return;
  const size = matrix.length;
  for (let i = 0; i < 18; i += 1) {
    const dark = ((info >>> i) & 1) === 1;
    const a = size - 11 + (i % 3);
    const b = Math.floor(i / 3);
    setModule(matrix, isFunc, a, b, dark);
    setModule(matrix, isFunc, b, a, dark);
  }
}

function maskBit(maskId, r, c) {
  switch (maskId) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

export function generateQrMatrix(text) {
  const bytes = new TextEncoder().encode(String(text || ''));
  const spec = selectVersion(bytes.length);
  const size = spec.v * 4 + 17;
  const codewords = encodeDataCodewords(bytes, spec);

  const matrix = createMatrix(size);
  const isFunc = createMatrix(size);

  drawFinder(matrix, isFunc, 0, 0);
  drawFinder(matrix, isFunc, 0, size - 7);
  drawFinder(matrix, isFunc, size - 7, 0);

  for (let i = 8; i < size - 8; i += 1) {
    setModule(matrix, isFunc, 6, i, i % 2 === 0);
    setModule(matrix, isFunc, i, 6, i % 2 === 0);
  }

  for (const r of spec.align) {
    for (const c of spec.align) {
      if (isFunc[r][c]) continue;
      drawAlignment(matrix, isFunc, r, c);
    }
  }

  // Reserve format & version areas (mask 0 initially)
  drawFormatBits(matrix, isFunc, 0);
  drawVersionBits(matrix, isFunc, spec.v);

  // Place data bits in zigzag columns
  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert += 1) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j += 1) {
        const c = right - j;
        if (isFunc[r][c]) continue;
        let dark = false;
        if (bitIdx < codewords.length * 8) {
          dark = ((codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
        }
        bitIdx += 1;
        matrix[r][c] = dark ? 1 : -1;
      }
    }
    upward = !upward;
  }

  // Apply Mask 0 cleanly & lock format bits
  const chosenMask = 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (!isFunc[r][c] && maskBit(chosenMask, r, c)) {
        matrix[r][c] = -matrix[r][c];
      }
    }
  }
  drawFormatBits(matrix, isFunc, chosenMask);

  return {
    version: spec.v,
    size,
    modules: matrix.map((row) => Array.from(row, (v) => v === 1)),
  };
}

export function generateQrSvgString(text, { quietZone = 4, label = 'Download QR Code' } = {}) {
  const { size, modules } = generateQrMatrix(text);
  const dim = size + quietZone * 2;
  const paths = [];
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (modules[r][c]) {
        paths.push(`M${c + quietZone},${r + quietZone}h1v1h-1z`);
      }
    }
  }
  const safeLabel = String(label).replace(/[<>&"]/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" role="img" aria-label="${safeLabel}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#ffffff"/><path d="${paths.join('')}" fill="#0c0b0a"/></svg>`;
}
