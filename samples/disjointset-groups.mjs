// Grouping things that are connected, directly or through others.
//
// Accounts that share an email address belong to the same person, even when
// two of them share no address directly. A KeyedDisjointSet merges groups in
// nearly constant time per union, instead of merging arrays of members. A
// DisjointSet does the same over the integers 0 to n - 1, with less memory,
// here to count the islands of a map.

import assert from 'node:assert/strict';
import { DisjointSet, KeyedDisjointSet } from '@nodejs/collections/disjointset';

const accounts = [
  ['ana', 'ana@work.example', 'ana@home.example'],
  ['ana.b', 'ana@home.example'],
  ['annie', 'annie@mail.example', 'ana@work.example'],
  ['bo', 'bo@mail.example'],
];
const people = new KeyedDisjointSet();
for (const [account, ...emails] of accounts) {
  for (const email of emails) people.union(account, email);
}
const groups = [...people.groups()]
  .map((group) => group.filter((key) => !key.includes('@')));
console.log('people:', groups);
assert.strictEqual(people.connected('ana.b', 'annie'), true);
assert.deepStrictEqual(groups, [['ana', 'ana.b', 'annie'], ['bo']]);

// Islands: land cells that touch horizontally or vertically.
const map = [
  '##..#',
  '#...#',
  '..#..',
  '.....',
  '##.##',
];
const width = map[0].length;
const cells = new DisjointSet(width * map.length);
let water = 0;
for (let y = 0; y < map.length; y++) {
  for (let x = 0; x < width; x++) {
    if (map[y][x] !== '#') {
      water++;
      continue;
    }
    const cell = y * width + x;
    if (x > 0 && map[y][x - 1] === '#') cells.union(cell, cell - 1);
    if (y > 0 && map[y - 1][x] === '#') cells.union(cell, cell - width);
  }
}
// Every cell starts as its own set, so the water cells are sets too.
const islands = cells.count - water;
console.log('islands:', islands);
assert.strictEqual(islands, 5);
