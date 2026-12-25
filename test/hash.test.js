'use strict';

const assert = require('node:assert');
const buffer = require('node:buffer');
const { test } = require('node:test');
const { createKeys, hashKey, hashes } = require('../lib/internal/hash');
const { sipHash } = require('../lib/internal/siphash');

function toBigInt([low, high]) {
  return (BigInt(high >>> 0) << 32n) | BigInt(low >>> 0);
}

function jsSipHash(input, key) {
  const result = new Int32Array(2);
  sipHash(input, key, result);
  return toBigInt(result);
}

function hash(key, seed) {
  hashKey(key, createKeys({ seed }));
  return toBigInt(hashes);
}

const sipKey = Uint8Array.from({ length: 16 }, (_, i) => i);

test('siphash: matches the reference implementation', () => {
  // From test/parallel/test-buffer-hash.js of Node.js core, generated with
  // https://github.com/veorq/SipHash with cROUNDS=1 and dROUNDS=3.
  const message = Uint8Array.from({ length: 1024 },
                                  (_, i) => (i * 7 + (i >> 8)) & 0xff);
  for (const [length, expected] of [
    [0, 0xabac0158050fc4dcn],
    [1, 0xc9f49bf37d57ca93n],
    [3, 0xa8386043b7241336n],
    [4, 0xd54e4917c00075ben],
    [7, 0xe67d620a07fe7008n],
    [8, 0xa1a1f29da3a8c5b7n],
    [16, 0x7b7060496ff812c3n],
    [17, 0x29cadd3f49116e46n],
    [32, 0xbebae004dc2eef59n],
    [33, 0x11c2aef738e806fdn],
  ]) {
    assert.strictEqual(jsSipHash(message.subarray(0, length), sipKey),
                       expected);
  }
});

test('siphash: strings are hashed as WTF-8', () => {
  for (const [string, hex] of [
    ['', ''],
    ['abc', '616263'],
    ['\u00e9\u07ff', 'c3a9dfbf'],
    ['\u0800\u20ac\uffff', 'e0a080e282acefbfbf'],
    ['\u{1f600}\u{10ffff}', 'f09f9880f48fbfbf'],
    ['\ud800', 'eda080'],
    ['\udc00\ud800a', 'edb080eda08061'],
    ['\u20ac'.repeat(2000), 'e282ac'.repeat(2000)],
  ]) {
    assert.strictEqual(jsSipHash(string, sipKey),
                       jsSipHash(Buffer.from(hex, 'hex'), sipKey));
  }
});

test('siphash: views and detached buffers', () => {
  const bytes = Uint8Array.from({ length: 24 }, (_, i) => i * 11);
  assert.strictEqual(jsSipHash(new Uint16Array(bytes.buffer, 2, 5), sipKey),
                     jsSipHash(bytes.subarray(2, 12), sipKey));
  const detached = new Float64Array(2);
  structuredClone(detached.buffer, { transfer: [detached.buffer] });
  assert.strictEqual(jsSipHash(detached, sipKey), jsSipHash('', sipKey));
});

test('siphash: returns the same hashes as buffer.sipHash13()', {
  skip: buffer.sipHash13 === undefined && 'needs buffer.sipHash13()',
}, () => {
  // Characters of 1 to 3 bytes, and lone and paired surrogates.
  const units = [0x41, 0x7f, 0x80, 0x7ff, 0x800, 0xd7ff, 0xd800, 0xdbff,
                 0xdc00, 0xdfff, 0xe000, 0xffff];
  let state = 1;
  const next = (n) => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0;
    return (state >>> 8) % n;
  };
  for (let i = 0; i < 5000; i++) {
    const key = Uint8Array.from({ length: 16 }, () => next(256));
    const length = next(80);
    const bytes = Uint8Array.from({ length }, () => next(256));
    const string = String.fromCharCode(
      ...Array.from({ length }, () => units[next(units.length)]));
    for (const input of [bytes, string]) {
      assert.strictEqual(jsSipHash(input, key), buffer.sipHash13(input, key));
    }
  }
});

// These hashes are part of the serialized format of filters and sketches, so
// they must never change, and must be the same in all versions of Node.js.
const expectedHashes = [
  ['', 0x6c0504d9f659b463n],
  ['a', 0xbd4172ab4d6cfd19n],
  ['na\u00efve \u20ac \u{1f600}', 0xee00ecb1e21417c9n],
  ['\ud800', 0x1780ae04f33ee5d7n],
  [0, 0xebf9456daf235a5en],
  [1, 0x0fd514ebd838b794n],
  [-1.5, 0x7ce30effaa74b0f7n],
  [NaN, 0x11f1fcb24b55c9a3n],
  [1n, 0xc9d23fa1961abe24n],
  [-1n, 0x88310110b7ca5e05n],
  [2n ** 63n, 0x8a909dabf878492en],
  [-(2n ** 100n), 0x9098892a4a54a7e6n],
  [new Uint8Array([1]), 0xec15cd5e2c41b83fn],
  [new Uint8Array(9), 0x0f99cc0b419c63f9n],
];

test('hashKey: hashes are stable', () => {
  for (const [key, expected] of expectedHashes) {
    assert.strictEqual(hash(key, 0x89abcdef), expected);
    assert.notStrictEqual(hash(key, 0), expected);
  }
  assert.strictEqual(hash(-0, 5), hash(0, 5));
  const nan = new Float64Array(new BigInt64Array([-1n]).buffer)[0];
  assert.strictEqual(hash(nan, 5), hash(NaN, 5));
  // A number is not hashed like a string or a view with the same bytes.
  const same = [1, 1n, '1', '\x01', new Uint8Array([1])];
  assert.strictEqual(new Set(same.map((key) => hash(key, 5))).size, 5);
  // Hashes don't depend on the type of a view.
  const bytes = Uint8Array.from({ length: 16 }, (_, i) => i);
  for (const view of [new DataView(bytes.buffer, 4, 8),
                      new Uint32Array(bytes.buffer, 4, 2)]) {
    assert.strictEqual(hash(view, 5), hash(bytes.subarray(4, 12), 5));
  }
  // Around the limits of an int64.
  const bigints = [];
  for (const shift of [63n, 64n, 127n, 128n]) {
    for (const d of [-1n, 0n, 1n]) {
      bigints.push((1n << shift) + d, -(1n << shift) + d);
    }
  }
  assert.strictEqual(new Set(bigints.map((key) => hash(key, 5))).size,
                     bigints.length);
});
