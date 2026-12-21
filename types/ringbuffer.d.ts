/**
 * Double-ended queues stored in a circular buffer, and bounded windows of the
 * most recent items.
 */

/** Options for `new RingBuffer()` and `new Float64RingBuffer()`. */
export interface RingBufferOptions {
  /**
   * The maximum number of items, an integer from `1` to `2 ** 30`.
   * `Infinity` means that the buffer grows as needed.
   * @default Infinity
   */
  capacity?: number;
  /**
   * What happens when an item is added to a buffer that holds `capacity`
   * items: `'overwrite'` removes the item at the other end, `'throw'` throws
   * `ERR_INVALID_STATE`.
   * @default 'overwrite'
   */
  overflow?: 'overwrite' | 'throw';
}

/** Options for `new SlidingWindow()`. */
export interface SlidingWindowOptions {
  /** The maximum number of items, an integer from `1` to `2 ** 30`. */
  capacity: number;
}

/**
 * A double-ended queue that can hold any value. Adding or removing an item at
 * either end, and reading or writing an item by index, take constant time.
 */
export class RingBuffer<T> {
  constructor(options?: RingBufferOptions);

  /** Creates a ring buffer and pushes each item of `iterable` into it. */
  static from<T>(iterable: Iterable<T>, options?: RingBufferOptions): RingBuffer<T>;

  /** The number of items. */
  readonly size: number;
  /** The maximum number of items, or `Infinity`. */
  readonly capacity: number;

  /**
   * Returns the item at `index`, or `undefined` when it is out of range.
   * A negative index counts back from the back of the buffer.
   */
  at(index: number): T | undefined;
  /** Removes all items. */
  clear(): void;
  /** Returns `[index, item]` pairs, from front to back. */
  entries(): IteratorObject<[number, T], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each item, from front to back. */
  forEach<This = undefined>(
    callback: (this: This, item: T, index: number, ringBuffer: RingBuffer<T>) => void,
    thisArg?: This,
  ): void;
  /** Returns whether the buffer holds `value`, compared with SameValueZero. */
  includes(value: T): boolean;
  /** Returns the indices of the items. */
  keys(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /**
   * Removes the item at the back and returns it, or `undefined` when the
   * buffer is empty.
   */
  pop(): T | undefined;
  /** Adds `value` at the back. Returns the new size. */
  push(value: T): number;
  /**
   * Replaces the item at `index`. A negative index counts back from the back.
   * Throws `ERR_OUT_OF_RANGE` when `index` is out of range.
   */
  set(index: number, value: T): void;
  /**
   * Removes the item at the front and returns it, or `undefined` when the
   * buffer is empty.
   */
  shift(): T | undefined;
  /** Returns the items, from front to back. */
  toArray(): T[];
  /** Removes up to `count` items from the back. Returns the number removed. */
  trimBack(count: number): number;
  /** Removes up to `count` items from the front. Returns the number removed. */
  trimFront(count: number): number;
  /** Adds `value` at the front. Returns the new size. */
  unshift(value: T): number;
  /** Returns the items, from front to back. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'RingBuffer';
}

/**
 * A ring buffer of numbers, stored in a `Float64Array`. `push()`, `unshift()`
 * and `set()` throw `ERR_INVALID_ARG_TYPE` for a value that is not a number.
 */
export class Float64RingBuffer {
  constructor(options?: RingBufferOptions);

  /** Creates a ring buffer and pushes each number of `iterable` into it. */
  static from(iterable: Iterable<number>, options?: RingBufferOptions): Float64RingBuffer;

  /** The number of items. */
  readonly size: number;
  /** The maximum number of items, or `Infinity`. */
  readonly capacity: number;

  /**
   * Returns the item at `index`, or `undefined` when it is out of range.
   * A negative index counts back from the back of the buffer.
   */
  at(index: number): number | undefined;
  /** Removes all items. */
  clear(): void;
  /** Returns `[index, item]` pairs, from front to back. */
  entries(): IteratorObject<[number, number], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each item, from front to back. */
  forEach<This = undefined>(
    callback: (this: This, item: number, index: number,
               ringBuffer: Float64RingBuffer) => void,
    thisArg?: This,
  ): void;
  /** Returns whether the buffer holds `value`, compared with SameValueZero. */
  includes(value: number): boolean;
  /** Returns the indices of the items. */
  keys(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /**
   * Removes the item at the back and returns it, or `undefined` when the
   * buffer is empty.
   */
  pop(): number | undefined;
  /** Adds `value` at the back. Returns the new size. */
  push(value: number): number;
  /**
   * Replaces the item at `index`. A negative index counts back from the back.
   * Throws `ERR_OUT_OF_RANGE` when `index` is out of range.
   */
  set(index: number, value: number): void;
  /**
   * Removes the item at the front and returns it, or `undefined` when the
   * buffer is empty.
   */
  shift(): number | undefined;
  /** Returns the items, from front to back. */
  toArray(): number[];
  /** Returns a copy of the items, from front to back. */
  toFloat64Array(): Float64Array;
  /** Removes up to `count` items from the back. Returns the number removed. */
  trimBack(count: number): number;
  /** Removes up to `count` items from the front. Returns the number removed. */
  trimFront(count: number): number;
  /** Adds `value` at the front. Returns the new size. */
  unshift(value: number): number;
  /** Returns the items, from front to back. */
  values(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'Float64RingBuffer';
}

/**
 * The most recent items pushed, up to a fixed capacity. Pushing an item into
 * a full window removes the oldest item. Index `0` is the oldest item.
 */
export class SlidingWindow<T> {
  constructor(options: SlidingWindowOptions);

  /**
   * Creates a window and pushes each item of `iterable` into it, so that it
   * holds the last `capacity` items.
   */
  static from<T>(iterable: Iterable<T>, options: SlidingWindowOptions): SlidingWindow<T>;

  /** The number of items. */
  readonly size: number;
  /** The maximum number of items. */
  readonly capacity: number;

  /**
   * Returns the item at `index`, or `undefined` when it is out of range.
   * A negative index counts back from the newest item.
   */
  at(index: number): T | undefined;
  /** Removes all items. */
  clear(): void;
  /** Returns `[index, item]` pairs, from oldest to newest. */
  entries(): IteratorObject<[number, T], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each item, from oldest to newest. */
  forEach<This = undefined>(
    callback: (this: This, item: T, index: number, slidingWindow: SlidingWindow<T>) => void,
    thisArg?: This,
  ): void;
  /** Returns whether the window holds `value`, compared with SameValueZero. */
  includes(value: T): boolean;
  /** Returns the indices of the items. */
  keys(): IteratorObject<number, BuiltinIteratorReturn, unknown>;
  /**
   * Adds `value` as the newest item. When the window is full, the oldest item
   * is removed. Returns the new size.
   */
  push(value: T): number;
  /** Returns the items, from oldest to newest. */
  toArray(): T[];
  /** Returns the items, from oldest to newest. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'SlidingWindow';
}
