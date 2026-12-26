import pool = require('@nodejs/collections/pool');

const p = new pool.ObjectPool<Buffer>({
  create: () => Buffer.alloc(1024),
  reset: (b) => { b.fill(0); },
  max: 4,
  checks: 'none',
});
const buf: Buffer = p.acquire();
p.release(buf);
{
  using pooled: pool.PooledObject<Buffer> = p.acquireDisposable();
  void pooled.value;
}
// @ts-expect-error: PooledObject is not exported as a value.
void pool.PooledObject;
