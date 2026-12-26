// Range queries over values that change, with segment trees.
//
// A Float64SegmentTree answers "the minimum (or maximum, or sum) from index a
// to index b" in O(log n), and updates one value in O(log n). A SegmentTree
// does the same for any associative combine function, here to find both the
// lowest and the highest price, and when it happened, in one query.

import assert from 'node:assert/strict';
import { Float64SegmentTree, SegmentTree } from '@nodejs/collections/range';

// One price per minute of a day.
const prices = Array.from({ length: 1440 },
                          (_, minute) => 100 + 10 * Math.sin(minute / 60));

const low = Float64SegmentTree.from(prices, { operation: 'min' });
// query(start, end) covers start up to, but not including, end.
console.log('lowest price from 9:00 to 17:00:',
            low.query(9 * 60, 17 * 60).toFixed(2));

// A correction arrives for 12:00.
low.set(12 * 60, 42);
assert.strictEqual(low.query(9 * 60, 17 * 60), 42);

// The lowest and highest price and their minutes, combined in one pass.
const none = { min: Infinity, minAt: -1, max: -Infinity, maxAt: -1 };
const range = SegmentTree.from(
  prices.map((price, minute) => ({
    min: price, minAt: minute, max: price, maxAt: minute,
  })),
  {
    identity: none,
    combine(a, b) {
      return {
        min: Math.min(a.min, b.min),
        minAt: b.min < a.min ? b.minAt : a.minAt,
        max: Math.max(a.max, b.max),
        maxAt: b.max > a.max ? b.maxAt : a.maxAt,
      };
    },
  });
const { min, minAt, max, maxAt } = range.query(0, 6 * 60);
console.log(`00:00-06:00: low ${min.toFixed(2)} at minute ${minAt}, ` +
            `high ${max.toFixed(2)} at minute ${maxAt}`);
assert.strictEqual(maxAt, 94);
