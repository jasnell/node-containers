import { MultiMap, SetMultiMap, BiMap, Counter, KeyIndex } from '@nodejs/collections/multimap';

const routes = new MultiMap<string, string>();
routes.add('GET', '/a').add('GET', '/b').add('POST', '/a');
const get: string[] = routes.get('GET');
const size: number = routes.size;
const keyCount: number = routes.keyCount;
const count: number = routes.count('GET');
const hasKey: boolean = routes.has('GET');
const hasPair: boolean = routes.has('GET', '/a');
const delPair: boolean = routes.delete('GET', '/a');
const delKey: boolean = routes.delete('POST');
for (const [method, path] of routes) {
  const m: string = method;
  const p: string = path;
}
const mKeys: string[] = [...routes.keys()];
const mValues: string[] = [...routes.values()];
const mValuesOf: string[] = [...routes.valuesOf('GET')];
const mEntries: [string, string][] = [...routes.entries()];
routes.forEach(function(value, key, multiMap) {
  const v: string = value;
  const k: string = key;
  const m: MultiMap<string, string> = multiMap;
  this.seen++;
}, { seen: 0 });
const mTag: 'MultiMap' = routes[Symbol.toStringTag];
routes.clear();
const fromPairs = MultiMap.from([['a', 1], ['a', 2]] as const);
const fromValues: (1 | 2)[] = fromPairs.get('a');

const listeners = new SetMultiMap<string, () => void>();
const listener = () => {};
listeners.add('open', listener).add('open', listener);
const lSet: Set<() => void> = listeners.get('open');
const lSize: number = listeners.size;
const lKeyCount: number = listeners.keyCount;
const lCount: number = listeners.count('open');
const lHas: boolean = listeners.has('open');
const lHasPair: boolean = listeners.has('open', listener);
for (const fn of listeners.valuesOf('open')) fn();
for (const [name, fn] of listeners) {
  const n: string = name;
  fn();
}
const lKeys: string[] = [...listeners.keys()];
const lValues: (() => void)[] = [...listeners.values()];
const lEntries: [string, () => void][] = [...listeners.entries()];
listeners.forEach(function(value, key, setMultiMap) {
  const v: () => void = value;
  const k: string = key;
  const m: SetMultiMap<string, () => void> = setMultiMap;
  this.seen++;
}, { seen: 0 });
const lDelPair: boolean = listeners.delete('open', listener);
const lDelKey: boolean = listeners.delete('open');
const lTag: 'SetMultiMap' = listeners[Symbol.toStringTag];
listeners.clear();
const setFromPairs: SetMultiMap<string, number> =
  SetMultiMap.from([['a', 1], ['a', 2]]);

const users = BiMap.from<string, number>([['alice', 1], ['bob', 2]]);
users.set('carol', 1).set('dave', 3);
const id: number | undefined = users.get('bob');
const name: string | undefined = users.getKey(2);
const bHas: boolean = users.has('bob');
const bHasValue: boolean = users.hasValue(2);
const bDel: boolean = users.delete('bob');
const bDelValue: boolean = users.deleteValue(3);
const inverse: BiMap<number, string> = users.inverse();
const same: BiMap<string, number> = users.inverse().inverse();
const bSize: number = users.size;
const bEntries: [string, number][] = [...users];
const bKeys: string[] = [...users.keys()];
const bValues: number[] = [...users.values()];
users.forEach((value, key, biMap) => {
  const v: number = value;
  const k: string = key;
  const m: BiMap<string, number> = biMap;
});
for (const [k, v] of users.entries()) {
  const kk: string = k;
  const vv: number = v;
}
const bTag: 'BiMap' = users[Symbol.toStringTag];
users.clear();
const emptyBi = new BiMap<symbol, object>();

const words = Counter.from('the cat and the hat'.split(' '));
const common: [string, number][] = words.mostCommon(1);
const all: [string, number][] = words.mostCommon();
const added: number = words.add('cat');
words.add('dog', 3);
const cCount: number = words.count('the');
const cHas: boolean = words.has('the');
const cDel: boolean = words.delete('dog', 2);
words.delete('dog');
const cSize: number = words.size;
const total: number = words.total;
for (const [word, n] of words) {
  const w: string = word;
  const c: number = n;
}
const cKeys: string[] = [...words.keys()];
const cValues: number[] = [...words.values()];
const cEntries: [string, number][] = [...words.entries()];
words.forEach((n, word, counter) => {
  const c: number = n;
  const w: string = word;
  const self: Counter<string> = counter;
});
const cTag: 'Counter' = words[Symbol.toStringTag];
words.clear();
const empty = new Counter<number>();
empty.add(1);

// @ts-expect-error: values are strings
routes.add('GET', 1);
// @ts-expect-error: values are functions
listeners.add('open', 1);
// @ts-expect-error: inverse keys are numbers
inverse.get('alice');
// @ts-expect-error: count is a number
words.add('x', '2');
// @ts-expect-error: total is read-only
words.total = 0;
// @ts-expect-error: the constructor takes no iterable
new Counter(['a']);

const regions = KeyIndex.from(['us-east', 'eu-west']);
const regionIndex: number = regions.add('us-east');
const found: number = regions.indexOf('eu-west');
const region: string | undefined = regions.keyOf(1);
const regionInfo: [boolean, number] = [regions.has('x'), regions.size];
for (const [key, index] of regions) void [key.length, index.toFixed()];
const regionKeys: string[] = [...regions.keys()];
const indices: number[] = [...regions.values()];
regions.forEach((index, key, keyIndex) => {
  const self: KeyIndex<string> = keyIndex;
  void [index.toFixed(), key.length, self];
});
const kTag: 'KeyIndex' = new KeyIndex<object>()[Symbol.toStringTag];
void [regionIndex, found, region, regionInfo, regionKeys, indices, kTag];
// @ts-expect-error: keys are strings
regions.add(1);
// @ts-expect-error: an index is a number
regions.keyOf('us-east');
