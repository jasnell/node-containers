/**
 * Persistent (immutable) maps and sets, stored as hash array mapped tries, and
 * lists, stored as trees with up to 32 children in each node.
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

/**
 * An immutable list. Methods that change the list return a new one and leave
 * this one unchanged.
 */
export class PersistentList<T = unknown> {
  constructor(items?: Iterable<T> | null);

  /** The same as `new PersistentList(items)`. */
  static from<T>(items: Iterable<T>): PersistentList<T>;

  /** The number of items. */
  readonly size: number;

  /**
   * Returns a builder that starts with the items of this list. Changing the
   * builder doesn't change this list.
   */
  asMutable(): PersistentListBuilder<T>;

  /**
   * Returns the item at `index`, or `undefined` when it is out of range. A
   * negative index counts back from the end.
   */
  at(index: number): T | undefined;

  /**
   * Returns a list with `items` added at the end. Shares the structure of both
   * lists when `items` is a `PersistentList`.
   */
  concat(items: Iterable<T>): PersistentList<T>;

  /** Returns an iterator of the `[index, item]` pairs. */
  entries(): IteratorObject<[number, T], BuiltinIteratorReturn, unknown>;

  /** Calls `callback` for each item, in order. */
  forEach<This = undefined>(
    callback: (this: This, item: T, index: number, list: PersistentList<T>) => void,
    thisArg?: This,
  ): void;

  /** Returns an iterator of the indices. */
  keys(): IteratorObject<number, BuiltinIteratorReturn, unknown>;

  /** Returns a list with `value` added at the end. */
  push(value: T): PersistentList<T>;

  /**
   * Returns a list in which the item at `index` is `value`, or this list if it
   * already is, as compared by `Object.is()`. A negative index counts back from
   * the end. Throws `ERR_OUT_OF_RANGE` when `index` is out of range.
   */
  set(index: number, value: T): PersistentList<T>;

  /**
   * Returns a list with the items from `start` up to but not including `end`.
   * The arguments are the same as for `array.slice()`.
   */
  slice(start?: number, end?: number): PersistentList<T>;

  /**
   * Returns a list in which `deleteCount` items from `start` are replaced by
   * `items`. The arguments are the same as for `array.toSpliced()`.
   */
  splice(start: number, deleteCount?: number): PersistentList<T>;
  splice(start: number, deleteCount: number, ...items: T[]): PersistentList<T>;

  /** Returns a new array of the items. */
  toArray(): T[];

  /** Returns an iterator of the items. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;

  /**
   * Calls `fn` with the builder returned by `asMutable()`, and returns the
   * result of its `freeze()` method, or this list if `fn` changed nothing.
   */
  withMutations(fn: (builder: PersistentListBuilder<T>) => void): PersistentList<T>;

  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;

  readonly [Symbol.toStringTag]: 'PersistentList';
}

/**
 * A mutable list that builds a {@link PersistentList}. It can't be iterated.
 */
export class PersistentListBuilder<T = unknown> {
  /**
   * Creates an empty builder. Use `persistentList.asMutable()` to start from
   * the items of a list.
   */
  constructor();

  /** The number of items. */
  readonly size: number;

  /**
   * Returns the item at `index`, or `undefined` when it is out of range. A
   * negative index counts back from the end.
   */
  at(index: number): T | undefined;

  /**
   * Returns a list with the items of the builder. The builder can still be
   * used, and changing it doesn't change the lists it returned.
   */
  freeze(): PersistentList<T>;

  /** Adds `value` at the end, and returns the builder. */
  push(value: T): this;

  /**
   * Replaces the item at `index`, and returns the builder. Throws
   * `ERR_OUT_OF_RANGE` when `index` is out of range.
   */
  set(index: number, value: T): this;

  /**
   * Replaces `deleteCount` items from `start` by `items`, and returns the
   * builder.
   */
  splice(start: number, deleteCount?: number): this;
  splice(start: number, deleteCount: number, ...items: T[]): this;

  readonly [Symbol.toStringTag]: 'PersistentListBuilder';
}
