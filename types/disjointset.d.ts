/**
 * Disjoint-set forests (union-find), which partition their elements into
 * sets that do not overlap.
 * @module
 */

/**
 * A disjoint set of the integers from `0` to `size - 1`, stored in an
 * `Int32Array`. Methods that take an element throw for a value that is not
 * an integer from `0` to `size - 1`.
 */
export class DisjointSet {
  /**
   * @param size The number of elements, from `0` to `2 ** 30`. Each element
   *   starts in a set of its own.
   * @default 0
   */
  constructor(size?: number);

  /** The number of sets. */
  readonly count: number;

  /** The number of elements. */
  readonly size: number;

  /** Adds an element in a set of its own, and returns it (the previous `size`). */
  add(): number;

  /** Returns `true` if `a` and `b` are in the same set. */
  connected(a: number, b: number): boolean;

  /**
   * Returns the representative of the set that contains `x`. It can change
   * when the set is merged with another set.
   */
  find(x: number): number;

  /**
   * Returns an iterator of an array of elements for each set, from a
   * snapshot taken when it is called. Sets are ordered by their smallest
   * element, and elements are in ascending order.
   */
  groups(): IteratorObject<number[], BuiltinIteratorReturn, unknown>;

  /** Returns the number of elements in the set that contains `x`. */
  sizeOf(x: number): number;

  /**
   * Merges the set that contains `a` with the set that contains `b`. Returns
   * `false` if they were already in the same set.
   */
  union(a: number, b: number): boolean;

  readonly [Symbol.toStringTag]: 'DisjointSet';
}

/**
 * A disjoint set of any values. Keys are compared with SameValueZero, as in
 * `Map`.
 */
export class KeyedDisjointSet<K = unknown> {
  /** @param iterable Keys to add, each in a set of its own. */
  constructor(iterable?: Iterable<K> | null);

  /** The number of sets. */
  readonly count: number;

  /** The number of keys. */
  readonly size: number;

  /** Adds `key` in a set of its own, unless it has already been added. */
  add(key: K): this;

  /** Returns `true` if `a` and `b` have been added and are in the same set. */
  connected(a: K, b: K): boolean;

  /**
   * Returns the representative key of the set that contains `key`, or
   * `undefined` if `key` has not been added.
   */
  find(key: K): K | undefined;

  /**
   * Returns an iterator of an array of keys for each set, from a snapshot
   * taken when it is called, ordered by the key of each set added first.
   */
  groups(): IteratorObject<K[], BuiltinIteratorReturn, unknown>;

  /** Returns whether `key` has been added. */
  has(key: K): boolean;

  /** Returns a live iterator of the keys, in insertion order. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;

  /**
   * Returns the number of keys in the set that contains `key`, or `0` if
   * `key` has not been added.
   */
  sizeOf(key: K): number;

  /**
   * Merges the set that contains `a` with the set that contains `b`, adding
   * keys that have not been added. Returns `false` if they were already in
   * the same set.
   */
  union(a: K, b: K): boolean;

  /** The same function as `keys()`. */
  [Symbol.iterator](): IteratorObject<K, BuiltinIteratorReturn, unknown>;

  readonly [Symbol.toStringTag]: 'KeyedDisjointSet';
}
