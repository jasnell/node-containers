import ringbuffer = require('@nodejs/collections/ringbuffer');

const ring = new ringbuffer.RingBuffer<number>({ capacity: 8 });
ring.push(1);
ring.unshift(0);
const total: number = ring.toArray().reduce((a, b) => a + b, 0);

const f64 = ringbuffer.Float64RingBuffer.from([1, 2, 3]);
const copy: Float64Array = f64.toFloat64Array();

const { SlidingWindow } = ringbuffer;
const win = new SlidingWindow<string>({ capacity: 2 });
win.push('a');
for (const [i, s] of win.entries()) void [i.toFixed(), s.toUpperCase()];

// @ts-expect-error: Float64RingBuffer holds numbers
f64.set(0, 'x');

void [total, copy];
