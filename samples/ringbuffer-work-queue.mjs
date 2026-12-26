// A bounded first-in, first-out work queue, with retries at the front.
//
// An array used as a queue makes shift() and unshift() take time in
// proportion to its length. A RingBuffer does both in constant time. A
// capacity with overflow: 'throw' turns "the queue is full" into an error that
// the producer can handle, instead of a queue that grows without bound.

import assert from 'node:assert/strict';
import { RingBuffer } from '@nodejs/collections/ringbuffer';

const queue = new RingBuffer({ capacity: 4, overflow: 'throw' });

function submit(job) {
  try {
    queue.push(job);
    return true;
  } catch (error) {
    // ERR_INVALID_STATE: shed the load instead of queueing more.
    assert.strictEqual(error.code, 'ERR_INVALID_STATE');
    return false;
  }
}

const accepted = ['a', 'b', 'c', 'd', 'e'].map(submit);
console.log('accepted:', accepted); // The fifth job is rejected.
assert.deepStrictEqual(accepted, [true, true, true, true, false]);

const done = [];
let attempts = 0;
while (queue.size > 0) {
  const job = queue.shift();
  // Job 'b' fails once. It is retried before the jobs that were behind it,
  // by putting it back at the front.
  if (job === 'b' && attempts++ === 0) {
    queue.unshift(job);
    continue;
  }
  done.push(job);
}
console.log('done:', done);
assert.deepStrictEqual(done, ['a', 'b', 'c', 'd']);

// Peek at both ends without removing, with at().
queue.push('x');
queue.push('y');
console.log('front:', queue.at(0), 'back:', queue.at(-1));
assert.strictEqual(queue.at(0), 'x');
assert.strictEqual(queue.at(-1), 'y');
