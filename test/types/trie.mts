import {
  FrozenTrie,
  PatternTrie,
  Trie,
  type PatternToken,
  type PatternTrieLookupResult,
  type SyntaxFunction,
} from '@nodejs/collections/trie';

// Trie
const routes = new Trie<string>();
routes.set('/api', 'api').set('/api/users', 'users');
const fromEntries = new Trie([['a', 1], ['b', 2]] as const);
const n: 1 | 2 | undefined = fromEntries.get('a');
const untyped = new Trie();
untyped.set('x', { anything: true });
new Trie(null);

const longest: [string, string] | undefined =
  routes.longestPrefixEntry('/api/users/42');
const prefix: string | undefined = routes.longestPrefixOf('/api/x');
const hasKey: boolean = routes.has('/api') && routes.hasPrefix('/a');
const deleted: boolean = routes.delete('/static');
const size: number = routes.size;
const keys: string[] = [...routes.keysWithPrefix('/api')];
for (const [key, value] of routes) {
  const k: string = key;
  const v: string = value;
  void [k, v];
}
for (const value of routes.valuesWithPrefix('/')) {
  const v: string = value;
  void v;
}
for (const [k, v] of routes.entriesWithPrefix('/api')) void [k.length, v.length];
const it = routes.keys();
const step: IteratorResult<string, undefined> = it.next();
const same: typeof it = it[Symbol.iterator]();
const tag: 'Trie Iterator' = routes.values()[Symbol.toStringTag];
const entries: [string, string][] = Array.from(routes.entries());

routes.forEach(function(value, key, trie) {
  const self: { prefix: string } = this;
  const t: Trie<string> = trie;
  void [self, value.length, key.length, t];
}, { prefix: '/' });
routes.forEach((value, key) => void [value, key]);

const frozen: FrozenTrie<string> = routes.freeze();
routes.clear();
const trieTag: 'Trie' = routes[Symbol.toStringTag];

// FrozenTrie
const words = FrozenTrie.from([['car', 1], ['card', 2], ['care', 3]]);
const w: number | undefined = words.get('car');
const wordKeys: string[] = [...words.keysWithPrefix('car')];
const best: string | undefined = words.longestPrefixOf('cards');
const bestEntry: [string, number] | undefined = words.longestPrefixEntry('x');
const frozenSize: number = words.size + new FrozenTrie().size;
for (const [k, v] of words) void [k.length, v.toFixed()];
for (const v of words.values()) void v.toFixed();
for (const v of words.valuesWithPrefix('ca')) void v.toFixed();
for (const [k] of words.entriesWithPrefix('ca')) void k.length;
words.forEach(function(value, key, ft) {
  const self: number = this;
  const t: FrozenTrie<number> = ft;
  void [self, value, key, t];
}, 1);
const ftTag: 'FrozenTrie Iterator' = words.entries()[Symbol.toStringTag];
const ftClassTag: 'FrozenTrie' = words[Symbol.toStringTag];
const ftHas: boolean = words.has('car') && words.hasPrefix('ca');

// PatternTrie
const patterns = new PatternTrie<string>();
patterns.set('/users', 'list').set('/users/:id', 'show');
patterns.set('/static/*', 'file');
const captures: string[] = [];
const matched: string | undefined = patterns.match('/users/42', captures);
const looked = patterns.lookup('/static/css/site.css');
if (looked !== undefined) {
  const p: string = looked.pattern;
  const v: string = looked.value;
  const star: string | undefined = looked.params['*'];
  void [p, v, star];
}
const all: [string, string][] = patterns.matchAll('/users/42');

const mqtt = new PatternTrie<number>([['sport/#', 1], ['sport/+/x', 2]], {
  syntax: 'mqtt',
  separator: '/',
  caseFolding: 'ascii',
});
const levels: (string | undefined)[] = [];
mqtt.match('sport/tennis/x', levels);
const folding: 'none' | 'ascii' = mqtt.caseFolding;
const sep: string = mqtt.separator;
const syn = mqtt.syntax;
if (typeof syn === 'function') {
  const tokens: readonly PatternToken[] = syn('/a');
  void tokens;
} else {
  const s: 'path' | 'mqtt' = syn;
  void s;
}

