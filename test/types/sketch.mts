import {
  CountMinSketch,
  HyperLogLog,
  ProgressiveSketch,
  TopK,
  type CountMinSketchUpdate,
  type SketchKey,
  type TopKItem,
} from '@nodejs/collections/sketch';

const visitors = new HyperLogLog();
const precise = new HyperLogLog({ precision: 16, seed: 1 });
const hits = new CountMinSketch({ epsilon: 0.001, delta: 0.01 });
const onlyDelta = new CountMinSketch({ delta: 0.05, update: 'conservative' });
const sized = new CountMinSketch({ width: 2048, depth: 5, seed: 7 });
const sizedDefaultDepth = new CountMinSketch({ width: 2048 });

for (const ip of ['10.0.0.1', '10.0.0.2', '10.0.0.1']) {
  visitors.add(ip).add(ip);
  const now: number = hits.add(ip);
  hits.add(ip, 2.5);
  void now;
}
const distinct: number = visitors.count();
const freq: number = hits.estimate('10.0.0.1');
const keys: SketchKey[] = [1, 2n, 'three', new Float64Array([4])];
for (const key of keys) sized.add(key);

const shape: number = sized.width * sized.depth + (sized.seed ?? 0) + sized.total;
const update: CountMinSketchUpdate = onlyDelta.update;
const p: number = precise.precision + (precise.seed ?? 0);
visitors.merge(new HyperLogLog()).clear();
sized.merge(CountMinSketch.fromUint8Array(sized.toUint8Array())).clear();
const restored: HyperLogLog = HyperLogLog.fromUint8Array(visitors.toUint8Array());
const tags: ['HyperLogLog', 'CountMinSketch'] =
  [restored[Symbol.toStringTag], hits[Symbol.toStringTag]];

// @ts-expect-error: CountMinSketch options are required.
new CountMinSketch();
// @ts-expect-error: an empty options object has no size.
new CountMinSketch({});
// @ts-expect-error: width and epsilon can't be mixed.
new CountMinSketch({ width: 10, epsilon: 0.01 });
// @ts-expect-error: update is 'standard' or 'conservative'.
new CountMinSketch({ width: 10, update: 'fast' });
// @ts-expect-error: symbols aren't keys.
visitors.add(Symbol('x'));
// @ts-expect-error: total is read-only.
hits.total = 0;
// @ts-expect-error: a sketch merges its own kind.
visitors.merge(hits);

void [sizedDefaultDepth, distinct, freq, shape, update, p, tags];

const secret = new Uint8Array(16);
HyperLogLog.fromUint8Array(new HyperLogLog({ secret }).toUint8Array(),
                           { secret });
CountMinSketch.fromUint8Array(
  new CountMinSketch({ width: 8, secret }).toUint8Array(),
  { secret: Buffer.from(secret) });

const reduced: HyperLogLog = precise.reduce(12);
// @ts-expect-error: reduce() needs a precision.
precise.reduce();

const progressive = new ProgressiveSketch({ capacity: 256, seed: 1 });
progressive.add('a').add(1n).merge(new ProgressiveSketch()).clear();
const cut: ProgressiveSketch = ProgressiveSketch.fromUint8Array(
  progressive.toUint8Array().subarray(0, 1024));
const numbers: number[] =
  [cut.count(), cut.size, cut.capacity, cut.similarity(progressive)];
const isExact: boolean = cut.exact;
const tag: 'ProgressiveSketch' = cut[Symbol.toStringTag];
ProgressiveSketch.fromUint8Array(
  new ProgressiveSketch({ secret }).toUint8Array(), { secret });
// @ts-expect-error: capacity is read-only.
cut.capacity = 1;
// @ts-expect-error: a sketch merges its own kind.
cut.merge(visitors);

void [reduced, numbers, isExact, tag];

const hot = new TopK<string>({ capacity: 100 });
hot.add('a').add('b', 2.5).merge(new TopK<string>({ capacity: 100 }));
const items: TopKItem<string>[] = [...hot.top(), ...hot.top(1)];
for (const { key, count, error } of items) void [key.length, count - error];
const item: TopKItem<string> | undefined = hot.get('a');
const bounds: number[] = [hot.capacity, hot.size, hot.total, hot.maxError];
hot.clear();
// @ts-expect-error: capacity is required.
new TopK({});
// @ts-expect-error: keys are strings.
hot.add(1);
void [item, bounds];
