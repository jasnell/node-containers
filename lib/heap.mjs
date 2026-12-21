// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import structures from './heap.js';

export default structures;

export const {
  Float64PriorityQueue,
  IndexedPriorityQueue,
  PriorityQueue,
} = structures;
