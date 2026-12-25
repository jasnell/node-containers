'use strict';

// Hashing of keys, for the filters, the sketches and the persistent maps.
//
// Keys are hashed with SipHash-1-3, by buffer.sipHash13() where Node.js has it
// and otherwise by an implementation in JavaScript that returns the same
// hashes. Someone who doesn't know the SipHash key can't choose keys that
// collide.
//
// The functions store the low and the high 32 bits of the hash, as signed
// 32-bit integers, in hashes[0] and hashes[1] instead of returning a bigint,
// so that hashing does not allocate.

const {
  BigInt64Array,
  BigIntPrototypeToString,
  BigUint64Array,
  DataViewPrototypeGetBuffer,
  DataViewPrototypeGetByteLength,
  DataViewPrototypeGetByteOffset,
  Float64Array,
  Int32Array,
  MathImul,
  Uint32Array,
  Uint8Array,
} = require('./primordials');

const {
  codes: {
    ERR_INVALID_ARG_TYPE,
  },
} = require('./errors');
const { sipHash13 } = require('node:buffer');
const {
  isArrayBufferView,
  isDataView,
} = require('node:util/types');

const kLittleEndian = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;

const hash64 = new BigUint64Array(1);
const hashes = new Int32Array(hash64.buffer);

function nativeSipHash(input, key) {
  // Storing the bigint in a typed array lets V8 avoid allocating it.
  hash64[0] = sipHash13(input, key);
  if (!kLittleEndian) {
    const high = hashes[0];
    hashes[0] = hashes[1];
    hashes[1] = high;
  }
}

/**
 * Hashes the WTF-8 encoding of a string, or the bytes of a TypedArray.
 * @type {(input: string|TypedArray, key: Uint8Array) => void}
 */
const sipHash = sipHash13 !== undefined ? nativeSipHash : jsSipHash();

function jsSipHash() {
  const { sipHash } = require('./siphash');
  return (input, key) => sipHash(input, key, hashes);
}

// The 8 bytes that are hashed for numbers and small bigints: the float64 or
// the int64, in little-endian byte order.
const float64 = new Float64Array(1);
const int64 = new BigInt64Array(float64.buffer);
const numberBytes = new Uint8Array(float64.buffer);

function toLittleEndian() {
  for (let i = 0; i < 4; i++) {
    const byte = numberBytes[i];
    numberBytes[i] = numberBytes[7 - i];
    numberBytes[7 - i] = byte;
  }
}

/**
 * Hashes a number. Numbers that are the same by SameValueZero have the same
 * hash.
 * @param {number} number
 * @param {Uint8Array} key
 */
function sipHashNumber(number, key) {
  // Adding 0 turns -0 into 0. NaN can have different bits, so they are set.
  if (number === number) { // eslint-disable-line no-self-compare
    float64[0] = number + 0;
  } else {
    int64[0] = kNaNBits;
  }
  if (!kLittleEndian) toLittleEndian();
  sipHash(numberBytes, key);
}

const kNaNBits = new BigInt64Array(new Uint32Array(
  kLittleEndian ? [0, 0x7ff80000] : [0x7ff80000, 0]).buffer)[0];

/**
 * @param {bigint} bigint
 * @param {Uint8Array} key
 */
function sipHashBigInt(bigint, key) {
  int64[0] = bigint;
  if (int64[0] === bigint) {
    if (!kLittleEndian) toLittleEndian();
    sipHash(numberBytes, key);
  } else {
    // At least 16 digits, so this is never the same as the 8 bytes of an int64.
    sipHash(BigIntPrototypeToString(bigint, 16), key);
  }
}

// The SipHash keys for a seed: the seed, a constant for each type of key, so
// that 1, 1n, '1' and Uint8Array [1] hash differently, and zeros.
function newKey(type) {
  const key = new Uint8Array(16);
  key[4] = type;
  return key;
}
const kStringKey = newKey(1);
const kNumberKey = newKey(2);
const kBigIntKey = newKey(3);
const kBytesKey = newKey(4);

function seedKey(key, seed) {
  key[0] = seed;
  key[1] = seed >>> 8;
  key[2] = seed >>> 16;
  key[3] = seed >>> 24;
  return key;
}

/**
 * Hashes a key of a filter or a sketch.
 * @param {string|number|bigint|ArrayBufferView} key
 * @param {number} seed A 32-bit seed.
 */
function hashKey(key, seed) {
  if (typeof key === 'string') {
    sipHash(key, seedKey(kStringKey, seed));
  } else if (typeof key === 'number') {
    sipHashNumber(key, seedKey(kNumberKey, seed));
  } else if (typeof key === 'bigint') {
    sipHashBigInt(key, seedKey(kBigIntKey, seed));
  } else if (isArrayBufferView(key)) {
    if (isDataView(key)) {
      key = new Uint8Array(DataViewPrototypeGetBuffer(key),
                           DataViewPrototypeGetByteOffset(key),
                           DataViewPrototypeGetByteLength(key));
    }
    sipHash(key, seedKey(kBytesKey, seed));
  } else {
    throw new ERR_INVALID_ARG_TYPE(
      'key', ['string', 'number', 'bigint', 'ArrayBufferView'], key);
  }
}

// The finalizer of MurmurHash3, a bijection of the 32-bit integers.
function fmix(h) {
  h ^= h >>> 16;
  h = MathImul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = MathImul(h, 0xc2b2ae35);
  return h ^ (h >>> 16);
}

module.exports = {
  fmix,
  hashKey,
  hashes,
  kLittleEndian,
  sipHash,
  sipHashBigInt,
  sipHashNumber,
};
