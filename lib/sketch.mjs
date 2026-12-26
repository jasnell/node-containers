// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import collections from './sketch.js';

export default collections;

export const {
  CountMinSketch,
  HyperLogLog,
  ProgressiveSketch,
  TopK,
} = collections;
