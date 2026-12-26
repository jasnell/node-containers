// Two maps in one: BiMap for a one-to-one mapping, Counter for counting.
//
// A BiMap looks up a mapping in both directions and keeps it one-to-one:
// setting a key to a value that another key has moves the value, so the two
// directions can't disagree, as two Maps kept in step by hand can. A Counter
// counts keys and finds the most common ones with a bounded heap.

import assert from 'node:assert/strict';
import { BiMap, Counter } from '@nodejs/collections/multimap';

// Session ids and the users that hold them: one session per user.
const sessions = new BiMap();
sessions.set('s1', 'ana');
sessions.set('s2', 'bo');
console.log('user of s1:', sessions.get('s1'));
console.log('session of bo:', sessions.getKey('bo'));

// Ana logs in again. Her old session goes, as she can only have one.
sessions.set('s3', 'ana');
assert.strictEqual(sessions.has('s1'), false);
assert.strictEqual(sessions.getKey('ana'), 's3');
// inverse() is a live view keyed by user.
sessions.inverse().delete('bo');
assert.deepStrictEqual([...sessions], [['s3', 'ana']]);

// The three most common words.
const text = 'the cat and the hat and the bat sat on the mat';
const words = Counter.from(text.split(' '));
console.log('most common:', words.mostCommon(3));
assert.deepStrictEqual(words.mostCommon(3),
                       [['the', 4], ['and', 2], ['cat', 1]]);
assert.strictEqual(words.total, 12);
words.add('cat', 5); // Add a count at once.
assert.deepStrictEqual(words.mostCommon(1), [['cat', 6]]);
