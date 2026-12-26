import heap = require('@nodejs/collections/heap');

const q = new heap.PriorityQueue<number>({ compare: (a, b) => b - a });
q.push(1);
q.push(2);
const n: number | undefined = q.pop();

const f = heap.Float64PriorityQueue.from([1, 2, 3], { order: 'ascending' });
const arr: Float64Array = f.toFloat64Array();

const iq = new heap.IndexedPriorityQueue<object>();
const node = {};
iq.set(node, 1);
const first: object | undefined = iq.peek();
for (const [k, v] of iq) void [k, v];

void n; void arr; void first;
// @ts-expect-error: there is no default export in CommonJS.
heap.default;
