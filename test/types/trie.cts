import trie = require('@nodejs/collections/trie');

const t = new trie.Trie<number>([['a', 1]]);
t.set('ab', 2);
const frozen: trie.FrozenTrie<number> = t.freeze();
const best: string | undefined = frozen.longestPrefixOf('abc');

const words = trie.FrozenTrie.from([['x', 'y']]);
const y: string | undefined = words.get('x');

const routes = new trie.PatternTrie<string>(undefined, { syntax: 'path' });
routes.set('/users/:id', 'show');
const captures: string[] = [];
const value: string | undefined = routes.match('/users/1', captures);
const params = routes.lookup('/users/1')?.params;

for (const [k, v] of t) void [k.length, v.toFixed()];

// @ts-expect-error: a separator is a string.
new trie.PatternTrie(undefined, { separator: 47 });

void [best, y, value, params];
