/**
 * Fenwick trees, segment trees and interval trees, which answer questions
 * about ranges of values faster than looping over them.
 */

/** A built-in operation of a `Float64SegmentTree`. */
export type Float64SegmentTreeOperation = 'sum' | 'min' | 'max';

/** How the intervals of an `IntervalTree` treat their `high` bound. */
export type IntervalTreeBounds = 'closed' | 'half-open';

/** Options for `SegmentTree.from()`. */
export interface SegmentTreeFromOptions<T> {
  /**
   * Combines two values. Must be associative. Called without a `this` value.
   */
  combine: (this: void, a: T, b: T) => T;
  /** A value for which `combine(identity, x)` and `combine(x, identity)` equal `x`. */
  identity: T;
}

/** Options for `new SegmentTree()`. */
export interface SegmentTreeOptions<T> extends SegmentTreeFromOptions<T> {
  /** The number of values, from `0` to `2 ** 30`. All start as `identity`. */
  size: number;
}

/** Options for `Float64SegmentTree.from()`. */
export interface Float64SegmentTreeFromOptions {
  /**
   * The operation used to combine values.
   * @default 'sum'
   */
  operation?: Float64SegmentTreeOperation;
}

/** Options for `new Float64SegmentTree()`. */
export interface Float64SegmentTreeOptions extends Float64SegmentTreeFromOptions {
  /** The number of values, from `0` to `2 ** 30`. */
  size: number;
}

/** Options for `new IntervalTree()`. */
export interface IntervalTreeOptions {
  /**
   * `'closed'` intervals include both bounds; `'half-open'` intervals include
   * `low` but not `high`.
   * @default 'closed'
   */
  bounds?: IntervalTreeBounds;
}

/**
 * A Fenwick tree, or binary indexed tree, of finite numbers, stored in a
 * `Float64Array`. Changing a number and computing the sum of a range both
 * take O(log n) time.
 */
export class FenwickTree {
  /** @param size The number of values, from `0` to `2 ** 30`. All start at `0`. */
  constructor(size: number);

  /** Creates a Fenwick tree that holds the finite numbers of `iterable`, in O(n) time. */
  static from(iterable: Iterable<number>): FenwickTree;

  /** The number of values. */
  readonly size: number;

