import {
  BinaryFuseFilter,
  BloomFilter,
  CountingBloomFilter,
  type FilterKey,
} from '@nodejs/collections/filter';

const seen = new BloomFilter({ expectedItems: 1e6, falsePositiveRate: 0.01 });
const explicit = new BloomFilter({ bits: 1024, hashes: 7, seed: 42 });
const chained: BloomFilter = seen.add('https://example.com/').add(1).add(1n)
  .add(new Uint8Array([1])).add(new DataView(new ArrayBuffer(4)))
  .add(Buffer.from('x'));
const probably: boolean = seen.has('https://example.org/');
const bits: number = explicit.bits + explicit.hashes + (explicit.seed ?? 0);
const estimate: number = seen.estimateSize();
seen.merge(new BloomFilter({ expectedItems: 1e6 }));
const bytes: Uint8Array = seen.toUint8Array();
const copy: BloomFilter = BloomFilter.fromUint8Array(bytes);
copy.clear();
const tag: 'BloomFilter' = copy[Symbol.toStringTag];

const counting = new CountingBloomFilter({ expectedItems: 100 });
const counting2 = new CountingBloomFilter({ counters: 256, hashes: 4 });
counting.add('a').add(2);
const removed: boolean = counting.delete('a');
const counters: number = counting2.counters + counting2.hashes +
  (counting2.seed ?? 0);
counting.merge(counting).clear();
CountingBloomFilter.fromUint8Array(counting.toUint8Array()).has(2n);

const keys: FilterKey[] = ['10.0.0.1', 7, 8n, new Uint16Array([1, 2])];
const blocked = BinaryFuseFilter.from(keys);
const size: number = blocked.size;
const fuse = BinaryFuseFilter.fromUint8Array(blocked.toUint8Array());
const hit: boolean = fuse.has('10.0.0.7');
BinaryFuseFilter.from(new Set(['a', 'b']), { seed: 3 });

const secret = new Uint8Array(16);
const keyed = new BloomFilter({ expectedItems: 10, secret });
BloomFilter.fromUint8Array(keyed.toUint8Array(), { secret: secret.buffer });
new CountingBloomFilter({ counters: 8, hashes: 1, secret: Buffer.alloc(16) });
BinaryFuseFilter.fromUint8Array(
  BinaryFuseFilter.from(['a'], { secret }).toUint8Array(), { secret });
// @ts-expect-error: a secret is not a string.
new BloomFilter({ expectedItems: 10, secret: 'secret' });

// @ts-expect-error: options are required.
new BloomFilter();
// @ts-expect-error: bits needs hashes.
new BloomFilter({ bits: 1024 });
// @ts-expect-error: expectedItems and bits can't be mixed.
new BloomFilter({ expectedItems: 10, bits: 1024, hashes: 3 });
// @ts-expect-error: counters, not bits.
new CountingBloomFilter({ bits: 1024, hashes: 3 });
// @ts-expect-error: objects aren't keys.
seen.add({});
// @ts-expect-error: the constructor is private.
new BinaryFuseFilter();
// @ts-expect-error: a BloomFilter can't merge a CountingBloomFilter.
seen.merge(counting);
// @ts-expect-error: size is read-only.
blocked.size = 3;
// @ts-expect-error: filters are not iterable.
for (const key of seen) void key;

void [chained, probably, bits, estimate, tag, removed, counters, size, hit];
