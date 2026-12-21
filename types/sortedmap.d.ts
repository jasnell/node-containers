/**
 * A map and a set that keep their keys in sorted order, in B+trees.
 * @module
 */

/**
 * Compares two keys. Returns a negative number when `a` comes before `b`, a
 * positive number when `a` comes after `b`, and otherwise (including `NaN`)
 * the keys are equal.
 */
export type SortedCompare<K> = (a: K, b: K) => number;

/** Options for `new SortedMap()` and `new SortedSet()`. */
export interface SortedMapOptions<K> {
  /**
   * The comparator. Keys that compare equal are the same key. Without it,
   * keys are ordered by `<` and `>`, and every key must be a number, a string
   * or a bigint, all of the same type.
   * @default the default ordering of numbers, strings and bigints
   */
  compare?: SortedCompare<K> | undefined;
}

/**
 * Whether each bound of a range is included: `'[)'` includes `low` and
 * excludes `high`, `'[]'` includes both, `'()'` excludes both and `'(]'`
 * excludes `low` and includes `high`.
 */
export type SortedRangeBounds = '[)' | '[]' | '()' | '(]';

/** The direction in which a range is iterated. */
export type SortedRangeOrder = 'ascending' | 'descending';

/** Options for `deleteBetween()`. */
export interface SortedDeleteRangeOptions {
  /**
   * Whether each bound is included in the range.
   * @default '[)'
   */
  bounds?: SortedRangeBounds | undefined;
}

/** Options for the methods that iterate over a range, such as `keysBetween()`. */
export interface SortedRangeOptions extends SortedDeleteRangeOptions {
  /**
   * `'ascending'` or `'descending'`.
   * @default 'ascending'
   */
  order?: SortedRangeOrder | undefined;
}

/** A map that keeps its entries sorted by key. */
export class SortedMap<K = unknown, V = unknown> implements Iterable<[K, V]> {
  /**
   * When `iterable` is given, its entries are sorted and the tree is built
   * from them at once. When a key appears more than once, the first key and
   * the last value are kept.
   * @param iterable `[key, value]` entries to add.
   */
  constructor(
    iterable?: Iterable<readonly [K, V]> | null,
    options?: SortedMapOptions<K>,
  );

  /** The number of entries. */
  readonly size: number;

  /** The `[key, value]` entry at `index` in key order, or `undefined` when `index` is out of range. A negative index counts back from the largest key. */
  at(index: number): [K, V] | undefined;
  /** The entry with the smallest key that is greater than or equal to `key`, or `undefined` when there is none. */
  ceiling(key: K): [K, V] | undefined;
  /** Removes all entries. */
  clear(): void;
  /** Removes `key`. Returns `true` when `key` was in the map. */
  delete(key: K): boolean;
  /**
   * Removes the entries whose keys are in the range, and returns how many
   * were removed.
   * @param low The lower bound, or `undefined` for none.
   * @param high The upper bound, or `undefined` for none.
   */
  deleteBetween(
    low: K | undefined,
    high: K | undefined,
    options?: SortedDeleteRangeOptions,
  ): number;
  /** The `[key, value]` entries, in ascending order of key. */
  entries(): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  /**
   * The `[key, value]` entries whose keys are in the range.
   * @param low The lower bound, or `undefined` for none.
   * @param high The upper bound, or `undefined` for none.
   */
  entriesBetween(
    low: K | undefined,
    high: K | undefined,
    options?: SortedRangeOptions,
  ): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  /** The entry with the smallest key, or `undefined` when the map is empty. */
  first(): [K, V] | undefined;
  /** The entry with the largest key that is less than or equal to `key`, or `undefined` when there is none. */
  floor(key: K): [K, V] | undefined;
  /** Calls `callback` for each entry, in ascending order of key. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: K, map: SortedMap<K, V>) => void,
    thisArg?: This,
  ): void;
  /** The value of `key`, or `undefined` when `key` is not in the map. */
  get(key: K): V | undefined;
  /** Whether `key` is in the map. */
  has(key: K): boolean;
  /** The entry with the smallest key that is greater than `key`, or `undefined` when there is none. */
  higher(key: K): [K, V] | undefined;
  /** The keys, in ascending order. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /**
   * The keys in the range.
   * @param low The lower bound, or `undefined` for none.
   * @param high The upper bound, or `undefined` for none.
   */
  keysBetween(
    low: K | undefined,
    high: K | undefined,
    options?: SortedRangeOptions,
  ): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /** The entry with the largest key, or `undefined` when the map is empty. */
  last(): [K, V] | undefined;
  /** The entry with the largest key that is less than `key`, or `undefined` when there is none. */
  lower(key: K): [K, V] | undefined;
  /** The number of keys in the map that are less than `key`: its index in key order when it is in the map. */
  rank(key: K): number;
  /** Adds `key` with `value`, or replaces the value of `key` when it is already in the map. */
  set(key: K, value: V): this;
  /** The values, in ascending order of key. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /**
   * The values of the keys in the range.
   * @param low The lower bound, or `undefined` for none.
   * @param high The upper bound, or `undefined` for none.
   */
  valuesBetween(
    low: K | undefined,
    high: K | undefined,
    options?: SortedRangeOptions,
  ): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'SortedMap';
}

