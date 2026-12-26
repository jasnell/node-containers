// Finding conflicting bookings with an IntervalTree.
//
// Testing a new booking against every existing one takes O(n). An
// IntervalTree finds the k bookings that overlap it in O(log n + k). With
// bounds: 'half-open', a booking from 10 to 11 does not overlap one from 11
// to 12, as is usual for times.

import assert from 'node:assert/strict';
import { IntervalTree } from '@nodejs/collections/range';

const hour = (h, m = 0) => h * 60 + m;

const bookings = IntervalTree.from([
  [hour(9), hour(10), 'standup'],
  [hour(10), hour(11, 30), 'design review'],
  [hour(13), hour(14), 'lunch talk'],
], { bounds: 'half-open' });

function book(start, end, name) {
  const conflicts = [...bookings.overlapping(start, end)].map((e) => e[2]);
  if (conflicts.length > 0) return conflicts;
  bookings.add(start, end, name);
  return [];
}

console.log('11:30-12:30:', book(hour(11, 30), hour(12, 30), 'one-on-one'));
console.log('11:00-13:30:', book(hour(11), hour(13, 30), 'workshop'));
assert.deepStrictEqual(book(hour(11), hour(13, 30), 'workshop'),
                       ['design review', 'one-on-one', 'lunch talk']);

// What is on at 13:15?
const now = [...bookings.containing(hour(13, 15))].map((e) => e[2]);
console.log('at 13:15:', now);
assert.deepStrictEqual(now, ['lunch talk']);

// Cancel a booking by its bounds and value.
assert.strictEqual(bookings.delete(hour(13), hour(14), 'lunch talk'), true);
assert.deepStrictEqual(book(hour(13), hour(14), 'workshop'), []);
