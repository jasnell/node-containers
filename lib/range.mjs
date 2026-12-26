// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import collections from './range.js';

export default collections;

export const {
  BigIntIntervalTree,
  BigIntRangeSet,
  FenwickTree,
  Float64SegmentTree,
  IntervalTree,
  RangeSet,
  SegmentTree,
} = collections;
