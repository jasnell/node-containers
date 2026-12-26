import {
  Float64PriorityQueue,
  IndexedPriorityQueue,
  PriorityQueue,
} from '@nodejs/collections/heap';

// PriorityQueue with natural order.
const natural = new PriorityQueue();
natural.push(3);
natural.push(1n);
natural.push('a');
const first: number | bigint | string | undefined = natural.pop();
void first;

// PriorityQueue with a comparator.
interface Task { name: string; deadline: number }
const tasks = new PriorityQueue<Task>({
  compare: (a, b) => a.deadline - b.deadline,
});
const size: number = tasks.push({ name: 'b', deadline: 20 });
tasks.push({ name: 'a', deadline: 10 });
const top: Task | undefined = tasks.peek();
const popped: string | undefined = tasks.pop()?.name;
const removed: Task = tasks.pushPop({ name: 'c', deadline: 5 });
const replaced: Task | undefined = tasks.replace({ name: 'd', deadline: 1 });
const all: Task[] = tasks.toArray();
for (const task of tasks) {
  const n: string = task.name;
  void n;
}
const it = tasks.values();
const step = it.next();
if (!step.done) {
  const t: Task = step.value;
  void t;
}
for (const task of tasks.drain()) void task.deadline;
tasks.forEach(function(value, key, queue) {
  const v: Task = value;
  const k: Task = key;
  const q: PriorityQueue<Task> = queue;
  const self: { tag: string } = this;
  void v; void k; void q; void self;
}, { tag: 'x' });
tasks.clear();
const tag: 'PriorityQueue' = tasks[Symbol.toStringTag];
void size; void top; void popped; void removed; void replaced; void all;
void tag;

const inferred = new PriorityQueue({
  compare: (a: { p: number }, b: { p: number }) => a.p - b.p,
});
inferred.push({ p: 1 });
// @ts-expect-error: the comparator fixes the item type.
inferred.push('nope');

const fromStrings = PriorityQueue.from(['b', 'a']);
const s: string | undefined = fromStrings.peek();
void s;
const fromTasks = PriorityQueue.from(all, {
  compare: (a, b) => a.name.localeCompare(b.name),
});
const ft: Task | undefined = fromTasks.pop();
void ft;

// @ts-expect-error: compare must be a function.
new PriorityQueue({ compare: 1 });

new PriorityQueue<Task>({
  compare: (a, b) => a.deadline - b.deadline,
  ties: 'fifo',
}).push({ name: 'a', deadline: 1 });
// @ts-expect-error: ties is 'unspecified' or 'fifo'.
new PriorityQueue({ ties: 'lifo' });

// Float64PriorityQueue.
const f64 = new Float64PriorityQueue({ order: 'descending' });
f64.push(1.5);
f64.push(2.5);
const max: number | undefined = f64.peek();
const copy: Float64Array = f64.toFloat64Array();
const sum = [...f64].reduce((a, b) => a + b, 0);
const drained: number[] = [...f64.drain()];
f64.forEach((value, key, queue) => {
  const q: Float64PriorityQueue = queue;
  void (value + key); void q;
});
const f2 = Float64PriorityQueue.from([3, 1, 2]);
const asc = new Float64PriorityQueue();
asc.pushPop(4);
asc.replace(5);
void max; void copy; void sum; void drained; void f2;
// @ts-expect-error: only numbers.
f64.push('1');
// @ts-expect-error: order is 'ascending' or 'descending'.
new Float64PriorityQueue({ order: 'up' });

// IndexedPriorityQueue.
const queue = new IndexedPriorityQueue<string>();
queue.set('a', 5).set('b', 3);
queue.set('a', 1);
const p: number | undefined = queue.peekPriority();
const key: string | undefined = queue.pop();
const has: boolean = queue.has('b');
const pr: number | undefined = queue.get('b');
const deleted: boolean = queue.delete('b');
for (const [k, priority] of queue) {
  const ks: string = k;
  const pn: number = priority;
  void ks; void pn;
}
for (const k of queue.keys()) void k.toUpperCase();
for (const v of queue.values()) void v.toFixed();
for (const [k, v] of queue.entries()) void [k.length, v];
for (const [k, v] of queue.drain()) void [k.length, v];
queue.forEach((priority, k, q) => {
  const n: number = priority;
  const ks: string = k;
  const qq: IndexedPriorityQueue<string> = q;
  void n; void ks; void qq;
});
queue.clear();
const fromEntries = IndexedPriorityQueue.from(
  [['x', 1], ['y', 2]] as const, { order: 'descending' });
const xk: 'x' | 'y' | undefined = fromEntries.peek();
void p; void key; void has; void pr; void deleted; void xk;
// @ts-expect-error: priorities are numbers.
queue.set('c', 'high');
// @ts-expect-error: keys are strings.
queue.set(1, 1);
