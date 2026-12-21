// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import containers from './range.js';

export default containers;

export const {
  FenwickTree,
  Float64SegmentTree,
  IntervalTree,
  SegmentTree,
} = containers;
