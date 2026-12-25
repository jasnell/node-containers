'use strict';

// SipHash-1-3 for versions of Node.js without buffer.sipHash13(). It returns
// the same hashes, so that serialized filters and sketches can be exchanged
// between versions.
//
// This file is not vendored into Node.js core, which always has
// buffer.sipHash13().

const {
  StringPrototypeCharCodeAt,
  TypedArrayPrototypeGetBuffer,
  TypedArrayPrototypeGetByteLength,
  TypedArrayPrototypeGetByteOffset,
  Uint8Array,
} = require('./primordials');
const { isUint8Array } = require('node:util/types');

// Holds the encoding of strings of up to a third of its length.
const scratch = new Uint8Array(3072);

// Writes the WTF-8 encoding of a string: UTF-8, but with lone surrogates
// encoded as three bytes instead of being replaced by U+FFFD, so that
// different strings always have different encodings. Returns its length.
function encode(string, bytes) {
  const length = string.length;
  let n = 0;
  for (let i = 0; i < length; i++) {
    let c = StringPrototypeCharCodeAt(string, i);
    if (c < 0x80) {
      bytes[n++] = c;
      continue;
    }
    if (c < 0x800) {
      bytes[n++] = 0xc0 | (c >> 6);
      bytes[n++] = 0x80 | (c & 0x3f);
      continue;
    }
    if ((c & 0xfc00) === 0xd800 && i + 1 < length) {
      const low = StringPrototypeCharCodeAt(string, i + 1);
      if ((low & 0xfc00) === 0xdc00) {
        i++;
        c = 0x10000 + ((c & 0x3ff) << 10) + (low & 0x3ff);
        bytes[n++] = 0xf0 | (c >> 18);
        bytes[n++] = 0x80 | ((c >> 12) & 0x3f);
        bytes[n++] = 0x80 | ((c >> 6) & 0x3f);
        bytes[n++] = 0x80 | (c & 0x3f);
        continue;
      }
    }
    bytes[n++] = 0xe0 | (c >> 12);
    bytes[n++] = 0x80 | ((c >> 6) & 0x3f);
    bytes[n++] = 0x80 | (c & 0x3f);
  }
  return n;
}

function readWord(bytes, i) {
  return bytes[i] | (bytes[i + 1] << 8) | (bytes[i + 2] << 16) |
    (bytes[i + 3] << 24);
}

// The carry of a + b, whose low 32 bits are sum. Comparing sum with a would
// be simpler, but the CPU can't predict a branch that depends on a hash.
function carry(a, b, sum) {
  return ((a & b) | ((a | b) & ~sum)) >>> 31;
}

// The state is four 64-bit words, each kept as two int32 halves in local
// variables, as BigInt arithmetic would allocate.
function hashBytes(bytes, length, key, hashes) {
  const k0l = readWord(key, 0);
  const k0h = readWord(key, 4);
  const k1l = readWord(key, 8);
  const k1h = readWord(key, 12);
  let v0l = k0l ^ 0x70736575;
  let v0h = k0h ^ 0x736f6d65;
  let v1l = k1l ^ 0x6e646f6d;
  let v1h = k1h ^ 0x646f7261;
  let v2l = k0l ^ 0x6e657261;
  let v2h = k0h ^ 0x6c796765;
  let v3l = k1l ^ 0x79746573;
  let v3h = k1h ^ 0x74656462;

  // Each block of 8 bytes takes one round. The last block has the remaining
  // bytes and the length. Three more rounds finish the hash.
  const last = length >>> 3;
  for (let block = 0; block <= last + 3; block++) {
    let ml = 0;
    let mh = 0;
    if (block < last) {
      ml = readWord(bytes, block * 8);
      mh = readWord(bytes, block * 8 + 4);
    } else if (block === last) {
      mh = length << 24;
      for (let i = last * 8, shift = 0; i < length; i++, shift += 8) {
        if (shift < 32) {
          ml |= bytes[i] << shift;
        } else {
          mh |= bytes[i] << (shift - 32);
        }
      }
    } else if (block === last + 1) {
      v2l ^= 0xff;
    }
    v3l ^= ml;
    v3h ^= mh;

    let t;
    // v0 += v1; v1 = rotl(v1, 13) ^ v0; v0 = rotl(v0, 32)
    t = v0l;
    v0l = (t + v1l) | 0;
    v0h = (v0h + v1h + carry(t, v1l, v0l)) | 0;
    t = (v1l << 13) | (v1h >>> 19);
    v1h = ((v1h << 13) | (v1l >>> 19)) ^ v0h;
    v1l = t ^ v0l;
    t = v0l;
    v0l = v0h;
    v0h = t;
    // v2 += v3; v3 = rotl(v3, 16) ^ v2
    t = v2l;
    v2l = (t + v3l) | 0;
    v2h = (v2h + v3h + carry(t, v3l, v2l)) | 0;
    t = (v3l << 16) | (v3h >>> 16);
    v3h = ((v3h << 16) | (v3l >>> 16)) ^ v2h;
    v3l = t ^ v2l;
    // v0 += v3; v3 = rotl(v3, 21) ^ v0
    t = v0l;
    v0l = (t + v3l) | 0;
    v0h = (v0h + v3h + carry(t, v3l, v0l)) | 0;
    t = (v3l << 21) | (v3h >>> 11);
    v3h = ((v3h << 21) | (v3l >>> 11)) ^ v0h;
    v3l = t ^ v0l;
    // v2 += v1; v1 = rotl(v1, 17) ^ v2; v2 = rotl(v2, 32)
    t = v2l;
    v2l = (t + v1l) | 0;
    v2h = (v2h + v1h + carry(t, v1l, v2l)) | 0;
    t = (v1l << 17) | (v1h >>> 15);
    v1h = ((v1h << 17) | (v1l >>> 15)) ^ v2h;
    v1l = t ^ v2l;
    t = v2l;
    v2l = v2h;
    v2h = t;

    v0l ^= ml;
    v0h ^= mh;
  }
  hashes[0] = v0l ^ v1l ^ v2l ^ v3l;
  hashes[1] = v0h ^ v1h ^ v2h ^ v3h;
}

function toUint8Array(view) {
  if (isUint8Array(view)) return view;
  const length = TypedArrayPrototypeGetByteLength(view);
  // The buffer of the view can be detached, which the constructor rejects.
  if (length === 0) return new Uint8Array(0);
  return new Uint8Array(TypedArrayPrototypeGetBuffer(view),
                        TypedArrayPrototypeGetByteOffset(view), length);
}

/**
 * Hashes the WTF-8 encoding of a string, or the bytes of a TypedArray.
 * @param {string|TypedArray} input
 * @param {Uint8Array} key 16 bytes.
 * @param {Int32Array} hashes Set to the low and the high 32 bits of the hash.
 */
function sipHash(input, key, hashes) {
  if (typeof input === 'string') {
    const bytes = input.length * 3 <= scratch.length ?
      scratch : new Uint8Array(input.length * 3);
    hashBytes(bytes, encode(input, bytes), key, hashes);
  } else {
    const bytes = toUint8Array(input);
    hashBytes(bytes, bytes.length, key, hashes);
  }
}

module.exports = {
  sipHash,
};
