import filter = require('@nodejs/collections/filter');

const bloom = new filter.BloomFilter({ expectedItems: 10 });
bloom.add('a');
const a: boolean = bloom.has('a');

const counting = new filter.CountingBloomFilter({ counters: 64, hashes: 3 });
counting.add(1);
const deleted: boolean = counting.delete(1);

const fuse = filter.BinaryFuseFilter.from(['x', 'y']);
const copy: filter.BinaryFuseFilter =
  filter.BinaryFuseFilter.fromUint8Array(fuse.toUint8Array());
const key: filter.FilterKey = 1n;

// @ts-expect-error: falsePositiveRate is a number.
new filter.BloomFilter({ expectedItems: 10, falsePositiveRate: '1%' });

void [a, deleted, copy.has(key)];