  /** Adds `delta` to the value at `index`, in O(log n) time. */
  add(index: number, delta: number): void;
  /** Returns `[index, value]` pairs. */
  entries(): IteratorObject<[number, number], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each value, in order of index. */
  forEach<This = undefined>(
    callback: (this: This, value: number, index: number, fenwickTree: FenwickTree) => void,
    thisArg?: This,
  ): void;
  /** Returns the exact value at `index`, in O(1) time. */
  get(index: number): number;
  /** Returns the indices. */
  keys(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /**
   * Returns the smallest `index` for which `prefixSum(index + 1) >= target`,
   * or `size` when there is none.
   */
  lowerBound(target: number): number;
  /** Returns the sum of the values at the indices from `0` up to, but not including, `end`. */
  prefixSum(end: number): number;
  /** Replaces the value at `index`, in O(log n) time. */
  set(index: number, value: number): void;
  /** Returns the sum of the values at the indices from `start` up to, but not including, `end`. */
  sum(start: number, end: number): number;
  /** Returns the values. */
  toArray(): number[];
  /** Returns a copy of the values. */
  toFloat64Array(): Float64Array;
  /**
   * Returns the smallest `index` for which `prefixSum(index + 1) > target`,
   * or `size` when there is none.
   */
  upperBound(target: number): number;
  /** Returns the values, in order of index. */
  values(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'FenwickTree';
}

/**
 * A segment tree that holds any values and combines a range of them with an
 * associative function in O(log n) time.
 */
export class SegmentTree<T> {
  constructor(options: SegmentTreeOptions<T>);

  /** Creates a segment tree that holds the values of `iterable`, in O(n) time. */
  static from<T>(iterable: Iterable<T>, options: SegmentTreeFromOptions<T>): SegmentTree<T>;

  /** The number of values. */
  readonly size: number;

  /** Returns `[index, value]` pairs. */
  entries(): IteratorObject<[number, T], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each value, in order of index. */
  forEach<This = undefined>(
    callback: (this: This, value: T, index: number, segmentTree: SegmentTree<T>) => void,
    thisArg?: This,
  ): void;
  /** Returns the value at `index`. */
  get(index: number): T;
  /** Returns the indices. */
  keys(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /**
   * Combines the values at the indices from `start` up to, but not including,
   * `end`, in order. Returns `identity` when `start` equals `end`.
   */
  query(start: number, end: number): T;
  /** Replaces the value at `index`, calling `combine` O(log n) times. */
  set(index: number, value: T): void;
  /** Returns the values. */
  toArray(): T[];
  /** Returns the values, in order of index. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'SegmentTree';
}

/**
 * A segment tree of numbers, stored in a `Float64Array`, that computes sums,
 * minimums or maximums. Values start as the identity of the operation.
 */
export class Float64SegmentTree {
  constructor(options: Float64SegmentTreeOptions);

  /** Creates a segment tree that holds the numbers of `iterable`, in O(n) time. */
  static from(iterable: Iterable<number>,
              options?: Float64SegmentTreeFromOptions): Float64SegmentTree;

  /** The number of values. */
  readonly size: number;
  /** The operation used to combine values. */
  readonly operation: Float64SegmentTreeOperation;

  /** Returns `[index, value]` pairs. */
  entries(): IteratorObject<[number, number], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each value, in order of index. */
  forEach<This = undefined>(
    callback: (this: This, value: number, index: number,
               segmentTree: Float64SegmentTree) => void,
    thisArg?: This,
  ): void;
  /** Returns the value at `index`. */
  get(index: number): number;
  /** Returns the indices. */
  keys(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /**
   * Combines the values at the indices from `start` up to, but not including,
   * `end`. Returns the identity of the operation for an empty range.
   */
  query(start: number, end: number): number;
  /**
   * Replaces the value at `index`. Throws `ERR_INVALID_ARG_TYPE` for a value
   * that is not a number and `ERR_INVALID_ARG_VALUE` for `NaN`.
   */
  set(index: number, value: number): void;
  /** Returns the values. */
  toArray(): number[];
  /** Returns a copy of the values. */
  toFloat64Array(): Float64Array;
  /** Returns the values, in order of index. */
  values(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'Float64SegmentTree';
}

/**
 * A collection of intervals of numbers, each with a value, kept in order of
 * `low`, then of `high`, then of when they were added.
 */
export class IntervalTree<V> {
  constructor(options?: IntervalTreeOptions);

  /** Creates an interval tree and adds each `[low, high, value]` entry of `iterable` to it. */
  static from<V>(iterable: Iterable<readonly [low: number, high: number, value: V]>,
                 options?: IntervalTreeOptions): IntervalTree<V>;
  static from(iterable: Iterable<readonly [low: number, high: number]>,
              options?: IntervalTreeOptions): IntervalTree<undefined>;

  /** The number of intervals. */
  readonly size: number;
  /** Whether intervals include their `high` bound. */
  readonly bounds: IntervalTreeBounds;

  /**
   * Adds the interval from `low` to `high` with `value`, in O(log n) time.
   * Throws `ERR_OUT_OF_RANGE` when `low` is greater than `high`.
   */
  add(low: number, high: number,
      ...value: undefined extends V ? [value?: V] : [value: V]): this;
  /** Removes all intervals. */
  clear(): void;
  /** Returns the intervals that contain `point`, as `[low, high, value]` entries. */
  containing(point: number):
    IteratorObject<[low: number, high: number, value: V], BuiltinIteratorReturn, unknown>;
  /**
   * Removes the first-added interval from `low` to `high` whose value is the
   * same as `value`. Returns whether an interval was removed.
   */
  delete(low: number, high: number, value?: V): boolean;
  /** Returns the `[low, high, value]` entries, in order. */
  entries(): IteratorObject<[low: number, high: number, value: V], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each interval, in order. */
  forEach<This = undefined>(
    callback: (this: This, value: V, low: number, high: number,
               intervalTree: IntervalTree<V>) => void,
    thisArg?: This,
  ): void;
  /** Returns whether the tree holds the interval from `low` to `high` with `value`. */
  has(low: number, high: number, value?: V): boolean;
  /** Returns the `[low, high]` pairs, in order. */
  keys(): IteratorObject<[low: number, high: number], BuiltinIteratorReturn, unknown>;
  /**
   * Returns the intervals that overlap the interval from `low` to `high`, as
   * `[low, high, value]` entries. Throws `ERR_OUT_OF_RANGE` when `low` is
   * greater than `high`.
   */
  overlapping(low: number, high: number):
    IteratorObject<[low: number, high: number, value: V], BuiltinIteratorReturn, unknown>;
  /** Returns the `[low, high, value]` entries, in order. */
  toArray(): [low: number, high: number, value: V][];
  /** Returns the values of the intervals, in order. */
  values(): IteratorObject<V, BuiltinIteratorReturn, unknown>;
  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[low: number, high: number, value: V], BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'IntervalTree';
}
