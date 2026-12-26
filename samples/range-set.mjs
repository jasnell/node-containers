// Tracking which parts of a file have arrived with a RangeSet, and which
// addresses are blocked with a BigIntRangeSet.
//
// A RangeSet holds integers as ranges that are joined when they touch, so its
// size depends on how scattered the integers are and not on how many there are.
// gaps() returns the ranges that are missing. Ranges include their start but
// not their end.

import assert from 'node:assert/strict';
import { BigIntRangeSet, RangeSet } from '@nodejs/collections/range';

// The chunks of a download of 10,000 bytes arrive out of order, and one of
// them arrives twice.
const total = 10_000;
const received = new RangeSet();
for (const [offset, length] of [[0, 2000], [6000, 1000], [2000, 1500],
                                [6000, 1000], [7000, 500]]) {
  received.addRange(offset, offset + length);
}
console.log('received:', received);
console.log(`${received.count()} of ${total} bytes`);
assert.deepStrictEqual(received.toArray(), [[0, 3500], [6000, 7500]]);

// Ask for the rest. The end of a range in an HTTP header is included.
const missing = [...received.gaps(0, total)];
const header = `bytes=${missing.map(([start, end]) => `${start}-${end - 1}`)}`;
console.log('Range:', header);
assert.strictEqual(header, 'bytes=3500-5999,7500-9999');

for (const [start, end] of missing) received.addRange(start, end);
assert.strictEqual(received.hasRange(0, total), true);

// An IPv6 address is an integer of 128 bits, which needs a bigint.
function parse(address) {
  const [head, tail = ''] = address.split('::');
  const first = head.split(':').filter(Boolean);
  const last = tail.split(':').filter(Boolean);
  const zeros = Array(8 - first.length - last.length).fill('0');
  return [...first, ...zeros, ...last]
    .reduce((value, group) => (value << 16n) | BigInt(`0x${group}`), 0n);
}

function network(cidr) {
  const [address, prefix] = cidr.split('/');
  const start = parse(address);
  return [start, start + (1n << (128n - BigInt(prefix)))];
}

const blocked = BigIntRangeSet.from([
  network('2001:db8::/33'),
  network('2001:db8:8000::/33'), // Touches the first one.
  network('fc00::/7'),
]);
blocked.deleteRange(...network('2001:db8:1::/48')); // An exception.
console.log('blocked ranges:', blocked.size);
assert.strictEqual(blocked.size, 3);
assert.strictEqual(blocked.has(parse('2001:db8::1')), true);
assert.strictEqual(blocked.has(parse('2001:db8:1::1')), false);
assert.strictEqual(blocked.has(parse('2001:db9::1')), false);
