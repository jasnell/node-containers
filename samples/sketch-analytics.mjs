// Counting distinct visitors and frequent pages in fixed memory, with
// sketches.
//
// A HyperLogLog estimates how many distinct keys it has seen in a few
// kilobytes, however many there are, where a Set would hold every key. Two of
// them merge into one that counts the union, so daily counts can be combined
// into a weekly count without double-counting returning visitors. A
// CountMinSketch estimates how often each key occurs, never below the true
// count.

import assert from 'node:assert/strict';
import { CountMinSketch, HyperLogLog } from '@nodejs/structures/sketch';

// 7 days of 20,000 visitors each, half of whom come back every day.
const days = [];
for (let day = 0; day < 7; day++) {
  const visitors = new HyperLogLog(); // 16 KB at the default precision.
  for (let i = 0; i < 20_000; i++) {
    const id = i < 10_000 ? `regular-${i}` : `day${day}-${i}`;
    visitors.add(id);
  }
  days.push(visitors);
}
const week = new HyperLogLog();
for (const day of days) week.merge(day);
const actual = 10_000 + 7 * 10_000;
const estimate = week.count();
console.log(`distinct visitors this week: ~${estimate} (actually ${actual})`);
assert.ok(Math.abs(estimate - actual) / actual < 0.03);

// Page views, with errors of at most 0.1% of all views, 99% of the time.
const views = new CountMinSketch({
  epsilon: 0.001,
  delta: 0.01,
  update: 'conservative',
});
for (let i = 0; i < 100_000; i++) {
  views.add(i % 10 === 0 ? '/home' : `/item/${i % 5000}`);
}
console.log('views of /home: ~', views.estimate('/home'));
assert.ok(views.estimate('/home') >= 10_000);
assert.ok(views.estimate('/home') <= 10_000 + 0.001 * views.total);
