// Reusing large scratch buffers with an ObjectPool.
//
// Allocating a large typed array for each request is slow and makes work for
// the garbage collector. A pool hands out an idle buffer when it has one.
// reset() clears a buffer as it comes back, and max bounds how many idle
// buffers are kept. acquireDisposable() with `using` returns the buffer at the
// end of the block, even when the block throws.

import assert from 'node:assert/strict';
import { ObjectPool } from '@nodejs/collections/pool';

let created = 0;
const buffers = new ObjectPool({
  create() {
    created++;
    return new Float64Array(1 << 16);
  },
  reset(buffer) {
    buffer.fill(0);
  },
  max: 4,
  // Detects a buffer that is released twice, which would let two callers use
  // it at once. It costs a WeakSet lookup per call; leave it off once the
  // code is known to be right.
  checks: 'release',
});

function sumOfSquares(values) {
  using lease = buffers.acquireDisposable();
  const scratch = lease.value;
  for (let i = 0; i < values.length; i++) scratch[i] = values[i] ** 2;
  let sum = 0;
  for (let i = 0; i < values.length; i++) sum += scratch[i];
  return sum;
}

for (let i = 0; i < 1000; i++) sumOfSquares([1, 2, 3, i]);
console.log(`1000 calls, ${created} buffer created, ${buffers.size} idle`);
assert.strictEqual(created, 1);

// Without `using`, release explicitly, in a finally block.
const scratch = buffers.acquire();
try {
  scratch[0] = 42;
} finally {
  buffers.release(scratch);
}
assert.throws(() => buffers.release(scratch), { code: 'ERR_INVALID_STATE' });
// The buffer was cleared when it came back.
assert.strictEqual(buffers.acquire()[0], 0);
