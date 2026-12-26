import bitset = require('@nodejs/collections/bitset');

const set = new bitset.BitSet(64);
set.add(1).addRange(10, 20);
const other = bitset.BitSet.from([1, 2, 3]);
const both: number[] = [...set.intersection(other)];
// @ts-expect-error: capacity is a number
new bitset.BitSet('64');
