import linkedlist = require('@nodejs/collections/linkedlist');

const list = linkedlist.LinkedList.from(['a', 'b']);
const h: linkedlist.LinkedListHandle = list.push('c');
list.moveToFront(h);
const values: string[] = [...list];
const removed: string | undefined = list.remove(h);
// @ts-expect-error: a plain number is not a handle
list.remove(1);
