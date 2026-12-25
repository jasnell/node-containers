/**
 * Multimaps, bidirectional maps, counters and key indexes: five variations on
 * `Map`.
 * @module
 */

/**
 * A map from each key to a list of values. The values of a key are kept in
 * the order they were added, and a key can have the same value more than
 * once.
 */
export class MultiMap<K = unknown, V = unknown> implements Iterable<[K, V]> {
  /** Creates an empty multimap. */
  constructor();

  /** Creates a multimap and adds each `[key, value]` pair of `iterable` to it. */
  static from<K, V>(iterable: Iterable<readonly [K, V]>): MultiMap<K, V>;

  /** The number of `[key, value]` pairs. */
  readonly size: number;
  /** The number of distinct keys. */
  readonly keyCount: number;

  /** Adds `value` after the values that `key` already has. */
  add(key: K, value: V): this;
  /** Removes all keys and values. */
  clear(): void;
  /** The number of values of `key`. */
  count(key: K): number;
  /** Removes `key` and all its values. Returns whether anything was removed. */
  delete(key: K): boolean;
  /**
   * Removes the first (oldest) occurrence of `value` from the values of
   * `key`, and removes `key` when it has no values left. Returns whether
   * anything was removed.
   */
  delete(key: K, value: V): boolean;
  /** The `[key, value]` pairs, grouped by key. */
  entries(): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each `[key, value]` pair. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: K, multiMap: MultiMap<K, V>) => void,
    thisArg?: This,
  ): void;
  /** A new array of the values of `key`, in the order they were added. It is empty when `key` has no values. */
  get(key: K): V[];
  /** Whether `key` has any values. */
  has(key: K): boolean;
  /** Whether `value` is one of the values of `key`. */
  has(key: K, value: V): boolean;
  /** The distinct keys. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /** The values, grouped by key. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /**
   * The values of `key`, in the order they were added, without copying them.
   * The iterator is live, and ends when `key` is removed.
   */
  valuesOf(key: K): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'MultiMap';
}

/**
 * A map from each key to a set of values. The values of a key are kept in
 * the order they were added, and a key has each value at most once.
 */
export class SetMultiMap<K = unknown, V = unknown> implements Iterable<[K, V]> {
  /** Creates an empty multimap. */
  constructor();

  /** Creates a multimap and adds each `[key, value]` pair of `iterable` to it. */
  static from<K, V>(iterable: Iterable<readonly [K, V]>): SetMultiMap<K, V>;

  /** The number of `[key, value]` pairs. */
  readonly size: number;
  /** The number of distinct keys. */
  readonly keyCount: number;

  /** Adds `value` to the values of `key`, unless `key` already has it. */
  add(key: K, value: V): this;
  /** Removes all keys and values. */
  clear(): void;
  /** The number of values of `key`. */
  count(key: K): number;
  /** Removes `key` and all its values. Returns whether anything was removed. */
  delete(key: K): boolean;
  /**
   * Removes `value` from the values of `key`, and removes `key` when it has
   * no values left. Returns whether anything was removed.
   */
  delete(key: K, value: V): boolean;
  /** The `[key, value]` pairs, grouped by key. */
  entries(): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each `[key, value]` pair. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: K, setMultiMap: SetMultiMap<K, V>) => void,
    thisArg?: This,
  ): void;
  /** A new `Set` of the values of `key`, in the order they were added. It is empty when `key` has no values. */
  get(key: K): Set<V>;
  /** Whether `key` has any values. */
  has(key: K): boolean;
  /** Whether `value` is one of the values of `key`. */
  has(key: K, value: V): boolean;
  /** The distinct keys. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /** The values, grouped by key. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /**
   * The values of `key`, in the order they were added, without copying them.
   * The iterator is live, and ends when `key` is removed.
   */
  valuesOf(key: K): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'SetMultiMap';
}

/**
 * A one-to-one map: each key has one value, each value has one key, and both
 * can be looked up in constant time.
 */
export class BiMap<K = unknown, V = unknown> implements Iterable<[K, V]> {
  /** Creates an empty bidirectional map. */
  constructor();

  /** Creates a bidirectional map and sets each `[key, value]` pair of `iterable` in it. */
  static from<K, V>(iterable: Iterable<readonly [K, V]>): BiMap<K, V>;

