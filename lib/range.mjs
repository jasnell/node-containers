// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import structures from './range.js';

export default structures;

export const {
  BigIntIntervalTree,
  BigIntRangeSet,
  FenwickTree,
  Float64SegmentTree,
  IntervalTree,
  RangeSet,
  SegmentTree,
} = structures;
