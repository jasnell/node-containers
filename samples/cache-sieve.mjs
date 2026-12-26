// Choosing between LRUCache and SieveCache.
//
// An LRUCache moves an entry to the front on every hit. A SieveCache only
// marks it, which makes a hit cheaper, and when it evicts, it skips entries
// that were used since it last looked. So a burst of keys that are used once,
// such as a crawler or a batch job going through every page, pushes the
// entries that are used again and again out of an LRUCache, but mostly not
// out of a SieveCache.

import assert from 'node:assert/strict';
import { LRUCache, SieveCache } from '@nodejs/collections/cache';

function run(cache) {
  let hits = 0;
  let lookups = 0;
  const get = (key) => {
    lookups++;
    if (cache.get(key) !== undefined) hits++;
    else cache.set(key, `page ${key}`);
  };
  for (let round = 0; round < 50; round++) {
    // 50 popular pages, each requested twice per round.
    for (let i = 0; i < 100; i++) get(`hot-${i % 50}`);
    // Then a scan of 60 pages that are never requested again.
    for (let i = 0; i < 60; i++) get(`scan-${round}-${i}`);
  }
  return hits / lookups;
}

const lru = run(new LRUCache({ capacity: 100 }));
const sieve = run(new SieveCache({ capacity: 100 }));
console.log(`hit rate: LRUCache ${(lru * 100).toFixed(1)}%, ` +
            `SieveCache ${(sieve * 100).toFixed(1)}%`);
assert.ok(sieve > lru);
