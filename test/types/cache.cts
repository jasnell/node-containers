import cache = require('@nodejs/collections/cache');

const lru = new cache.LRUCache<number, string>({ capacity: 3 });
lru.set(1, 'one').set(2, 'two');
const one: string | undefined = lru.get(1);

const sieve = new cache.SieveCache<string, number>({
  capacity: 2,
  onEvict: (value, key, reason) => void [value.toFixed(), key.toUpperCase(), reason],
});
sieve.set('a', 1);
for (const [k, v] of sieve) void [k.toUpperCase(), v.toFixed()];

// @ts-expect-error: wrong key type
lru.get('1');

void one;
