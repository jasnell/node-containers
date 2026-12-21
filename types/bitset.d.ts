/**
 * A set of non-negative integers stored as bits.
 * @module
 */

/**
 * A set of integers from `0` to `2 ** 32 - 1`, stored in an `Int32Array`
 * that grows as needed. It has the methods of `Set`, apart from the set
 * operations taking only another `BitSet`.
 */
export class BitSet implements Iterable<number> {
  /**
   * @param capacity The number of integers, from `0`, that the set can hold
   *   before it needs to grow, from `0` to `2 ** 32`. **Default:** `0`.
   */
  constructor(capacity?: number);

  /** Creates a bit set and adds each integer of `iterable` to it. */
  static from(iterable: Iterable<number>): BitSet;

  /** The number of members. Reading it takes constant time. */
  readonly size: number;

  /**
   * Adds `index`, an integer from `0` to `2 ** 32 - 1`, to the set. Throws
   * `ERR_OUT_OF_RANGE` for a number that is not an integer in range.
   */
  add(index: number): this;
  /** Adds the integers from `start` up to, but not including, `end`. Both are from `0` to `2 ** 32`. */
  addRange(start: number, end: number): this;
  /** Removes all members. */
  clear(): void;
  /** Removes `index` from the set. Returns `true` if `index` was in the set, and `false` for a value that cannot be a member. */
  delete(index: number): boolean;
  /** Removes the integers from `start` up to, but not including, `end`. Both are from `0` to `2 ** 32`. */
  deleteRange(start: number, end: number): this;
  /** A new set with the members of this set that are not in `other`. */
  difference(other: BitSet): BitSet;
  /** Removes the members of `other` from this set. */
  differenceWith(other: BitSet): this;
  /** `[member, member]` pairs, in ascending order, as `set.entries()` does. */
  entries(): IteratorObject<[number, number], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each member, in ascending order. `key` is the same as `value`. */
  forEach<This = undefined>(
    callback: (this: This, value: number, key: number, bitSet: BitSet) => void,
    thisArg?: This,
  ): void;
  /** Whether `index` is in the set. Returns `false` for a value that cannot be a member. */
  has(index: number): boolean;
  /** A new set with the members that are in both sets. */
  intersection(other: BitSet): BitSet;
  /** Removes the members that are not in `other` from this set. */
  intersectionWith(other: BitSet): this;
  /** `true` if the sets have no members in common. */
  isDisjointFrom(other: BitSet): boolean;
  /** `true` if every member of this set is in `other`. */
  isSubsetOf(other: BitSet): boolean;
  /** `true` if every member of `other` is in this set. */
  isSupersetOf(other: BitSet): boolean;
  /** The same function as `values()`, as for `Set`. */
  keys(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /**
   * The smallest integer that is greater than or equal to `from` (`0` or
   * greater) and is not in the set, or `-1` if there is none up to
   * `2 ** 32 - 1`.
   */
  nextClearBit(from: number): number;
  /** The smallest member that is greater than or equal to `from` (`0` or greater), or `-1` if there is none. */
  nextSetBit(from: number): number;
  /** The largest member that is less than or equal to `from` (`-1` or greater), or `-1` if there is none. */
  previousSetBit(from: number): number;
  /** A new set with the members that are in exactly one of the sets. */
  symmetricDifference(other: BitSet): BitSet;
  /** Removes the members of `other` that are in this set, and adds the ones that are not. */
  symmetricDifferenceWith(other: BitSet): this;
  /**
   * Adds `index` if it is not in the set, and removes it if it is. Returns
   * `true` if `index` is in the set afterwards. Throws as `add()` does.
   */
  toggle(index: number): boolean;
  /** A new set with the members of either set. */
  union(other: BitSet): BitSet;
  /** Adds the members of `other` to this set. */
  unionWith(other: BitSet): this;
  /** The members, in ascending order. */
  values(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'BitSet';
}
