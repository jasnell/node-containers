/**
 * Priority queues stored in an implicit 4-ary heap. `pop()` removes the item
 * that comes first in the order of the queue.
 * @module
 */

/** The order of a {@link Float64PriorityQueue} or {@link IndexedPriorityQueue}. */
export type PriorityQueueOrder = 'ascending' | 'descending';

/** The order in which a {@link PriorityQueue} removes items that compare equal. */
export type PriorityQueueTies = 'unspecified' | 'fifo';

export interface PriorityQueueOptions<T> {
  /**
   * Returns a negative number when `a` comes before `b`, a positive number
   * when `b` comes before `a`, and zero otherwise, as for
   * `Array.prototype.sort()`. With a comparator, the queue accepts any value.
   * @default the natural order of numbers, bigints and strings
   */
  compare?: ((a: T, b: T) => number) | undefined;
  /**
   * `'fifo'` to remove items that compare equal in the order in which they
   * were added, which makes most operations slower, or `'unspecified'` to
   * remove them in any order.
   * @default 'unspecified'
   */
  ties?: PriorityQueueTies | undefined;
}

export interface OrderedPriorityQueueOptions {
  /**
   * `'ascending'` to remove the smallest first, or `'descending'` to remove
   * the largest first.
   * @default 'ascending'
   */
  order?: PriorityQueueOrder | undefined;
}

/**
 * A priority queue that can hold any value, ordered by a comparator. Without
 * a `compare` option, it accepts numbers, bigints and strings, in ascending
 * natural order.
 */
export class PriorityQueue<T = number | bigint | string> {
  constructor(options?: PriorityQueueOptions<T>);

  /**
   * Creates a priority queue that holds the items of `iterable`, in time
   * proportional to the number of items.
   */
  static from<T = number | bigint | string>(
    iterable: Iterable<T>,
    options?: PriorityQueueOptions<T>,
  ): PriorityQueue<T>;

  /** The number of items. */
  readonly size: number;

  /** Removes all items. */
  clear(): void;

  /**
   * Returns an iterator that removes the first item and returns it on each
   * call to `next()`, until the queue is empty.
   */
  drain(): IteratorObject<T, BuiltinIteratorReturn, unknown>;

  /**
   * Calls `callback` for each item, in an unspecified order. Throws
   * `ERR_INVALID_STATE` if the queue is modified before it is done.
   */
  forEach<This = undefined>(
    callback: (this: This, value: T, key: T, priorityQueue: PriorityQueue<T>) => void,
    thisArg?: This,
  ): void;

  /** Returns the first item, or `undefined` when the queue is empty. */
  peek(): T | undefined;

  /** Removes the first item and returns it, or `undefined` when the queue is empty. */
  pop(): T | undefined;

  /** Adds `value`, and returns the new size. */
  push(value: T): number;

  /**
   * Adds `value` and then removes the first item, which can be `value`
   * itself. Faster than `push()` followed by `pop()`.
   */
  pushPop(value: T): T;

  /**
   * Removes the first item and then adds `value`. Returns the removed item,
   * or `undefined` when the queue was empty.
   */
  replace(value: T): T | undefined;

  /** Returns the items, in an unspecified order. */
  toArray(): T[];

  /** Returns an iterator of the items, in an unspecified order. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;

  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;

  readonly [Symbol.toStringTag]: 'PriorityQueue';
}

/**
 * A priority queue of numbers, compared directly without calling a
 * comparator. Adding a value that is not a number, or `NaN`, throws.
 */
export class Float64PriorityQueue {
  constructor(options?: OrderedPriorityQueueOptions);

  /** Creates a priority queue that holds the numbers of `iterable`. */
  static from(
    iterable: Iterable<number>,
    options?: OrderedPriorityQueueOptions,
  ): Float64PriorityQueue;

  /** The number of items. */
  readonly size: number;

  /** Removes all items. */
  clear(): void;

  /** Returns an iterator that removes the items in priority order. */
  drain(): IteratorObject<number, BuiltinIteratorReturn, unknown>;

