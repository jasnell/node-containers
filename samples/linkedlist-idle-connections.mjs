// Closing idle connections, with a LinkedList kept in order of last use.
//
// Each connection keeps the handle that push() returned. Activity moves it to
// the back with moveToBack(), and closing it removes it with remove(), both in
// constant time, so the front of the list is always the connection that has
// been idle longest. An array would need indexOf() and splice() instead.

import assert from 'node:assert/strict';
import { LinkedList } from '@nodejs/collections/linkedlist';

const byLastUse = new LinkedList();
let clock = 0;

class Connection {
  constructor(name) {
    this.name = name;
    this.lastUse = clock;
    this.handle = byLastUse.push(this);
  }

  touch() {
    this.lastUse = clock;
    byLastUse.moveToBack(this.handle);
  }

  close() {
    byLastUse.remove(this.handle);
  }
}

// Closes the connections that have been idle for at least `idle` ticks.
function closeIdle(idle) {
  const closed = [];
  for (;;) {
    const handle = byLastUse.first;
    if (handle === undefined) break;
    const connection = byLastUse.get(handle);
    if (clock - connection.lastUse < idle) break;
    connection.close();
    closed.push(connection.name);
  }
  return closed;
}

const a = new Connection('a');
clock = 1;
const b = new Connection('b');
const c = new Connection('c');
clock = 5;
a.touch();
c.close(); // The client hung up.
clock = 8;
console.log('closed:', closeIdle(5));
assert.deepStrictEqual(closeIdle(5), []);
assert.deepStrictEqual(byLastUse.toArray(), [a]);

// A handle of a removed node stays invalid, even after its slot is reused.
assert.strictEqual(byLastUse.has(b.handle), false);
new Connection('d');
assert.strictEqual(byLastUse.get(b.handle), undefined);
