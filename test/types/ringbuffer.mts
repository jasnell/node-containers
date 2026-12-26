import { Float64RingBuffer, RingBuffer, SlidingWindow } from '@nodejs/collections/ringbuffer';
import type { RingBufferOptions } from '@nodejs/collections/ringbuffer';

const queue = new RingBuffer<string>();
const n: number = queue.push('a');
queue.unshift('b');
const first: string | undefined = queue.shift();
const last: string | undefined = queue.pop();
const atEnd: string | undefined = queue.at(-1);
queue.set(0, 'c');
const has: boolean = queue.includes('c');
const removed: number = queue.trimFront(1) + queue.trimBack(1);
queue.clear();
const arr: string[] = queue.toArray();
const size: number = queue.size;
const cap: number = queue.capacity;
const tag: string = queue[Symbol.toStringTag];
void [n, first, last, atEnd, has, removed, arr, size, cap, tag];

for (const s of queue) s.toUpperCase();
for (const i of queue.keys()) i.toFixed();
for (const [i, s] of queue.entries()) { i.toFixed(); s.toUpperCase(); }
const viaIter: string[] = [...queue[Symbol.iterator]()];
void viaIter;
queue.forEach(function(this: { prefix: string }, item, index, ring) {
  const r: RingBuffer<string> = ring;
  void [this.prefix + item, index.toFixed(), r];
}, { prefix: '>' });

const opts: RingBufferOptions = { capacity: 4, overflow: 'throw' };
const bounded = new RingBuffer<number>(opts);
bounded.push(1);
const inferred = RingBuffer.from([1, 2, 3], { capacity: 2 });
const x: number | undefined = inferred.at(0);
void x;

// @ts-expect-error: wrong item type
bounded.push('x');
// @ts-expect-error: invalid overflow value
new RingBuffer({ overflow: 'grow' });

const latencies = new Float64RingBuffer({ capacity: 3 });
for (const ms of [12, 15, 11, 30]) latencies.push(ms);
const f64: Float64Array = latencies.toFloat64Array();
const sum = [...latencies].reduce((a, b) => a + b, 0);
latencies.forEach((v, i, r) => { const rr: Float64RingBuffer = r; void [v + i, rr]; });
for (const [i, v] of latencies.entries()) void (i + v);
const fromF = Float64RingBuffer.from(new Set([1, 2]));
void [f64, sum, fromF];
// @ts-expect-error: Float64RingBuffer holds numbers
latencies.push('12');
// @ts-expect-error: Float64RingBuffer holds numbers
Float64RingBuffer.from(['a']);

const recent = new SlidingWindow<string>({ capacity: 3 });
for (const line of ['a', 'b', 'c', 'd']) recent.push(line);
const newest: string | undefined = recent.at(-1);
const windowArr: string[] = recent.toArray();
const sw = SlidingWindow.from([1, 2, 3], { capacity: 2 });
for (const v of sw.values()) v.toFixed();
sw.forEach((v, i, w) => { const ww: SlidingWindow<number> = w; void [v + i, ww]; });
recent.clear();
void [newest, windowArr, recent.includes('a'), recent.capacity, sw.size];
// @ts-expect-error: capacity is required
new SlidingWindow({});
// @ts-expect-error: SlidingWindow has no shift()
recent.shift();
