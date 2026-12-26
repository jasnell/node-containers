// Events kept in time order with a SortedMap.
//
// With timestamps as keys, a SortedMap finds the events in a time range, the
// latest event at or before a time, and how many events came before a time,
// each in O(log n), and removes a whole range of old events at once.

import assert from 'node:assert/strict';
import { SortedMap } from '@nodejs/collections/sortedmap';

const readings = new SortedMap();
// A temperature every 10 seconds for an hour, out of order, as they arrive
// from several sensors. Keys are milliseconds.
for (let i = 359; i >= 0; i--) {
  readings.set(i * 10_000, 20 + Math.round(5 * Math.sin(i / 30)));
}

const minute = 60_000;
// The readings from minute 5 up to, but not including, minute 6.
const window = [...readings.valuesBetween(5 * minute, 6 * minute)];
console.log('minute 5:', window);
assert.strictEqual(window.length, 6);

// The latest reading at or before 12:34 (754 seconds).
const [time, value] = readings.floor(754_000);
console.log(`at 754 s, the latest reading is from ${time / 1000} s: ${value}`);
assert.strictEqual(time, 750_000);

// How many readings came before the half hour, without counting them.
assert.strictEqual(readings.rank(30 * minute), 180);

// The newest 3, in descending order.
const descending = { order: 'descending' };
const newest = [...readings.keysBetween(undefined, undefined, descending)]
  .slice(0, 3);
console.log('newest:', newest.map((t) => t / 1000));

// Keep only the last 10 minutes.
const removed = readings.deleteBetween(undefined, 50 * minute);
console.log(`removed ${removed}, kept ${readings.size}`);
assert.strictEqual(readings.size, 60);
assert.strictEqual(readings.first()[0], 50 * minute);
