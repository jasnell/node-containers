// Top-k and scheduling with priority queues.
//
// To keep the k largest of a stream of numbers, keep them in a min-heap of
// size k: pushPop() adds a number and removes the smallest in one step, so
// each number costs O(log k), and memory stays at k. A Float64PriorityQueue
// stores the numbers unboxed. For other values, a PriorityQueue takes a
// comparator, such as the earliest deadline, and drain() takes items in order.

import assert from 'node:assert/strict';
import {
  Float64PriorityQueue,
  PriorityQueue,
} from '@nodejs/collections/heap';

// The 5 slowest of 100,000 response times.
const k = 5;
const slowest = new Float64PriorityQueue(); // Ascending: smallest first.
const times = [];
let seed = 1;
for (let i = 0; i < 100_000; i++) {
  seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  const time = (seed >>> 8) / 2 ** 24 * 1000;
  times.push(time);
  if (slowest.size < k) slowest.push(time);
  else slowest.pushPop(time); // Keeps the larger numbers.
}
const top = [...slowest.toFloat64Array().sort().reverse()];
console.log('slowest:', top.map((time) => time.toFixed(2)));
assert.deepStrictEqual(top, times.sort((a, b) => b - a).slice(0, k));

// Jobs by deadline. Pushing is O(log n), and so is each step of drain().
const jobs = new PriorityQueue({ compare: (a, b) => a.deadline - b.deadline });
jobs.push({ name: 'report', deadline: 30 });
jobs.push({ name: 'backup', deadline: 10 });
jobs.push({ name: 'email', deadline: 20 });
const order = [...jobs.drain()].map((job) => job.name);
console.log('run order:', order);
assert.deepStrictEqual(order, ['backup', 'email', 'report']);
assert.strictEqual(jobs.size, 0);