  /**
   * Calls `callback` for each item, in an unspecified order. Throws
   * `ERR_INVALID_STATE` if the queue is modified before it is done.
   */
  forEach<This = undefined>(
    callback: (
      this: This,
      value: number,
      key: number,
      priorityQueue: Float64PriorityQueue,
    ) => void,
    thisArg?: This,
  ): void;

  /** Returns the first item, or `undefined` when the queue is empty. */
  peek(): number | undefined;

  /** Removes the first item and returns it, or `undefined` when the queue is empty. */
  pop(): number | undefined;

  /** Adds `value`, and returns the new size. */
  push(value: number): number;

  /** Adds `value` and then removes the first item, which can be `value` itself. */
  pushPop(value: number): number;

  /**
   * Removes the first item and then adds `value`. Returns the removed item,
   * or `undefined` when the queue was empty.
   */
  replace(value: number): number | undefined;

  /** Returns the items, in an unspecified order. */
  toArray(): number[];

  /** Returns a copy of the items, in an unspecified order. */
  toFloat64Array(): Float64Array;

  /** Returns an iterator of the items, in an unspecified order. */
  values(): IteratorObject<number, BuiltinIteratorReturn, unknown>;

  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<number, BuiltinIteratorReturn, unknown>;

  readonly [Symbol.toStringTag]: 'Float64PriorityQueue';
}

/**
 * A priority queue of unique keys, each with a numeric priority that can be
 * changed while the key is queued. Keys are compared with SameValueZero.
 */
export class IndexedPriorityQueue<K = unknown> {
  constructor(options?: OrderedPriorityQueueOptions);

  /**
   * Creates a queue from `[key, priority]` pairs. When a key appears more
   * than once, its last priority is used.
   */
  static from<K>(
    entries: Iterable<readonly [K, number]>,
    options?: OrderedPriorityQueueOptions,
  ): IndexedPriorityQueue<K>;

  /** The number of keys. */
  readonly size: number;

  /** Removes all keys. */
  clear(): void;

  /** Removes `key`. Returns `true` if `key` was in the queue. */
  delete(key: K): boolean;

  /**
   * Returns an iterator that removes the first key on each call to `next()`,
   * and returns it as a `[key, priority]` pair.
   */
  drain(): IteratorObject<[K, number], BuiltinIteratorReturn, unknown>;

  /** Returns an iterator of `[key, priority]` pairs, in an unspecified order. */
  entries(): IteratorObject<[K, number], BuiltinIteratorReturn, unknown>;

  /**
   * Calls `callback` for each key, in an unspecified order. Throws
   * `ERR_INVALID_STATE` if the queue is modified before it is done.
   */
  forEach<This = undefined>(
    callback: (
      this: This,
      priority: number,
      key: K,
      indexedPriorityQueue: IndexedPriorityQueue<K>,
    ) => void,
    thisArg?: This,
  ): void;

  /** Returns the priority of `key`, or `undefined` when it is not in the queue. */
  get(key: K): number | undefined;

  /** Returns whether `key` is in the queue. */
  has(key: K): boolean;

  /** Returns an iterator of the keys, in an unspecified order. */
  keys(): IteratorObject<K, BuiltinIteratorReturn, unknown>;

  /** Returns the first key, or `undefined` when the queue is empty. */
  peek(): K | undefined;

  /** Returns the priority of the first key, or `undefined` when the queue is empty. */
  peekPriority(): number | undefined;

  /** Removes the first key and returns it, or `undefined` when the queue is empty. */
  pop(): K | undefined;

  /**
   * Adds `key` with `priority`, or changes the priority of `key` when it is
   * already in the queue. `priority` is any number other than `NaN`.
   */
  set(key: K, priority: number): this;

  /** Returns an iterator of the priorities, in an unspecified order. */
  values(): IteratorObject<number, BuiltinIteratorReturn, unknown>;

  /** The same function as `entries()`. */
  [Symbol.iterator](): IteratorObject<[K, number], BuiltinIteratorReturn, unknown>;

  readonly [Symbol.toStringTag]: 'IndexedPriorityQueue';
}
