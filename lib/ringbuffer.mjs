// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import collections from './ringbuffer.js';

export default collections;

export const {
  Float64RingBuffer,
  RingBuffer,
  SlidingWindow,
} = collections;
