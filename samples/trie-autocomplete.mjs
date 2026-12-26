// Prefix searches with a Trie: autocompletion and longest-prefix lookups.
//
// keysWithPrefix() visits only the keys under a prefix, in sorted order,
// instead of testing every key with startsWith(). longestPrefixEntry() finds
// the most specific key that a string starts with, as for command aliases or
// routing tables. Once the keys stop changing, freeze() returns a FrozenTrie,
// which is smaller and faster to search.

import assert from 'node:assert/strict';
import { Trie } from '@nodejs/collections/trie';

const commands = new Trie([
  ['commit', 'Record changes'],
  ['config', 'Get and set options'],
  ['checkout', 'Switch branches'],
  ['cherry-pick', 'Apply a commit'],
  ['clone', 'Copy a repository'],
]);

// The first 3 suggestions for what has been typed so far.
function suggest(typed) {
  const suggestions = [];
  for (const key of commands.keysWithPrefix(typed)) {
    suggestions.push(key);
    if (suggestions.length === 3) break; // Stops the search early.
  }
  return suggestions;
}
console.log('ch:', suggest('ch'));
console.log('co:', suggest('co'));
assert.deepStrictEqual(suggest('co'), ['commit', 'config']);

// Pricing by the longest matching phone number prefix.
const rates = new Trie([['1', 1], ['44', 3], ['4420', 2], ['49', 4]]);
const [prefix, rate] = rates.longestPrefixEntry('442071234567');
console.log(`442071234567: prefix ${prefix}, rate ${rate}`);
assert.deepStrictEqual([prefix, rate], ['4420', 2]);
assert.strictEqual(rates.longestPrefixOf('33123'), undefined);

// A FrozenTrie can't change, and answers the same queries.
const frozen = commands.freeze();
assert.deepStrictEqual([...frozen.keysWithPrefix('c')],
                       [...commands.keysWithPrefix('c')]);
