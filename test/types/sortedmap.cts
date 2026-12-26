import sortedmap = require('@nodejs/collections/sortedmap');

const map = new sortedmap.SortedMap<number, string>([[1, 'a'], [2, 'b']]);
map.set(3, 'c');
const e: [number, string] | undefined = map.floor(2);
for (const k of map.keysBetween(1, 3, { bounds: '[]', order: 'descending' })) {
  const n: number = k;
}

const set = new sortedmap.SortedSet([3, 1, 2]);
const smallest: number | undefined = set.first();
const values: number[] = [...set];
// @ts-expect-error: values are numbers
set.add('4');
