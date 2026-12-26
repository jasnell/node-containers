import range = require('@nodejs/collections/range');

const fen = range.FenwickTree.from([1, 2, 3]);
const total: number = fen.prefixSum(fen.size);

const seg = new range.SegmentTree({ size: 4, combine: Math.max, identity: -Infinity });
seg.set(0, 5);
const max: number = seg.query(0, 4);

const f64 = new range.Float64SegmentTree({ size: 2 });
const op: 'sum' | 'min' | 'max' = f64.operation;

const intervals = range.IntervalTree.from([[0, 10, { id: 1 }]]);
for (const [lo, hi, v] of intervals.overlapping(5, 6)) void [lo, hi, v.id];

// @ts-expect-error: index must be a number
fen.get('0');

void [total, max, op];
