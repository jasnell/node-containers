// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import collections from './heap.js';

export default collections;

export const {
  Float64PriorityQueue,
  IndexedPriorityQueue,
  PriorityQueue,
} = collections;
