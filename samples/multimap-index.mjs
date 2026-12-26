// Indexes from a key to many values: MultiMap or SetMultiMap.
//
// A MultiMap keeps every value of a key, duplicates included, in the order
// they were added, like the fields of an HTTP header that appears more than
// once. A SetMultiMap keeps each value of a key once, like the members of a
// tag or the subscribers of a topic. Removing one value from a SetMultiMap
// takes constant time; from a MultiMap, it takes time in proportion to the
// number of values of the key. Both remove a key when its last value goes.

import assert from 'node:assert/strict';
import { MultiMap, SetMultiMap } from '@nodejs/collections/multimap';

// Raw header fields, in order, with a repeated name.
const headers = MultiMap.from([
  ['set-cookie', 'a=1'],
  ['content-type', 'text/html'],
  ['set-cookie', 'b=2'],
  ['set-cookie', 'a=1'],
]);
console.log('set-cookie:', headers.get('set-cookie'));
assert.deepStrictEqual(headers.get('set-cookie'), ['a=1', 'b=2', 'a=1']);
assert.strictEqual(headers.size, 4); // Values, across all keys.
assert.strictEqual(headers.keyCount, 2);

// Tags of documents, and documents of tags: no duplicates, fast removal.
const docsByTag = new SetMultiMap();
const tag = (doc, ...tags) => tags.forEach((t) => docsByTag.add(t, doc));
tag('intro.md', 'guide', 'beginner');
tag('api.md', 'reference');
tag('tuning.md', 'guide', 'advanced');
tag('intro.md', 'guide'); // Already there: no change.
assert.strictEqual(docsByTag.count('guide'), 2);

// valuesOf() iterates over the values of a key without copying them.
console.log('guides:', [...docsByTag.valuesOf('guide')]);

// Removing a document from a tag.
docsByTag.delete('beginner', 'intro.md');
assert.strictEqual(docsByTag.has('beginner'), false); // No values left.
assert.deepStrictEqual([...docsByTag.keys()],
                       ['guide', 'reference', 'advanced']);
