/**
 * A pool of reusable objects: `acquire()` takes an idle object or creates
 * one, and `release()` resets an object and returns it to the pool.
 * @module
 */

export interface ObjectPoolOptions<T> {
  /** Called with no arguments to create an object when the pool is empty. */
  create: () => T;
  /**
   * Called with an object that is released, when the pool keeps it. If it
   * throws, the object is not kept and the error is thrown from `release()`.
   * @default undefined
   */
  reset?: ((object: T) => void) | undefined;
  /**
   * The maximum number of idle objects the pool keeps, an integer `>= 0`.
   * @default Infinity
   */
  max?: number | undefined;
  /**
   * With `'release'`, `release()` throws for an object that is already idle
   * in the pool, and for a value that is not an object. With `'none'`,
   * nothing is checked.
   * @default 'none'
   */
  checks?: 'none' | 'release' | undefined;
}

/**
 * An object acquired with `objectPool.acquireDisposable()`, which releases
 * it to the pool when it is disposed of. The class is not exported.
 */
export interface PooledObject<T> extends Disposable {
  /** The acquired object, or `undefined` once it has been released. */
  readonly value: T | undefined;

  /**
   * Releases the object to the pool, as `objectPool.release()` does. Calling
   * it again does nothing.
   */
  [Symbol.dispose](): void;

  readonly [Symbol.toStringTag]: 'PooledObject';
}

/**
 * A pool of reusable objects. The most recently released object is acquired
 * first. A pool is not iterable.
 */
export class ObjectPool<T> {
  constructor(options: ObjectPoolOptions<T>);

  /** The maximum number of idle objects the pool keeps. */
  readonly max: number;

  /** The number of idle objects in the pool. */
  readonly size: number;

  /**
   * Removes the most recently released object from the pool and returns it,
   * or calls `create()` when the pool is empty.
   */
  acquire(): T;

  /**
   * Acquires an object as `acquire()` does, wrapped in a `PooledObject` that
   * releases it when it is disposed of.
   */
  acquireDisposable(): PooledObject<T>;

  /** Drops all idle objects. */
  clear(): void;

  /**
   * Returns `object` to the pool, calling `reset(object)` when the pool holds
   * fewer than `max` idle objects. Returns whether the pool kept the object.
   */
  release(object: T): boolean;

  /**
   * Drops up to `count` idle objects, the ones released longest ago first,
   * and returns the number dropped.
   * @param count Defaults to the number of idle objects.
   */
  trim(count?: number): number;

  readonly [Symbol.toStringTag]: 'ObjectPool';
}
