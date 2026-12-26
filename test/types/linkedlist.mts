import { LinkedList } from '@nodejs/collections/linkedlist';
import type { LinkedListHandle } from '@nodejs/collections/linkedlist';

const list = new LinkedList<string>();
const a: LinkedListHandle = list.push('a');
const b = list.push('b');
const c = list.unshift('c');
list.moveToBack(a);
list.moveToFront(c);
const arr: string[] = list.toArray();
const removed: string | undefined = list.remove(a);
const d = list.insertBefore(b, 'd');
const e = list.insertAfter(b, 'e');
list.set(d, 'D');
const got: string | undefined = list.get(d);
const has: boolean = list.has(d);
const hasAny: boolean = list.has('not a handle');
const size: number = list.size;
const first: LinkedListHandle | undefined = list.first;
const last: LinkedListHandle | undefined = list.last;
const next: LinkedListHandle | undefined = list.next(b);
const prev: LinkedListHandle | undefined = list.previous(b);
const popped: string | undefined = list.pop();
const shifted: string | undefined = list.shift();
const asNumber: number = e;

for (let h = list.first; h !== undefined; h = list.next(h)) {
  const s: string | undefined = list.get(h);
}
for (const value of list) {
  const s: string = value;
}
const handles: LinkedListHandle[] = [...list.keys()];
const values: string[] = [...list.values()];
for (const [handle, value] of list.entries()) {
  const h: LinkedListHandle = handle;
  const s: string = value;
}
list.forEach(function(value, handle, l) {
  const s: string = value;
  const h: number = handle;
  const self: LinkedList<string> = l;
  const n: number = this.count;
}, { count: 0 });
const it = list.values();
it.return?.();
const tag: 'LinkedList' = list[Symbol.toStringTag];
list.clear();

const fromList = LinkedList.from([1, 2, 3]);
const total: number = fromList.toArray().reduce((x, y) => x + y, 0);

// @ts-expect-error: a plain number is not a handle
list.get(0);
// @ts-expect-error: values are strings
list.push(1);
// @ts-expect-error: first is read-only
list.first = a;
// @ts-expect-error: the constructor takes no iterable
new LinkedList([1, 2]);