/**
 * A set that keeps its values sorted. Methods that return an entry of a
 * `SortedMap` return a value of a `SortedSet` instead.
 */
export class SortedSet<T = unknown> implements Iterable<T> {
  /**
   * When `iterable` is given, its values are sorted and the tree is built
   * from them at once. When a value appears more than once, the first is
   * kept.
   * @param iterable Values to add.
   */
  constructor(iterable?: Iterable<T> | null, options?: SortedMapOptions<T>);

  /** The number of values. */
  readonly size: number;

  /** Adds `value` when it is not already in the set. */
  add(value: T): this;
  /** The value at `index` in sorted order, or `undefined` when `index` is out of range. A negative index counts back from the largest value. */
  at(index: number): T | undefined;
  /** The smallest value that is greater than or equal to `value`, or `undefined` when there is none. */
  ceiling(value: T): T | undefined;
  /** Removes all values. */
  clear(): void;
  /** Removes `value`. Returns `true` when `value` was in the set. */
  delete(value: T): boolean;
  /**
   * Removes the values in the range, and returns how many were removed.
   * @param low The lower bound, or `undefined` for none.
   * @param high The upper bound, or `undefined` for none.
   */
  deleteBetween(
    low: T | undefined,
    high: T | undefined,
    options?: SortedDeleteRangeOptions,
  ): number;
  /** `[value, value]` pairs, in ascending order, as for `Set`. */
  entries(): IteratorObject<[T, T], BuiltinIteratorReturn, unknown>;
  /** The smallest value, or `undefined` when the set is empty. */
  first(): T | undefined;
  /** The largest value that is less than or equal to `value`, or `undefined` when there is none. */
  floor(value: T): T | undefined;
  /** Calls `callback` for each value, in ascending order. `key` is the same as `value`, as for `Set`. */
  forEach<This = undefined>(
    callback: (this: This, value: T, key: T, set: SortedSet<T>) => void,
    thisArg?: This,
  ): void;
  /** Whether `value` is in the set. */
  has(value: T): boolean;
  /** The smallest value that is greater than `value`, or `undefined` when there is none. */
  higher(value: T): T | undefined;
  /** The same function as `values()`, as for `Set`. */
  keys(): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /** The largest value, or `undefined` when the set is empty. */
  last(): T | undefined;
  /** The largest value that is less than `value`, or `undefined` when there is none. */
  lower(value: T): T | undefined;
  /** The number of values in the set that are less than `value`. */
  rank(value: T): number;
  /** The values, in ascending order. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /**
   * The values in the range.
   * @param low The lower bound, or `undefined` for none.
   * @param high The upper bound, or `undefined` for none.
   */
  valuesBetween(
    low: T | undefined,
    high: T | undefined,
    options?: SortedRangeOptions,
  ): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'SortedSet';
}
