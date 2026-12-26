// Sets of small integers with a BitSet: allocating ids, and set algebra.
//
// A BitSet takes one bit per integer up to the largest it holds, so a set of
// a million dense ids takes 125 KB, where a Set takes about 20 MB. It
// finds the next free id with nextClearBit(), and combines sets 32 members at
// a time.

import assert from 'node:assert/strict';
import { BitSet } from '@nodejs/collections/bitset';

// Allocating the lowest free id, as for file descriptors or worker slots.
const used = new BitSet();
function allocate() {
  const id = used.nextClearBit(0);
  used.add(id);
  return id;
}
const ids = [allocate(), allocate(), allocate(), allocate()];
used.delete(1); // Released.
console.log('ids:', ids, 'then', allocate());
assert.deepStrictEqual(ids, [0, 1, 2, 3]);
assert.strictEqual(used.nextClearBit(0), 4);

// Audiences of user ids: users in the beta who were active this week, and
// did not opt out.
const beta = new BitSet();
beta.addRange(0, 100_000); // Users 0 to 99,999.
const active = BitSet.from([5, 42, 99_999, 150_000, 7]);
const optedOut = BitSet.from([42]);
const audience = beta.intersection(active).differenceWith(optedOut);
console.log('audience:', [...audience]);
assert.deepStrictEqual([...audience], [5, 7, 99_999]);
assert.strictEqual(audience.isSubsetOf(beta), true);
