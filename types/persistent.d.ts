/**
 * Persistent (immutable) maps and sets, stored as hash array mapped tries.
 * Updates return a new version that shares structure with the original.
 * @module
 */

/**
 * An immutable map. `set()` and `delete()` return a new map and leave this
 * one unchanged. Keys are compared with SameValueZero.
 */
export class PersistentMap<K = unknown, V = unknown> {
  /**
   * @param entries `[key, value]` pairs. When a key appears more than once,
   *   the last value is kept.
   */
  constructor(entries?: Iterable<readonly [K, V]> | null);

  /** The same as `new PersistentMap(entries)`. */
  static from<K, V>(entries: Iterable<readonly [K, V]>): PersistentMap<K, V>;

  /** The number of entries. */
  readonly size: number;

  /**
   * Returns a builder that starts with the entries of this map. Changing the
   * builder doesn't change this map.
   */
  asMutable(): PersistentMapBuilder<K, V>;

  /** Returns a map without `key`, or this map if it doesn't have `key`. */
  delete(key: K): PersistentMap<K, V>;

  /** Returns an iterator of the `[key, value]` pairs. */
  entries(): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;

  /** Calls `callback` for each entry, in iteration order. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: K, map: PersistentMap<K, V>) => void,
    thisArg?: This,
  ): void;

  /** Returns the value for `key`, or `undefined`. */
  get(key: K): V | undefined;

  /** Returns whether the map has `key`. */
  has(key: K): boolean;

  /** Returns an iterator of the keys. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;

  /**
   * Returns a map in which `key` has `value`, or this map if `key` already
   * has `value`, as compared by `Object.is()`.
   */
  set(key: K, value: V): PersistentMap<K, V>;

  /** Returns an iterator of the values. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;

  /**
   * Calls `fn` with the builder returned by `asMutable()`, and returns the
   * result of its `freeze()` method, or this map if `fn` changed nothing.
   */
  withMutations(fn: (builder: PersistentMapBuilder<K, V>) => void): PersistentMap<K, V>;

  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;

  readonly [Symbol.toStringTag]: 'PersistentMap';
}

/**
 * A mutable map that builds a {@link PersistentMap}. Its `set()` and
 * `delete()` methods change the builder, as in `Map`. It can't be iterated.
 */
export class PersistentMapBuilder<K = unknown, V = unknown> {
  /**
   * Creates an empty builder. Use `persistentMap.asMutable()` to start from
   * the entries of a map.
   */
  constructor();

  /** The number of entries. */
  readonly size: number;

  /** Removes `key`, and returns whether it was in the builder. */
  delete(key: K): boolean;

  /**
   * Returns a map with the entries of the builder. The builder can still be
   * used, and changing it doesn't change the maps it returned.
   */
  freeze(): PersistentMap<K, V>;

  /** Returns the value for `key`, or `undefined`. */
  get(key: K): V | undefined;

  /** Returns whether the builder has `key`. */
  has(key: K): boolean;

  /** Sets `key` to `value`, and returns the builder. */
  set(key: K, value: V): this;

  readonly [Symbol.toStringTag]: 'PersistentMapBuilder';
}

/**
 * An immutable set. `add()` and `delete()` return a new set and leave this
 * one unchanged. Values are compared with SameValueZero.
 */
export class PersistentSet<T = unknown> {
  constructor(values?: Iterable<T> | null);

  /** The same as `new PersistentSet(values)`. */
  static from<T>(values: Iterable<T>): PersistentSet<T>;

  /** The number of values. */
  readonly size: number;

  /** Returns a set that includes `value`, or this set if it already does. */
  add(value: T): PersistentSet<T>;

  /**
   * Returns a builder that starts with the values of this set. Changing the
   * builder doesn't change this set.
   */
  asMutable(): PersistentSetBuilder<T>;

  /** Returns a set without `value`, or this set if it doesn't have `value`. */
  delete(value: T): PersistentSet<T>;

  /** Returns an iterator of `[value, value]` pairs, as in `Set`. */
  entries(): IteratorObject<[T, T], BuiltinIteratorReturn, unknown>;

  /** Calls `callback(value, value, set)` for each value, in iteration order. */
  forEach<This = undefined>(
    callback: (this: This, value: T, key: T, set: PersistentSet<T>) => void,
    thisArg?: This,
  ): void;

  /** Returns whether the set has `value`. */
  has(value: T): boolean;

  /** The same function as `values()`. */
  keys(): IteratorObject<T, BuiltinIteratorReturn, unknown>;

  /** Returns an iterator of the values. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;

  /**
   * Calls `fn` with the builder returned by `asMutable()`, and returns the
   * result of its `freeze()` method, or this set if `fn` changed nothing.
   */
  withMutations(fn: (builder: PersistentSetBuilder<T>) => void): PersistentSet<T>;

  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;

  readonly [Symbol.toStringTag]: 'PersistentSet';
}

/**
 * A mutable set that builds a {@link PersistentSet}. Its `add()` and
 * `delete()` methods change the builder, as in `Set`. It can't be iterated.
 */
export class PersistentSetBuilder<T = unknown> {
  /**
   * Creates an empty builder. Use `persistentSet.asMutable()` to start from
   * the values of a set.
   */
  constructor();

  /** The number of values. */
  readonly size: number;

  /** Adds `value`, and returns the builder. */
  add(value: T): this;

  /** Removes `value`, and returns whether it was in the builder. */
  delete(value: T): boolean;

  /**
   * Returns a set with the values of the builder. The builder can still be
   * used, and changing it doesn't change the sets it returned.
   */
  freeze(): PersistentSet<T>;

  /** Returns whether the builder has `value`. */
  has(value: T): boolean;

  readonly [Symbol.toStringTag]: 'PersistentSetBuilder';
}
