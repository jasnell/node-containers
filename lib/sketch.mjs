// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import structures from './sketch.js';

export default structures;

export const {
  CountMinSketch,
  HyperLogLog,
  ProgressiveSketch,
  TopK,
} = structures;
