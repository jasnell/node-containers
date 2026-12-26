import { ObjectPool, type PooledObject } from '@nodejs/collections/pool';

const buffers = new ObjectPool({
  create: () => new Float64Array(4096),
  reset: (array) => array.fill(0),
  max: 8,
});
const samples = buffers.acquire();
const view: Float64Array = samples;
void view;
const kept: boolean = buffers.release(samples);
const max: number = buffers.max;
const size: number = buffers.size;
const dropped: number = buffers.trim(2);
const all: number = buffers.trim();
buffers.clear();
const tag: 'ObjectPool' = buffers[Symbol.toStringTag];
void kept; void max; void size; void dropped; void all; void tag;

const pool = new ObjectPool({
  create: () => ({ data: [] as number[] }),
  checks: 'release',
});
{
  using pooled = pool.acquireDisposable();
  pooled.value?.data.push(1);
}
const manual: PooledObject<{ data: number[] }> = pool.acquireDisposable();
const v: { data: number[] } | undefined = manual.value;
manual[Symbol.dispose]();
const d: Disposable = manual;
void v; void d;

const plain = new ObjectPool<Map<string, number>>({ create: () => new Map() });
plain.release(plain.acquire());

// @ts-expect-error: create is required.
new ObjectPool({ max: 1 });
// @ts-expect-error: checks is 'none' or 'release'.
new ObjectPool({ create: () => ({}), checks: 'all' });
// @ts-expect-error: the pool holds Float64Arrays.
buffers.release(new Uint8Array(1));
// @ts-expect-error: a pool is not iterable.
for (const x of buffers) void x;
// @ts-expect-error: value is read-only.
manual.value = undefined;
