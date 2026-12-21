/**
 * Maps that hold at most a fixed number of entries, evicting an entry to make
 * room when they are full.
 */

/**
 * Why a value left the cache:
 * - `'evict'`: evicted to make room for a new entry.
 * - `'expire'`: the entry had expired.
 * - `'delete'`: removed with `delete()`.
 * - `'set'`: `set()` replaced the value with a different value.
 * - `'clear'`: removed with `clear()`.
 */
export type CacheEvictionReason = 'evict' | 'expire' | 'delete' | 'set' | 'clear';

/** Options for `new LRUCache()` and `new SieveCache()`. */
export interface CacheOptions<K, V> {
  /** The maximum number of entries, an integer from `1` to `2 ** 30`. */
  capacity: number;
  /**
   * The number of milliseconds after which an entry expires, from when it was
   * last set. A number greater than `0`.
   * @default Infinity
   */
  ttl?: number;
  /**
   * Called, with `this` set to `undefined`, each time a value leaves the
   * cache, after the cache has been fully updated.
   */
  onEvict?: (this: void, value: V, key: K, reason: CacheEvictionReason) => void;
}

/** Options for `lruCache.set()` and `sieveCache.set()`. */
export interface CacheSetOptions {
  /**
   * The number of milliseconds after which the entry expires, a number
   * greater than `0`, or `Infinity`. Defaults to the `ttl` of the cache.
   */
  ttl?: number;
}

/**
 * A cache that evicts the least recently used entry. `get()` and `set()`
 * count as uses; `peek()`, `has()` and iteration do not.
 */
export class LRUCache<K, V> {
  constructor(options: CacheOptions<K, V>);

  /** The number of entries, including expired entries not removed yet. */
  readonly size: number;
  /** The maximum number of entries. */
  readonly capacity: number;

  /** Removes all entries. */
  clear(): void;
  /** Removes the entry for `key`. Returns `true` when an unexpired entry was removed. */
  delete(key: K): boolean;
  /** Returns `[key, value]` pairs, from the most to the least recently used. */
  entries(): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each entry, from the most to the least recently used. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: K, cache: LRUCache<K, V>) => void,
    thisArg?: This,
  ): void;
  /**
   * Returns the value for `key`, or `undefined` when there is none or it has
   * expired. Marks the entry as the most recently used.
   */
  get(key: K): V | undefined;
  /** Returns whether there is an unexpired entry for `key`. Does not mark it as used. */
  has(key: K): boolean;
  /** Returns the keys, from the most to the least recently used. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /**
   * Returns the value for `key`, or `undefined` when there is none or it has
   * expired. Does not mark the entry as used.
   */
  peek(key: K): V | undefined;
  /** Removes all expired entries. Returns the number of entries removed. */
  prune(): number;
  /**
   * Adds or replaces an entry and marks it as the most recently used. When the
   * cache is full and has no entry for `key`, the least recently used entry is
   * evicted first.
   */
  set(key: K, value: V, options?: CacheSetOptions): this;
  /** Returns the values, from the most to the least recently used. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'LRUCache';
}

/**
 * A cache that uses the SIEVE eviction algorithm. Entries are kept in the
 * order in which they were added; `get()` and `set()` on an existing entry
 * only set its visited bit, without moving it.
 */
export class SieveCache<K, V> {
  constructor(options: CacheOptions<K, V>);

  /** The number of entries, including expired entries not removed yet. */
  readonly size: number;
  /** The maximum number of entries. */
  readonly capacity: number;

  /** Removes all entries. */
  clear(): void;
  /** Removes the entry for `key`. Returns `true` when an unexpired entry was removed. */
  delete(key: K): boolean;
  /** Returns `[key, value]` pairs, from the oldest to the newest. */
  entries(): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each entry, from the oldest to the newest. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: K, cache: SieveCache<K, V>) => void,
    thisArg?: This,
  ): void;
  /**
   * Returns the value for `key`, or `undefined` when there is none or it has
   * expired. Sets the visited bit of the entry.
   */
  get(key: K): V | undefined;
  /** Returns whether there is an unexpired entry for `key`. Does not mark it as used. */
  has(key: K): boolean;
  /** Returns the keys, from the oldest to the newest. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /**
   * Returns the value for `key`, or `undefined` when there is none or it has
   * expired. Does not mark the entry as used.
   */
  peek(key: K): V | undefined;
  /** Removes all expired entries. Returns the number of entries removed. */
  prune(): number;
  /**
   * Adds an entry as the newest, or replaces the value of an entry and sets
   * its visited bit without moving it. When the cache is full and has no
   * entry for `key`, an entry is evicted first.
   */
  set(key: K, value: V, options?: CacheSetOptions): this;
  /** Returns the values, from the oldest to the newest. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'SieveCache';
}
