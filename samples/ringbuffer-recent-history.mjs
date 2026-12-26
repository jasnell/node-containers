// Keeping the last n items: recent log lines, and a moving window of numbers.
//
// A SlidingWindow only adds at the back and drops the oldest item when it is
// full, which is the cheapest way to keep "the last n". A Float64RingBuffer
// stores numbers unboxed in a Float64Array, so a window of samples costs 8
// bytes each and no garbage collection work.

import assert from 'node:assert/strict';
import {
  Float64RingBuffer,
  SlidingWindow,
} from '@nodejs/collections/ringbuffer';

// The last 3 log lines, for an error report.
const lines = new SlidingWindow({ capacity: 3 });
for (const line of ['start', 'connect', 'query', 'timeout', 'retry']) {
  lines.push(line);
}
console.log('recent lines:', lines.toArray());
assert.deepStrictEqual(lines.toArray(), ['query', 'timeout', 'retry']);

// Request latencies: a moving average and a percentile over the last 100.
// With a capacity, pushing into a full buffer drops the oldest number (the
// default overflow is 'overwrite').
const latencies = new Float64RingBuffer({ capacity: 100 });
let total = 0;
for (let i = 0; i < 1000; i++) {
  const latency = 10 + (i % 50) + (i % 97 === 0 ? 500 : 0);
  if (latencies.size === latencies.capacity) total -= latencies.at(0);
  latencies.push(latency);
  total += latency;
}
const average = total / latencies.size;
// toFloat64Array() returns a copy, which can be sorted in place.
const sorted = latencies.toFloat64Array().sort();
const p95 = sorted[Math.ceil(0.95 * sorted.length) - 1];
console.log(`last ${latencies.size}: average ${average.toFixed(1)} ms, ` +
            `p95 ${p95} ms`);
assert.strictEqual(latencies.size, 100);
assert.strictEqual(p95, 57);
