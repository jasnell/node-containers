// Using any keys with structures that are indexed by integers, by numbering the
// keys with a KeyIndex.
//
// A KeyIndex gives each distinct key the next integer, starting from 0. As the
// integers have no gaps, typed arrays and a BitSet can hold what belongs to each
// key, without a hash table for each of them.

import assert from 'node:assert/strict';
import { BitSet } from '@nodejs/collections/bitset';
import { KeyIndex } from '@nodejs/collections/multimap';

// Group by region: the number of requests and the sum of their durations.
const requests = [
  ['us-east', 12], ['eu-west', 30], ['us-east', 18], ['ap-south', 45],
  ['eu-west', 10],
];
const regions = new KeyIndex();
const column = Uint32Array.from(requests, ([region]) => regions.add(region));
const counts = new Uint32Array(regions.size);
const sums = new Float64Array(regions.size);
for (let row = 0; row < column.length; row++) {
  counts[column[row]]++;
  sums[column[row]] += requests[row][1];
}
for (const [region, i] of regions) {
  console.log(`${region}: ${counts[i]} requests, mean ${sums[i] / counts[i]} ms`);
}
// The column is encoded with a dictionary: an integer for each row, and each
// region once.
assert.deepStrictEqual([...column], [0, 1, 0, 2, 1]);
assert.deepStrictEqual([...regions.keys()], ['us-east', 'eu-west', 'ap-south']);
assert.strictEqual(sums[regions.indexOf('eu-west')], 40);

// Which modules does the app load, directly or not?
const imports = [
  ['app', 'http'], ['app', 'db'], ['http', 'stream'], ['db', 'stream'],
  ['stream', 'events'], ['repl', 'vm'],
];
const modules = new KeyIndex();
const edges = [];
for (const [from, to] of imports) {
  const source = modules.add(from);
  (edges[source] ??= []).push(modules.add(to));
}
const loaded = new BitSet(modules.size);
const queue = [modules.indexOf('app')];
while (queue.length > 0) {
  const module = queue.pop();
  if (loaded.has(module)) continue;
  loaded.add(module);
  queue.push(...edges[module] ?? []);
}
const names = [...loaded].map((module) => modules.keyOf(module));
console.log('loaded:', names);
assert.deepStrictEqual(names, ['app', 'http', 'db', 'stream', 'events']);
