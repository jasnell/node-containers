/**
 * Probabilistic sets of keys: Bloom, counting Bloom and binary fuse filters.
 * A filter can report false positives, but never false negatives.
 * @module @nodejs/collections/filter
 */

/**
 * A key of a filter. Views are hashed by their bytes. Numbers are compared with SameValueZero, and keys of
 * different types are different keys.
 */
export type FilterKey = string | number | bigint | ArrayBufferView;

interface FilterSeedOption {
  /**
   * A seed for the hash functions, from `0` to `2 ** 32 - 1`.
   * @default 0
   */
  seed?: number;
  /**
   * A secret key of 16 bytes for the hash functions, instead of `seed`. It is
   * not part of the serialized bytes.
   */
  secret?: ArrayBufferLike | NodeJS.TypedArray;
}

/** Options for `BinaryFuseFilter.from()`. */
export interface BinaryFuseFilterOptions extends FilterSeedOption {}

/** Options for `fromUint8Array()`. */
export interface FilterFromOptions {
  /** The secret of the filter. Required if it was created with one. */
  secret?: ArrayBufferLike | NodeJS.TypedArray;
}

/** Sizes a {@link BloomFilter} for an expected number of keys. */
export interface BloomFilterSizeOptions extends FilterSeedOption {
  /**
   * The number of keys the filter is sized for. The filter works with more
   * keys, but its false positive rate goes up.
   */
  expectedItems: number;
  /**
   * The false positive rate with `expectedItems` keys, greater than `0` and
   * less than `1`.
   * @default 0.01
   */
  falsePositiveRate?: number;
  bits?: undefined;
  hashes?: undefined;
}

/** Sizes a {@link BloomFilter} explicitly. */
export interface BloomFilterBitsOptions extends FilterSeedOption {
  /**
   * The number of bits, from `1` to `2 ** 32`, rounded up to a multiple of
   * 32.
   */
  bits: number;
  /** The number of bits each key sets, from `1` to `64`. */
  hashes: number;
  expectedItems?: undefined;
  falsePositiveRate?: undefined;
}

/**
 * Options for `new BloomFilter()`: either `expectedItems`, with an optional
 * `falsePositiveRate`, or `bits` and `hashes`.
 */
export type BloomFilterOptions = BloomFilterSizeOptions | BloomFilterBitsOptions;

/** Sizes a {@link CountingBloomFilter} for an expected number of keys. */
export interface CountingBloomFilterSizeOptions extends FilterSeedOption {
  /** The number of keys the filter is sized for. */
  expectedItems: number;
  /**
   * The false positive rate with `expectedItems` keys, greater than `0` and
   * less than `1`.
   * @default 0.01
   */
  falsePositiveRate?: number;
  counters?: undefined;
  hashes?: undefined;
}

/** Sizes a {@link CountingBloomFilter} explicitly. */
export interface CountingBloomFilterCountersOptions extends FilterSeedOption {
  /**
   * The number of counters, from `1` to `2 ** 32`, rounded up to a multiple
   * of 2.
   */
  counters: number;
  /** The number of counters each key increments, from `1` to `64`. */
  hashes: number;
  expectedItems?: undefined;
  falsePositiveRate?: undefined;
}

/**
 * Options for `new CountingBloomFilter()`: as for `new BloomFilter()`, with
 * `counters` in place of `bits`.
 */
export type CountingBloomFilterOptions =
  CountingBloomFilterSizeOptions | CountingBloomFilterCountersOptions;

/**
 * An immutable binary fuse filter with 8-bit fingerprints, built from a known
 * set of keys with {@link BinaryFuseFilter.from}. It takes about 9 bits per
 * key, with a false positive rate of about 0.39%.
 */
export class BinaryFuseFilter {
  /** The constructor cannot be called directly. */
  private constructor();

  /**
   * Builds a filter. Duplicate keys are allowed, and building the same keys
   * gives the same filter.
   */
  static from(
    iterable: Iterable<FilterKey>,
    options?: BinaryFuseFilterOptions,
  ): BinaryFuseFilter;