// A select function, with values that hold handlers for several hosts.
type Handlers = Record<string, (id: string) => number>;
const hosts = new PatternTrie<Handlers>();
hosts.set('/users/:id', { 'example.com': (id) => Number(id) });
const handler = hosts.match('/users/7', undefined, (value, pattern) => {
  const p: string = pattern;
  void p;
  return value['example.com'];
});
const h: ((id: string) => number) | undefined = handler;
const lookedUp: PatternTrieLookupResult<number> | undefined =
  hosts.lookup('/users/7', (value) => value['example.com']?.('7'));

// A custom syntax function: '{name}' and '{name:regex}' parameters, and a
// trailing '**' tail.
const syntax: SyntaxFunction = (pattern) => {
  const tokens: PatternToken[] = [];
  for (const part of pattern.split(/(\{[^}]+\}|\*\*$)/)) {
    if (part === '') continue;
    if (part === '**') {
      tokens.push({ type: 'tail', name: 'rest', minSegments: 0 });
    } else if (part[0] !== '{') {
      tokens.push(part);
    } else {
      const [name, source] = part.slice(1, -1).split(':');
      tokens.push(source === undefined ?
        { type: 'param', name } :
        { type: 'param', name, pattern: new RegExp(`^${source}$`), priority: 1 });
    }
  }
  return tokens;
};
const custom = new PatternTrie<string>(undefined, { syntax });
custom.set('/users/{id:\\d+}', 'user').set('/files/**', 'files');

// The doc's syntax function, typed by its annotation.
function docSyntax(pattern: string): PatternToken[] {
  return pattern.split(/(\{[^}]+\})/).filter(Boolean).map((part) => {
    if (part[0] !== '{') return part;
    const [name, source] = part.slice(1, -1).split(':');
    if (source === undefined) return { type: 'param', name };
    return { type: 'param', name, pattern: new RegExp(`^${source}$`) };
  });
}
new PatternTrie(undefined, { syntax: docSyntax });

// Several parameters in one segment.
const range = new PatternTrie(undefined, {
  syntax: (p) => p === '/:from-:to' ?
    ['/', { type: 'param', names: ['from', 'to'], pattern: /^(.+?)-(.+)$/,
            minLength: 3, maxLength: 20 }] :
    [p],
});
range.set('/:from-:to', true);

for (const [pattern, value] of patterns) void [pattern.length, value.length];
const patternKeys: string[] = [...patterns.keys()];
for (const v of patterns.values()) void v.length;
patterns.forEach(function(value, pattern, trie) {
  const self: string[] = this;
  const t: PatternTrie<string> = trie;
  void [self, value, pattern, t];
}, []);
const ptTag: 'PatternTrie Iterator' = patterns.entries()[Symbol.toStringTag];
const ptClassTag: 'PatternTrie' = patterns[Symbol.toStringTag];
const got: string | undefined = patterns.get('/users/:id');
const removed: boolean = patterns.delete('/users') && patterns.has('/users');
const ptSize: number = patterns.size;
patterns.clear();

// @ts-expect-error: keys are strings.
routes.set(1, 'one');
// @ts-expect-error: values must match V.
routes.set('/x', 1);
// @ts-expect-error: a FrozenTrie can't change.
words.set('x', 1);
// @ts-expect-error: size is read-only.
routes.size = 0;
// @ts-expect-error: unknown syntax.
new PatternTrie(undefined, { syntax: 'glob' });
// @ts-expect-error: unknown caseFolding.
new PatternTrie(undefined, { caseFolding: 'unicode' });
// @ts-expect-error: name and names are mutually exclusive.
const both: PatternToken = { type: 'param', name: 'a', names: ['b'], pattern: /(b)/ };
// @ts-expect-error: names needs a pattern.
const noPattern: PatternToken = { type: 'param', names: ['a'] };
// @ts-expect-error: a tail needs a name.
const tail: PatternToken = { type: 'tail' };
// @ts-expect-error: minSegments is 0 or 1.
const tail2: PatternToken = { type: 'tail', name: 'x', minSegments: 2 };
// @ts-expect-error: select takes the value and the pattern.
patterns.match('/x', undefined, (value: number) => value);

void [n, longest, prefix, hasKey, deleted, size, keys, step, same, tag, entries,
      frozen, trieTag, w, wordKeys, best, bestEntry, frozenSize, ftTag,
      ftClassTag, ftHas, matched, all, folding, sep, h, lookedUp, patternKeys,
      ptTag, ptClassTag, got, removed, ptSize, both, noPattern, tail, tail2];
