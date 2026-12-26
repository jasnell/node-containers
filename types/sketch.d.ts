/**
 * Sketches: fixed-size summaries of a stream of keys. A HyperLogLog and a
 * ProgressiveSketch estimate how many distinct keys there are, and a
 * Count-Min sketch estimates how often each key occurs.
 * @module @nodejs/collections/sketch
 */

/**
 * A key of a sketch, hashed as by `@nodejs/collections/filter`. Numbers are
 * compared with SameValueZero, and keys of different types are different
 * keys.
 */
export type SketchKey = string | number | bigint | ArrayBufferView;

/** How `countMinSketch.add()` updates the counters. */
export type CountMinSketchUpdate = 'standard' | 'conservative';

interface CountMinSketchCommonOptions {
  /**
   * With `'standard'`, `add()` adds the count to the key's counter in each
   * row. With `'conservative'`, it raises each of them only as far as the
   * key's new estimate, which makes estimates more accurate.
   * @default 'standard'
   */
  update?: CountMinSketchUpdate;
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

/**
 * Sizes a {@link CountMinSketch} from error bounds. At least one of
 * `epsilon` and `delta` must be given.
 */
export type CountMinSketchErrorOptions = CountMinSketchCommonOptions & {
  width?: undefined;
  depth?: undefined;
} & ({
  /**
   * The error bound, as a fraction of the total count, greater than `0` and
   * less than `1`.
   * @default 0.001
   */
  epsilon: number;
  /**
   * The probability that an estimate exceeds the error bound, greater than
   * `0` and less than `1`.
   * @default 0.01
   */
  delta?: number;
} | {
  /**
   * The error bound, as a fraction of the total count, greater than `0` and
   * less than `1`.
   * @default 0.001
   */
  epsilon?: number;
  /**
   * The probability that an estimate exceeds the error bound, greater than
   * `0` and less than `1`.
   * @default 0.01
   */
  delta: number;
});

/** Sizes a {@link CountMinSketch} explicitly. */
export interface CountMinSketchSizeOptions extends CountMinSketchCommonOptions {
  /** The number of counters in each row. */
  width: number;
  /**
   * The number of rows, from `1` to `32`.
   * @default 4
   */
  depth?: number;
  epsilon?: undefined;
  delta?: undefined;
}

/**
 * Options for `new CountMinSketch()`: either `epsilon` and `delta`, or
 * `width` and `depth`.
 */
export type CountMinSketchOptions =
  CountMinSketchErrorOptions | CountMinSketchSizeOptions;

/** Options for `fromUint8Array()`. */
export interface SketchFromOptions {
  /** The secret of the sketch. Required if it was created with one. */
  secret?: ArrayBufferLike | NodeJS.TypedArray;
}

/** Options for `new HyperLogLog()`. */
export interface HyperLogLogOptions {
  /**
   * The sketch has `2 ** precision` registers. From `4` to `18`.
   * @default 14
   */
  precision?: number;
  /**
   * A seed for the hash function, from `0` to `2 ** 32 - 1`.
   * @default 0
   */
  seed?: number;
  /**
   * A secret key of 16 bytes for the hash functions, instead of `seed`. It is
   * not part of the serialized bytes.
   */
  secret?: ArrayBufferLike | NodeJS.TypedArray;
}

/** Options for `new ProgressiveSketch()`. */
export interface ProgressiveSketchOptions {
  /**
   * The maximum number of hashes to keep, from `2` to `2 ** 24`.
   * @default 1024
   */
  capacity?: number;
  /**
   * A seed for the hash function, from `0` to `2 ** 32 - 1`.
   * @default 0
   */
  seed?: number;
  /**
   * A secret key of 16 bytes for the hash function, instead of `seed`. It is
   * not part of the serialized bytes.
   */
  secret?: ArrayBufferLike | NodeJS.TypedArray;
}

/**
 * A Count-Min sketch: a table of `depth` rows of `width` counters. An
 * estimate is never less than the true count, and with probability
 * 1 - `delta` it is at most `epsilon` × `total` more.
 */
export class CountMinSketch {
  constructor(options: CountMinSketchOptions);

  /**
   * Creates a sketch from the result of `toUint8Array()`. Throws
   * `ERR_INVALID_ARG_VALUE` if `bytes` is not a serialized `CountMinSketch`.
   */
  static fromUint8Array(bytes: Uint8Array, options?: SketchFromOptions): CountMinSketch;

  /** The number of rows. */
  readonly depth: number;
  /** The seed, or `undefined` if the sketch was created with a `secret`. */
  readonly seed: number | undefined;
  /** The sum of all counts that have been added. */
  readonly total: number;
  /** How `add()` updates the counters. */
  readonly update: CountMinSketchUpdate;
  /** The number of counters in each row. */
  readonly width: number;

  /**
   * Adds `count` to the count of `key`, and returns the new estimate for
   * `key`.
   * @param count A finite number that is `0` or greater. Default: `1`.
   */
  add(key: SketchKey, count?: number): number;

  /** Resets all counts and `total` to `0`. */
  clear(): void;

  /** Returns the estimated count of `key`, never less than its true count. */
  estimate(key: SketchKey): number;

  /**
   * Adds the counts of `other`, which must have the same `width`, `depth`
   * and `seed` or `secret`, and returns the sketch.
   */
  merge(other: CountMinSketch): this;

  /** Returns a serialized copy of the sketch. */
  toUint8Array(): Uint8Array;