  /**
   * Creates a filter from the result of `toUint8Array()`. Throws
   * `ERR_INVALID_ARG_VALUE` if `bytes` is not a serialized `BinaryFuseFilter`.
   */
  static fromUint8Array(bytes: Uint8Array, options?: FilterFromOptions): BinaryFuseFilter;

  /** The number of distinct keys the filter was built from. */
  readonly size: number;
  /** The seed, or `undefined` if the filter was created with a `secret`. */
  readonly seed: number | undefined;

  /**
   * Returns `false` if `key` is definitely not in the filter, and `true` if
   * it probably is.
   */
  has(key: FilterKey): boolean;

  /** Returns a serialized copy of the filter. */
  toUint8Array(): Uint8Array;

  readonly [Symbol.toStringTag]: 'BinaryFuseFilter';
}

/**
 * A Bloom filter: an array of bits, of which each key sets `hashes` bits,
 * chosen by double hashing from a 64-bit hash.
 */
export class BloomFilter {
  constructor(options: BloomFilterOptions);

  /**
   * Creates a filter from the result of `toUint8Array()`. Throws
   * `ERR_INVALID_ARG_VALUE` if `bytes` is not a serialized `BloomFilter`.
   */
  static fromUint8Array(bytes: Uint8Array, options?: FilterFromOptions): BloomFilter;

  /** The number of bits. */
  readonly bits: number;
  /** The number of bits each key sets. */
  readonly hashes: number;
  /** The seed, or `undefined` if the filter was created with a `secret`. */
  readonly seed: number | undefined;

  /** Adds `key`, and returns the filter. */
  add(key: FilterKey): this;

  /** Removes all keys. */
  clear(): void;

  /**
   * Estimates the number of distinct keys that have been added, from the
   * number of bits that are set. Returns `Infinity` if every bit is set.
   */
  estimateSize(): number;

  /**
   * Returns `false` if `key` was definitely not added, and `true` if it
   * probably was.
   */
  has(key: FilterKey): boolean;

  /**
   * Adds the keys of `other`, which must have the same `bits`, `hashes` and
   * `seed` or `secret`, and returns the filter.
   */
  merge(other: BloomFilter): this;

  /** Returns a serialized copy of the filter. */
  toUint8Array(): Uint8Array;

  readonly [Symbol.toStringTag]: 'BloomFilter';
}

/**
 * A Bloom filter with a 4-bit counter in place of each bit, so that keys can
 * be deleted. A counter that reaches 15 stays at 15.
 */
export class CountingBloomFilter {
  constructor(options: CountingBloomFilterOptions);

  /**
   * Creates a filter from the result of `toUint8Array()`. Throws
   * `ERR_INVALID_ARG_VALUE` if `bytes` is not a serialized
   * `CountingBloomFilter`.
   */
  static fromUint8Array(bytes: Uint8Array, options?: FilterFromOptions): CountingBloomFilter;

  /** The number of counters. */
  readonly counters: number;
  /** The number of counters each key increments. */
  readonly hashes: number;
  /** The seed, or `undefined` if the filter was created with a `secret`. */
  readonly seed: number | undefined;

  /**
   * Adds `key`, and returns the filter. A key that is added more than once
   * must be deleted as many times.
   */
  add(key: FilterKey): this;

  /** Removes all keys. */
  clear(): void;

  /**
   * Removes `key`. Returns `false` if `key` was definitely not in the filter,
   * in which case nothing changes. Only delete keys that were added.
   */
  delete(key: FilterKey): boolean;

  /**
   * Returns `false` if `key` is definitely not in the filter, and `true` if
   * it probably is.
   */
  has(key: FilterKey): boolean;

  /**
   * Adds the counters of `other`, which must have the same `counters`,
   * `hashes` and `seed` or `secret`, and returns the filter. Counters saturate at 15.
   */
  merge(other: CountingBloomFilter): this;

  /** Returns a serialized copy of the filter. */
  toUint8Array(): Uint8Array;

  readonly [Symbol.toStringTag]: 'CountingBloomFilter';
}

// Only the declarations marked `export` above are exports of the module.
export {};
