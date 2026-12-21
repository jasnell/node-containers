/**
 * An asynchronous queue that passes values from producers to consumers, with
 * backpressure.
 * @module
 */

export interface ChannelOptions {
  /**
   * The number of values that can be buffered, an integer from `0` to
   * `2 ** 30`, or `Infinity`. With `0`, `send()` waits until a receiver takes
   * the value. With `Infinity`, `send()` never waits.
   * @default 0
   */
  capacity?: number | undefined;
}

export interface ChannelWaitOptions {
  /**
   * Stops waiting when aborted. The waiter is removed from the queue, and the
   * returned promise is rejected with the abort reason.
   */
  signal?: AbortSignal | undefined;
}

/**
 * The result of `receive()` and `tryReceive()`. `done` is `true` once the
 * channel is closed and every buffered value has been received.
 */
export type ChannelReceiveResult<T> =
  | { value: T; done: false }
  | { value: undefined; done: true };

/** An asynchronous first-in, first-out queue with a bounded buffer. */
export class Channel<T = unknown> {
  constructor(options?: ChannelOptions);

  /** The number of values that can be buffered. */
  readonly capacity: number;

  /** Whether `close()` or `destroy()` has been called. */
  readonly closed: boolean;

  /** The number of buffered values. */
  readonly size: number;

  /**
   * Closes the channel. Buffered values can still be received; waiting and
   * later senders are rejected with `ERR_INVALID_STATE`.
   */
  close(): void;

  /**
   * Closes the channel and discards the buffered values. When `error` is not
   * `undefined`, waiting and later senders and receivers are rejected with it.
   */
  destroy(error?: unknown): void;

  /**
   * Receives the next value, waiting until one is sent if the buffer is
   * empty and no sender is waiting.
   */
  receive(options?: ChannelWaitOptions): Promise<ChannelReceiveResult<T>>;

  /**
   * Sends `value`. The promise fulfills once `value` has been handed to a
   * receiver or buffered, and is rejected if the channel is closed first.
   */
  send(value: T, options?: ChannelWaitOptions): Promise<void>;

  /**
   * Receives the next value if that can be done without waiting. Returns
   * `null` when the channel is open and no value is available.
   */
  tryReceive(): ChannelReceiveResult<T> | null;

  /**
   * Sends `value` if that can be done without waiting, and returns whether
   * it was sent. Throws `ERR_INVALID_STATE` if the channel is closed.
   */
  trySend(value: T): boolean;

  /**
   * Returns an async iterator whose `next()` calls `receive()`. Breaking out
   * of a `for await` loop does not close the channel.
   */
  [Symbol.asyncIterator](): AsyncIteratorObject<T, BuiltinIteratorReturn, unknown>;

  readonly [Symbol.toStringTag]: 'Channel';
}
