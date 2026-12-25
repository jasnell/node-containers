/**
 * Collections that do not keep their values alive, and that can be iterated
 * over.
 * @module
 */

/**
 * A map that does not keep its values alive. An entry is gone once its value
 * has been garbage collected. Keys are held strongly, so a key must not refer
 * to its value.
 */
export class WeakValueMap<K = unknown, V extends WeakKey = WeakKey>
implements Iterable<[K, V]> {
  /** Creates an empty map. */
  constructor();

  /** Creates a map and sets each `[key, value]` pair of `iterable` in it. */
  static from<K, V extends WeakKey>(
    iterable: Iterable<readonly [K, V]>): WeakValueMap<K, V>;

  /** Removes all entries. */
  clear(): void;
  /**
   * Counts the entries, in time proportional to their number. The result is
   * exact until the current job ends, unless the map is changed.
   */
  count(): number;
  /** Removes `key`. Returns whether it was present. */
  delete(key: K): boolean;
  /** The `[key, value]` pairs. */
  entries(): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each entry. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: K, map: WeakValueMap<K, V>) => void,
    thisArg?: This,
  ): void;
  /** The value of `key`, or `undefined` when it is absent or has been collected. */
  get(key: K): V | undefined;
  /** Whether `key` has a value that has not been collected. */
  has(key: K): boolean;
  /** The keys. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;
  /** Sets the value of `key`: an object, a function or a symbol that is not registered. */
  set(key: K, value: V): this;
  /** The values. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'WeakValueMap';
}

/**
 * A set that does not keep its values alive, as a `WeakSet`, and that can be
 * iterated over.
 */
export class IterableWeakSet<T extends WeakKey = WeakKey> implements Iterable<T> {
  /** Creates an empty set. */
  constructor();

  /** Creates a set and adds each value of `iterable` to it. */
  static from<T extends WeakKey>(iterable: Iterable<T>): IterableWeakSet<T>;

  /** Adds an object, a function or a symbol that is not registered. */
  add(value: T): this;
  /** Removes all values. */
  clear(): void;
  /**
   * Counts the values, in time proportional to their number. The result is
   * exact until the current job ends, unless the set is changed.
   */
  count(): number;
  /** Removes `value`. Returns whether it was in the set. */
  delete(value: T): boolean;
  /** `[value, value]` pairs, as for `Set`. */
  entries(): IteratorObject<[T, T], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each value. */
  forEach<This = undefined>(
    callback: (this: This, value: T, sameValue: T, set: IterableWeakSet<T>) => void,
    thisArg?: This,
  ): void;
  /** Whether `value` is in the set. */
  has(value: T): boolean;
  /** The same function as `values()`. */
  keys(): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /** The values. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'IterableWeakSet';
}
