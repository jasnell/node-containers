import {
  BigIntIntervalTree,
  BigIntRangeSet,
  FenwickTree,
  Float64SegmentTree,
  IntervalTree,
  RangeSet,
  SegmentTree,
} from '@nodejs/collections/range';
import type { IntervalTreeOptions } from '@nodejs/collections/range';

const weights = FenwickTree.from([5, 1, 4]);
const total: number = weights.prefixSum(weights.size);
const index: number = weights.upperBound(Math.random() * total);
const lb: number = weights.lowerBound(3);
const fen = new FenwickTree(4);
fen.add(0, 2);
fen.set(1, 3);
const s: number = fen.sum(0, 2) + fen.get(1);
const f64: Float64Array = fen.toFloat64Array();
const arr: number[] = fen.toArray();
for (const v of fen) v.toFixed();
for (const [i, v] of fen.entries()) void (i + v);
for (const i of fen.keys()) i.toFixed();
fen.forEach(function(this: number[], value, i, tree) {
  const t: FenwickTree = tree;
  this.push(value + i);
  void t;
}, []);
const tag: string = fen[Symbol.toStringTag];
void [index, lb, s, f64, arr, tag];
// @ts-expect-error: FenwickTree holds numbers
FenwickTree.from(['1']);
// @ts-expect-error: size is required
new FenwickTree();

function gcd(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}
const tree = SegmentTree.from([12, 18, 27, 9], { combine: gcd, identity: 0 });
const g: number = tree.query(0, 2);
tree.set(1, 6);
const strings = new SegmentTree({ size: 3, combine: (a: string, b: string) => a + b, identity: '' });
strings.set(0, 'x');
const joined: string = strings.query(0, strings.size);
const vals: string[] = strings.toArray();
for (const [i, v] of strings.entries()) void [i.toFixed(), v.toUpperCase()];
strings.forEach((v, i, t) => { const tt: SegmentTree<string> = t; void [v, i, tt]; });
const got: string = strings.get(0);
void [g, joined, vals, got];
// @ts-expect-error: wrong value type
strings.set(1, 2);
// @ts-expect-error: combine is required
new SegmentTree({ size: 2, identity: 0 });

const mins = new Float64SegmentTree({ size: 4, operation: 'min' });
mins.set(2, -1);
const m: number = mins.query(0, 4);
const op: 'sum' | 'min' | 'max' = mins.operation;
const sums = Float64SegmentTree.from([1, 2, 3]);
const maxes = Float64SegmentTree.from([1, 2, 3], { operation: 'max' });
const copy: Float64Array = sums.toFloat64Array();
sums.forEach((v, i, t) => { const tt: Float64SegmentTree = t; void [v + i, tt]; });
for (const v of maxes.values()) v.toFixed();
void [m, op, copy, maxes.get(0), sums.toArray(), [...sums.keys()]];
// @ts-expect-error: unknown operation
new Float64SegmentTree({ size: 4, operation: 'avg' });
// @ts-expect-error: Float64SegmentTree holds numbers
mins.set(0, '1');

const opts: IntervalTreeOptions = { bounds: 'half-open' };
const bookings = new IntervalTree<string>(opts);
bookings.add(9, 11, 'Alice').add(10, 12, 'Bob');
for (const [start, end, name] of bookings.overlapping(11, 13)) {
  void [start.toFixed(), end.toFixed(), name.toUpperCase()];
}
for (const [lo, hi, name] of bookings.containing(10)) void [lo, hi, name.length];
for (const [lo, hi] of bookings.keys()) void (lo + hi);
for (const name of bookings.values()) name.toUpperCase();
for (const [lo, hi, name] of bookings) void [lo, hi, name.length];
bookings.forEach((value, low, high, t) => {
  const tt: IntervalTree<string> = t;
  void [value.length, low + high, tt];
});
const has: boolean = bookings.has(9, 11, 'Alice');
const removed: boolean = bookings.delete(9, 11, 'Alice');
const bounds: 'closed' | 'half-open' = bookings.bounds;
const entries: [number, number, string][] = bookings.toArray();
bookings.clear();
void [has, removed, bounds, entries, bookings.size];
// @ts-expect-error: value is required for IntervalTree<string>
bookings.add(1, 2);
// @ts-expect-error: unknown bounds
new IntervalTree({ bounds: 'open' });

const plain = new IntervalTree();
plain.add(1, 2);
const fromTriples = IntervalTree.from([[1, 2, 'a'], [3, 4, 'b']]);
const first: string | undefined = fromTriples.values().next().value;
const fromPairs = IntervalTree.from([[1, 2], [3, 4]], { bounds: 'closed' });
fromPairs.add(5, 6);
void [first, plain.size];

const received = RangeSet.from([[0, 10], [20, 30]]);
received.add(5).addRange(10, 12).deleteRange(0, 2);
const deleted: boolean = received.delete(3);
for (const [start, end] of received) void (start + end);
for (const [start, end] of received.gaps(0, 100)) void (start + end);
const clipped: [number, number][] = [...received.ranges(0, 100)];
const range: [number, number] | undefined = received.rangeOf(5) ?? received.first() ?? received.last();
const total2: number = received.count() + received.size;
const tests: boolean[] = [
  received.has(1), received.hasRange(1, 2), received.overlaps(1, 2),
  received.isSubsetOf(received), received.isSupersetOf(received),
  received.isDisjointFrom(received),
];
const combined: RangeSet = received.union(received).intersection(received)
  .difference(received).symmetricDifference(received);
received.forEach((start, end, set) => { const s: RangeSet = set; void [start + end, s]; });
RangeSet.from(combined).clear();
void [deleted, clipped, range, total2, tests];
// @ts-expect-error: a range has an end
received.addRange(1);
// @ts-expect-error: RangeSet holds numbers
received.add(1n);

const networks = new BigIntRangeSet();
networks.addRange(1n << 96n, 2n << 96n).add(0n);
const addresses: bigint = networks.count();
const networkCount: number = networks.size;
const firstNetwork: [bigint, bigint] | undefined = networks.first();
for (const [start, end] of networks) void (start + end);
void [addresses, networkCount, firstNetwork, networks.toArray()];
// @ts-expect-error: BigIntRangeSet holds bigints
networks.add(1);
// @ts-expect-error: sets of different types can't be combined
networks.union(received);

const traces = new BigIntIntervalTree<string>({ bounds: 'half-open' });
traces.add(1n, 2n, 'a');
for (const [start, end, name] of traces.overlapping(0n, 5n)) void [start + end, name.length];
const traceCount: number = traces.size;
void traceCount;
// @ts-expect-error: BigIntIntervalTree holds intervals of bigints
traces.add(1, 2, 'a');
