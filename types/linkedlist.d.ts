/**
 * A doubly linked list whose nodes are named by handles.
 * @module
 */

declare const kHandleBrand: unique symbol;

/**
 * The handle of a node of a `LinkedList`: a non-negative safe integer that
 * stays valid while its node is in the list, including when the node is
 * moved. It is a plain number at runtime; the brand only stops arbitrary
 * numbers from being passed where a handle is expected.
 */
export type LinkedListHandle = number & { readonly [kHandleBrand]: true };

/** A doubly linked list that can hold any value. */
export class LinkedList<T = unknown> implements Iterable<T> {
  /** Creates an empty list. */
  constructor();

  /** Creates a list and pushes each item of `iterable` into it. */
  static from<T>(iterable: Iterable<T>): LinkedList<T>;

  /** The number of nodes. */
  readonly size: number;
  /** The handle of the node at the front, or `undefined` when the list is empty. */
  readonly first: LinkedListHandle | undefined;
  /** The handle of the node at the back, or `undefined` when the list is empty. */
  readonly last: LinkedListHandle | undefined;

  /** Removes all nodes. Their handles become invalid. */
  clear(): void;
  /** `[handle, value]` pairs, from front to back. */
  entries(): IteratorObject<[LinkedListHandle, T], BuiltinIteratorReturn, unknown>;
  /** Calls `callback` for each node, from front to back. */
  forEach<This = undefined>(
    callback: (
      this: This,
      value: T,
      handle: LinkedListHandle,
      list: LinkedList<T>,
    ) => void,
    thisArg?: This,
  ): void;
  /** The value of the node, or `undefined` when `handle` is not valid. */
  get(handle: LinkedListHandle): T | undefined;
  /** Whether `handle` names a node in the list. */
  has(handle: unknown): boolean;
  /** Inserts `value` after the node that `handle` names, and returns the handle of the new node. */
  insertAfter(handle: LinkedListHandle, value: T): LinkedListHandle;
  /** Inserts `value` before the node that `handle` names, and returns the handle of the new node. */
  insertBefore(handle: LinkedListHandle, value: T): LinkedListHandle;
  /** The handles of the nodes, from front to back. */
  keys(): IteratorObject<LinkedListHandle, BuiltinIteratorReturn, unknown>;
  /** Moves the node that `handle` names to the back. Its handle does not change. */
  moveToBack(handle: LinkedListHandle): void;
  /** Moves the node that `handle` names to the front. Its handle does not change. */
  moveToFront(handle: LinkedListHandle): void;
  /** The handle of the node after the node that `handle` names, or `undefined` when that node is at the back. */
  next(handle: LinkedListHandle): LinkedListHandle | undefined;
  /** Removes the node at the back and returns its value, or `undefined` when the list is empty. */
  pop(): T | undefined;
  /** The handle of the node before the node that `handle` names, or `undefined` when that node is at the front. */
  previous(handle: LinkedListHandle): LinkedListHandle | undefined;
  /** Adds `value` at the back, and returns the handle of the new node. */
  push(value: T): LinkedListHandle;
  /**
   * Removes the node that `handle` names and returns its value, or
   * `undefined` when `handle` is not valid.
   */
  remove(handle: LinkedListHandle): T | undefined;
  /** Replaces the value of the node that `handle` names. */
  set(handle: LinkedListHandle, value: T): void;
  /** Removes the node at the front and returns its value, or `undefined` when the list is empty. */
  shift(): T | undefined;
  /** The values, from front to back. */
  toArray(): T[];
  /** Adds `value` at the front, and returns the handle of the new node. */
  unshift(value: T): LinkedListHandle;
  /** The values, from front to back. */
  values(): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  /** The same function as `values()`. */
  [Symbol.iterator](): IteratorObject<T, BuiltinIteratorReturn, unknown>;
  readonly [Symbol.toStringTag]: 'LinkedList';
}
