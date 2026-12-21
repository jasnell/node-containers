// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import containers from './heap.js';

export default containers;

export const {
  Float64PriorityQueue,
  IndexedPriorityQueue,
  PriorityQueue,
} = containers;