  /** The number of pairs. */
  readonly size: number;

  /** Removes all pairs. */
  clear(): void;
  /** Removes `key` and its value. Returns whether `key` was present. */
  delete(key: K): boolean;
  /** Removes `value` and its key. Returns whether `value` was present. */
  deleteValue(value: V): boolean;
  /** The `[key, value]` pairs. */
  entries(): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each pair. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: K, biMap: BiMap<K, V>) => void,
    thisArg?: This,
  ): void;
  /** The value of `key`, or `undefined`. */
  get(key: K): V | undefined;
  /** The key of `value`, or `undefined`. */
  getKey(value: V): K | undefined;
  /** Whether `key` is present. */
  has(key: K): boolean;
  /** Whether `value` is present. */
  hasValue(value: V): boolean;
  /**
   * A view of the map with keys and values swapped, which shares the storage
   * of this map. `biMap.inverse().inverse()` returns `biMap`.
   */
  inverse(): BiMap<V, K>;
  /** The keys. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /**
   * Pairs `key` with `value`. The pairings that `key` and `value` had, if
   * any, are removed, so the size can decrease.
   */
  set(key: K, value: V): this;
  /** The values. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'BiMap';
}

/**
 * A multiset that counts how many times each key was added. Only keys with
 * a count above zero are present.
 */
export class Counter<K = unknown> implements Iterable<[K, number]> {
  /** Creates an empty counter. */
  constructor();

  /** Creates a counter and adds each item of `iterable` to it once. */
  static from<K>(iterable: Iterable<K>): Counter<K>;

  /** The number of distinct keys. */
  readonly size: number;
  /** The sum of the counts of all keys. */
  readonly total: number;

  /**
   * Adds `count` to the count of `key`, and returns the new count. Adding `0`
   * does not add `key`.
   * @param count An integer `>= 0`. **Default:** `1`.
   */
  add(key: K, count?: number): number;
  /** Removes all keys. */
  clear(): void;
  /** The count of `key`, or `0` when it is absent. */
  count(key: K): number;
  /**
   * Without `count`, removes `key`. With `count`, subtracts `count` from the
   * count of `key`, and removes `key` when its count reaches `0`. Returns
   * whether `key` was present.
   * @param count An integer `>= 0`.
   */
  delete(key: K, count?: number): boolean;
  /** The `[key, count]` pairs. */
  entries(): IteratorObject<[K, number], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each key. */
  forEach<This = undefined>(
    callback: (this: This, count: number, key: K, counter: Counter<K>) => void,
    thisArg?: This,
  ): void;
  /** Whether `key` is present. */
  has(key: K): boolean;
  /** The keys. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /**
   * Up to `n` `[key, count]` pairs with the highest counts, from the highest
   * count to the lowest. Keys with the same count are in iteration order.
   * @param n An integer `>= 0`. **Default:** the number of keys.
   */
  mostCommon(n?: number): Array<[K, number]>;
  /** The counts. */
  values(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, number], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'Counter';
}

/**
 * Gives each distinct key an integer: `0` to the first one, `1` to the second,
 * and so on. Keys can't be removed, so the integers never change and leave no
 * gaps.
 */
export class KeyIndex<K = unknown> implements Iterable<[K, number]> {
  /** Creates an empty index. */
  constructor();

  /** Creates an index and adds each item of `iterable` to it. */
  static from<K>(iterable: Iterable<K>): KeyIndex<K>;

  /** The number of keys, which is also the index that the next new key gets. */
  readonly size: number;

  /** Adds `key`, unless it is present, and returns its index. */
  add(key: K): number;
  /** The `[key, index]` pairs, in order of index. */
  entries(): IteratorObject<[K, number], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each key, in order of index. */
  forEach<This = undefined>(
    callback: (this: This, index: number, key: K, keyIndex: KeyIndex<K>) => void,
    thisArg?: This,
  ): void;
  /** Whether `key` is present. */
  has(key: K): boolean;
  /** The index of `key`, or `-1` when it is absent. */
  indexOf(key: K): number;
  /** The key with an index, or `undefined` when there is none. */
  keyOf(index: number): K | undefined;
  /** The keys, in order of index. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /** The indices, in ascending order. */
  values(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, number], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'KeyIndex';
}