  readonly [Symbol.toStringTag]: 'CountMinSketch';
}

/**
 * A HyperLogLog sketch with `2 ** precision` one-byte registers, which
 * estimates the number of distinct keys with a relative standard error of
 * about 1.04 / √(`2 ** precision`).
 */
export class HyperLogLog {
  constructor(options?: HyperLogLogOptions);

  /**
   * Creates a sketch from the result of `toUint8Array()`. Throws
   * `ERR_INVALID_ARG_VALUE` if `bytes` is not a serialized `HyperLogLog`.
   */
  static fromUint8Array(bytes: Uint8Array, options?: SketchFromOptions): HyperLogLog;

  /** The base-2 logarithm of the number of registers. */
  readonly precision: number;
  /** The seed, or `undefined` if the sketch was created with a `secret`. */
  readonly seed: number | undefined;

  /** Adds `key`, and returns the sketch. */
  add(key: SketchKey): this;

  /** Removes all keys. */
  clear(): void;

  /**
   * Returns the estimated number of distinct keys that have been added.
   * Takes time proportional to `2 ** precision`.
   */
  count(): number;

  /**
   * Adds the keys of `other`, which must have the same `precision` and
   * `seed` or `secret`, and returns the sketch.
   */
  merge(other: HyperLogLog): this;

  /**
   * Returns a new sketch with a lower precision, which is the same as if every
   * key had been added to a sketch with that precision.
   * @param precision From `4` to the `precision` of the sketch.
   */
  reduce(precision: number): HyperLogLog;

  /** Returns a serialized copy of the sketch. */
  toUint8Array(): Uint8Array;

  readonly [Symbol.toStringTag]: 'HyperLogLog';
}

/**
 * A sketch of the `capacity` smallest hashes of the keys, which estimates the
 * number of distinct keys with a relative standard error of about
 * 1 / √(`capacity` - 2). Its serialized form can be cut short and still be
 * used, with a larger error.
 */
export class ProgressiveSketch {
  constructor(options?: ProgressiveSketchOptions);

  /**
   * Creates a sketch from the result of `toUint8Array()`, or from the start of
   * it with at least 2 hashes. Throws `ERR_INVALID_ARG_VALUE` if `bytes` is
   * neither.
   */
  static fromUint8Array(bytes: Uint8Array, options?: SketchFromOptions): ProgressiveSketch;

  /** The maximum number of hashes to keep. */
  readonly capacity: number;
  /** Whether no hash has been left out, which makes `count()` exact. */
  readonly exact: boolean;
  /** The seed, or `undefined` if the sketch was created with a `secret`. */
  readonly seed: number | undefined;
  /** The number of hashes that are kept. */
  readonly size: number;

  /** Adds `key`, and returns the sketch. */
  add(key: SketchKey): this;

  /** Removes all keys. */
  clear(): void;

  /**
   * Returns the number of distinct keys that have been added: an estimate,
   * unless `exact` is `true`.
   */
  count(): number;

  /**
   * Adds the keys of `other`, which must have the same `seed` or `secret`, and
   * returns the sketch. If `other` is not exact, `capacity` is reduced to that
   * of `other` if it is smaller.
   */
  merge(other: ProgressiveSketch): this;

  /**
   * Returns an estimate of the Jaccard similarity of the keys of two sketches
   * with the same `seed` or `secret`: the number of keys in both, divided by
   * the number of keys in either.
   */
  similarity(other: ProgressiveSketch): number;

  /** Returns a serialized copy of the sketch. */
  toUint8Array(): Uint8Array;

  readonly [Symbol.toStringTag]: 'ProgressiveSketch';
}

export interface TopKOptions {
  /** The maximum number of keys to store, from `1` to `2 ** 23`. */
  capacity: number;
}

/** A key of a `TopK`, whose true count is from `count - error` to `count`. */
export interface TopKItem<K> {
  key: K;
  /** The upper bound of the true count. */
  count: number;
  /** How much lower than `count` the true count can be. `0` when it is exact. */
  error: number;
}

/**
 * Finds the most frequent keys of a stream while storing at most `capacity`
 * keys. Every key whose true count is greater than `total / capacity` is stored.
 */
export class TopK<K = unknown> {
  constructor(options: TopKOptions);

  /** The maximum number of keys that are stored. */
  readonly capacity: number;
  /**
   * The greatest possible error, and the greatest possible count of a key that
   * is not stored. At most `total / capacity`.
   */
  readonly maxError: number;
  /** The number of keys that are stored. */
  readonly size: number;
  /** The sum of all counts that have been added. */
  readonly total: number;

  /**
   * Adds `count` to the count of `key`, and returns the sketch.
   * @param count A finite number that is `0` or greater. Default: `1`.
   */
  add(key: K, count?: number): this;

  /** Removes all keys and resets `total` to `0`. */
  clear(): void;

  /** Returns the item of `key`, or `undefined` when it is not stored. */
  get(key: K): TopKItem<K> | undefined;

  /**
   * Adds the counts of `other`, which must have the same `capacity`, and
   * returns the sketch.
   */
  merge(other: TopK<K>): this;

  /**
   * Returns the `n` keys with the highest counts, or all keys, from the highest
   * count to the lowest.
   */
  top(n?: number): TopKItem<K>[];

  readonly [Symbol.toStringTag]: 'TopK';
}

// Only the declarations marked `export` above are exports of the module.
export {};
