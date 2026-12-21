// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import containers from './ringbuffer.js';

export default containers;

export const {
  Float64RingBuffer,
  RingBuffer,
  SlidingWindow,
} = containers;
