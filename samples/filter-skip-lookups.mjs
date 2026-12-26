// Skipping lookups of keys that are not there, with filters.
//
// A filter answers "maybe present" or "definitely absent" in a few bits per
// key. Checking it before a slow lookup, such as a disk or network read,
// avoids the lookup for almost every absent key. A BloomFilter takes keys as
// they come, and its bytes can be sent to another thread or process. When the
// keys are known up front, a BinaryFuseFilter is smaller and faster.

import assert from 'node:assert/strict';
import { BinaryFuseFilter, BloomFilter } from '@nodejs/collections/filter';

// Usernames that are taken, sized for a 1% false positive rate.
const taken = new BloomFilter({ expectedItems: 10_000 });
for (let i = 0; i < 10_000; i++) taken.add(`user${i}`);

let slowLookups = 0;
function isTaken(name) {
  if (!taken.has(name)) return false; // Definitely free: no lookup.
  slowLookups++; // Maybe taken: ask the database.
  return /^user\d+$/.test(name) && Number(name.slice(4)) < 10_000;
}

let free = 0;
for (let i = 0; i < 10_000; i++) if (!isTaken(`new${i}`)) free++;
console.log(`10,000 free names checked with ${slowLookups} slow lookups`);
assert.strictEqual(free, 10_000);
assert.ok(slowLookups < 200); // About 1% are false positives.
assert.strictEqual(isTaken('user42'), true); // Never a false negative.

// Share the filter: its bytes can go to a worker with postMessage(), or into
// a file, and come back as an equal filter.
const copy = BloomFilter.fromUint8Array(taken.toUint8Array());
assert.strictEqual(copy.has('user42'), true);

// A fixed denylist, built once.
const denied = BinaryFuseFilter.from(['10.0.0.1', '10.0.0.2', '192.0.2.7']);
assert.strictEqual(denied.has('192.0.2.7'), true);
console.log('192.0.2.8 maybe denied:', denied.has('192.0.2.8'));
