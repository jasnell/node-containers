// A search index with a CompressedBitSet for each word.
//
// Each word maps to the ids of the documents that contain it. Some words are in
// most documents, and others in a few of a million. A BitSet would take 125 KB
// for each of them, and a Set 20 bytes or more for each id. A CompressedBitSet
// is small for both, and combines them without going through every id.

import assert from 'node:assert/strict';
import { CompressedBitSet } from '@nodejs/collections/bitset';

const kDocuments = 1_000_000;

const index = new Map();
function add(word, ids) {
  // Ids that come in ascending order are added fast.
  const set = index.get(word) ?? new CompressedBitSet();
  for (const id of ids) set.add(id);
  index.set(word, set);
}

function* every(n, offset = 0) {
  for (let id = offset; id < kDocuments; id += n) yield id;
}

add('the', every(1)); // In every document.
add('bitmap', every(1000));
add('roaring', every(2500));
add('lion', every(5000, 1));

// Archived documents are a range, and take a few bytes.
const archived = new CompressedBitSet().addRange(0, 900_000);

function search({ all = [], any = [], not = [] }) {
  // Begin with the smallest set, so that the results stay small.
  const sets = all.map((word) => index.get(word) ?? new CompressedBitSet())
    .sort((a, b) => a.size - b.size);
  if (any.length > 0) {
    const union = new CompressedBitSet();
    for (const word of any) union.unionWith(index.get(word));
    sets.push(union);
  }
  const [first, ...rest] = sets;
  let result = first;
  for (const set of rest) result = result.intersection(set);
  for (const set of not) result = result.difference(set);
  return result;
}

const found = search({ all: ['the', 'roaring', 'bitmap'], not: [archived] });
console.log('found:', found.size, '- first:', found.nextSetBit(0));
assert.strictEqual(found.size, 20); // Every 5000th of the last 100,000.
assert.strictEqual(found.nextSetBit(0), 900_000);
assert.strictEqual(search({ any: ['roaring', 'lion'] }).size, 600);

// Which words occur together? This only counts, and creates no sets.
const together = index.get('roaring').intersectionSize(index.get('bitmap'));
console.log('documents with both words:', together);
assert.strictEqual(together, 200);
assert.ok(index.get('lion').isDisjointFrom(index.get('bitmap')));

// Store the index, in a format that other languages can read as well.
for (const [word, set] of index) {
  const bytes = set.optimize().toUint8Array();
  console.log(`${word}: ${set.size} documents in ${bytes.length} bytes`);
  assert.ok(bytes.length <= 2 * set.size + 200);
  const copy = CompressedBitSet.fromUint8Array(bytes);
  assert.ok(copy.size === set.size && copy.isSubsetOf(set));
}
