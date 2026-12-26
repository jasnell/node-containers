import { LRUCache, SieveCache } from '@nodejs/collections/cache';
import type { CacheEvictionReason, CacheOptions } from '@nodejs/collections/cache';

const cache = new LRUCache<string, number>({ capacity: 2 });
cache.set('a', 1).set('b', 2);
const a: number | undefined = cache.get('a');
const p: number | undefined = cache.peek('b');
cache.set('c', 3, { ttl: 1000 });
const has: boolean = cache.has('b');
const deleted: boolean = cache.delete('c');
const pruned: number = cache.prune();
const size: number = cache.size;
const capacity: number = cache.capacity;
const tag: string = cache[Symbol.toStringTag];
void [a, p, has, deleted, pruned, size, capacity, tag];

for (const [k, v] of cache) void [k.toUpperCase(), v.toFixed()];
for (const k of cache.keys()) k.toUpperCase();
for (const v of cache.values()) v.toFixed();
const entries: [string, number][] = [...cache.entries()];
void entries;
cache.forEach(function(this: Map<string, number>, value, key, c) {
  const cc: LRUCache<string, number> = c;
  this.set(key, value);
  void cc;
}, new Map());
cache.clear();

const reasons: CacheEvictionReason[] = [];
const options: CacheOptions<string, { user: string }> = {
  capacity: 10_000,
  ttl: 60_000,
  onEvict(session, id, reason) {
    session.user.toUpperCase();
    id.toUpperCase();
    reasons.push(reason);
  },
};
const sessions = new SieveCache(options);
sessions.set('id1', { user: 'alice' });
sessions.set('id2', { user: 'bob' }, { ttl: 5_000 });
const user: string | undefined = sessions.get('id1')?.user;
sessions.forEach((v, k, c) => { const cc: SieveCache<string, { user: string }> = c; void [v.user, k, cc]; });
void user;

const weighted = new LRUCache<string, Uint8Array>({
  maxWeight: 64,
  weigh: (value, key) => value.byteLength + key.length,
  ttl: 2,
  ttlUnit: 'generations',
  advanceEvery: 100,
  weakCapacity: 10,
});
const weight: number = weighted.weight;
const maxWeight: number | undefined = weighted.maxWeight;
const generation: number = weighted.generation;
const weakCapacity: number = weighted.weakCapacity;
const advanced: number = weighted.advance() + weighted.advance(2);
new SieveCache<string, string>({
  capacity: 10, maxWeight: 64, weigh: (value) => value.length,
});
void [weight, maxWeight, generation, weakCapacity, advanced];

// @ts-expect-error: capacity or maxWeight is required
new LRUCache({});
// @ts-expect-error: maxWeight requires weigh
new LRUCache({ maxWeight: 1 });
// @ts-expect-error: weigh requires maxWeight
new LRUCache({ capacity: 1, weigh: () => 1 });
// @ts-expect-error: unknown unit
new LRUCache({ capacity: 1, ttlUnit: 'seconds' });
// @ts-expect-error: wrong value type
cache.set('d', 'four');
// @ts-expect-error: unknown eviction reason
const bad: CacheEvictionReason = 'evicted';
// @ts-expect-error: ttl must be a number
cache.set('e', 5, { ttl: '5s' });
void bad;
