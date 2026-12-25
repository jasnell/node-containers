/**
 * Maps that hold at most a fixed number of entries, or entries up to a fixed
 * total weight, evicting entries to make room when they are full.
 */

/**
 * Why a value left the cache:
 * - `'evict'`: evicted to make room for another entry, or not stored because it
 *   weighs more than `maxWeight`.
 * - `'expire'`: the entry had expired.
 * - `'delete'`: removed with `delete()`.
 * - `'set'`: `set()` replaced the value with a different value.
 * - `'clear'`: removed with `clear()`.
 */
export type CacheEvictionReason = 'evict' | 'expire' | 'delete' | 'set' | 'clear';

/** The unit of a `ttl`. */
export type CacheTtlUnit = 'milliseconds' | 'generations';

/** The options of a cache other than its limits. */
export interface CacheBaseOptions<K, V> {
  /**
   * The number of milliseconds, or of generations, after which an entry
   * expires, from when it was last set. A number greater than `0`, and an
   * integer for generations.
   * @default Infinity
   */
  ttl?: number;
  /**
   * With `'generations'`, time passes for the cache only after each
   * `advanceEvery` changes, and when `advance()` is called.
   * @default 'milliseconds'
   */
  ttlUnit?: CacheTtlUnit;
  /**
   * The number of changes to the cache (calls to `set()`, and to `delete()` and
   * `clear()` that remove entries) after which it advances to the next
   * generation, at least `1`. Only allowed with `ttlUnit: 'generations'`. By
   * default, only `advance()` advances the cache.
   */
  advanceEvery?: number;
  /**
   * The maximum number of evicted entries to remember with a `WeakRef`, from
   * `0` to `2 ** 30`. `get()` adds such an entry to the cache again when its
   * value, an object or a function, has not been garbage collected.
   * @default 0
   */
  weakCapacity?: number;
  /**
   * Called, with `this` set to `undefined`, each time a value leaves the
   * cache, after the cache has been fully updated.
   */
  onEvict?: (this: void, value: V, key: K, reason: CacheEvictionReason) => void;
}

/** Options for a cache with a maximum number of entries. */
export interface CacheCapacityOptions<K, V> extends CacheBaseOptions<K, V> {
  /** The maximum number of entries, an integer from `1` to `2 ** 30`. */
  capacity: number;
  maxWeight?: undefined;
  weigh?: undefined;
}

/** Options for a cache with a maximum total weight. */
export interface CacheWeightOptions<K, V> extends CacheBaseOptions<K, V> {
  /**
   * The maximum number of entries, an integer from `1` to `2 ** 30`.
   * @default 2 ** 30
   */
  capacity?: number;
  /** The maximum total weight of the entries, a positive safe integer. */
  maxWeight: number;
  /**
   * Returns the weight of an entry, a non-negative safe integer. Called once
   * for each call to `set()`, before the cache is read or changed.
   */
  weigh: (this: void, value: V, key: K) => number;
}

/** Options for `new LRUCache()` and `new SieveCache()`. */
export type CacheOptions<K, V> = CacheCapacityOptions<K, V> | CacheWeightOptions<K, V>;

/** Options for `lruCache.set()` and `sieveCache.set()`. */
export interface CacheSetOptions {
  /**
   * The time after which the entry expires, in the `ttlUnit` of the cache: a
   * number greater than `0`, or `Infinity`. Defaults to the `ttl` of the cache.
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
  /** The total weight of the entries, or `0` without a `maxWeight`. */
  readonly weight: number;
  /** The maximum total weight of the entries. */
  readonly maxWeight: number | undefined;
  /** The maximum number of evicted entries that are remembered. */
  readonly weakCapacity: number;
  /** The current generation, which starts at `0`. */
  readonly generation: number;

  /**
   * Advances the generation of a cache with `ttlUnit: 'generations'`, by `1` by
   * default, and returns the new generation. Throws for other caches.
   */
  advance(count?: number): number;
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
   * expired. Marks the entry as the most recently used. Revives an evicted
   * entry that is remembered because of `weakCapacity`.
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
   * evicted first. With a `maxWeight`, entries are evicted until the new weight
   * fits, and a value that weighs more than `maxWeight` is not stored.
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
  /** The total weight of the entries, or `0` without a `maxWeight`. */
  readonly weight: number;
  /** The maximum total weight of the entries. */
  readonly maxWeight: number | undefined;
  /** The maximum number of evicted entries that are remembered. */
  readonly weakCapacity: number;
  /** The current generation, which starts at `0`. */
  readonly generation: number;

  /**
   * Advances the generation of a cache with `ttlUnit: 'generations'`, by `1` by
   * default, and returns the new generation. Throws for other caches.
   */
  advance(count?: number): number;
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
   * expired. Sets the visited bit of the entry. Revives an evicted entry that is
   * remembered because of `weakCapacity`.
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
   * entry for `key`, an entry is evicted first. With a `maxWeight`, entries are
   * evicted until the new weight fits, and a value that weighs more than
   * `maxWeight` is not stored.
   */
  set(key: K, value: V, options?: CacheSetOptions): this;
  /** Returns the values, from the oldest to the newest. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'SieveCache';
}
