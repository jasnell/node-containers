// Memoizing an asynchronous lookup with an LRUCache.
//
// Caching the promise rather than the result makes concurrent callers share
// one request. A ttl bounds how stale an entry can get, capacity bounds
// memory, and a rejected promise is removed so that the next call retries.

import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';
import { LRUCache } from '@nodejs/collections/cache';

let requests = 0;
async function fetchUser(id) {
  requests++;
  await sleep(1);
  if (id < 0) throw new Error(`no user ${id}`);
  return { id, name: `user ${id}` };
}

const evicted = [];
const cache = new LRUCache({
  capacity: 2,
  ttl: 60_000,
  onEvict(value, key, reason) {
    evicted.push(`${key}:${reason}`);
  },
});

function getUser(id) {
  let promise = cache.get(id);
  if (promise === undefined) {
    promise = fetchUser(id);
    cache.set(id, promise);
    // Don't keep failures. Check that the entry is still this promise, as it
    // may have been replaced in the meantime.
    promise.catch(() => {
      if (cache.peek(id) === promise) cache.delete(id);
    });
  }
  return promise;
}

// Three concurrent calls for user 1 make one request.
const [a, b, c] = await Promise.all([getUser(1), getUser(1), getUser(1)]);
assert.strictEqual(a, b);
assert.strictEqual(b, c);
assert.strictEqual(requests, 1);

// A failure is not cached.
await assert.rejects(getUser(-1));
await assert.rejects(getUser(-1));
assert.strictEqual(requests, 3);

// Users 2 and 3 fill the cache. get() marked user 1 as used most recently, so
// adding user 3 evicts user 2, the least recently used.
await getUser(2);
await getUser(1);
await getUser(3);
console.log('cached:', [...cache.keys()]); // Most recently used first.
console.log('evicted:', evicted);
assert.deepStrictEqual([...cache.keys()], [3, 1]);
assert.ok(evicted.includes('2:evict'));
