import { SortedMap, SortedSet } from '@nodejs/collections/sortedmap';
import type { SortedRangeOptions } from '@nodejs/collections/sortedmap';

const prices = new SortedMap([[30, 'c'], [10, 'a'], [20, 'b']]);
const keys: number[] = [...prices.keys()];
const floor: [number, string] | undefined = prices.floor(25);
const size: number = prices.size;
prices.set(40, 'd').set(50, 'e');
const v: string | undefined = prices.get(10);
const has: boolean = prices.has(20);
const deleted: boolean = prices.delete(50);
const first: [number, string] | undefined = prices.first();
const last: [number, string] | undefined = prices.last();
const ceiling = prices.ceiling(15);
const lower = prices.lower(15);
const higher = prices.higher(15);
const rank: number = prices.rank(20);
const at: [number, string] | undefined = prices.at(-1);
const removed: number = prices.deleteBetween(10, 20, { bounds: '[]' });
prices.deleteBetween(undefined, 5);

for (const [key, value] of prices) {
  const k: number = key;
  const s: string = value;
}
for (const key of prices.keysBetween(2, 4, { bounds: '(]' })) {
  const k: number = key;
}
const opts: SortedRangeOptions = { order: 'descending' };
const desc: number[] = [...prices.keysBetween(undefined, 3, opts)];
const vals: string[] = Array.from(prices.valuesBetween(10, 30));
const ents: [number, string][] = [...prices.entriesBetween(10, 30, {})];
const valIt = prices.values();
const n = valIt.next();
if (!n.done) {
  const s: string = n.value;
}
const entries: [number, string][] = [...prices.entries()];
prices.forEach(function(value, key, map) {
  const s: string = value;
  const k: number = key;
  const m: SortedMap<number, string> = map;
  const self: { tag: string } = this;
}, { tag: 'x' });
prices.clear();
const tag: 'SortedMap' = prices[Symbol.toStringTag];

const empty = new SortedMap<string, number>();
empty.set('a', 1);
const byDate = new SortedMap<Date, string>(null, {
  compare: (a, b) => a.getTime() - b.getTime(),
});
byDate.set(new Date(), 'now');

const byLength = new SortedSet(['ccc', 'a', 'bb'], {
  compare: (a, b) => a.length - b.length,
});
const lengths: string[] = [...byLength];
byLength.add('dddd').add('eeeee');
const sFirst: string | undefined = byLength.first();
const sLast: string | undefined = byLength.last();
const sAt: string | undefined = byLength.at(0);
const sFloor: string | undefined = byLength.floor('xx');
byLength.ceiling('x');
byLength.lower('x');
byLength.higher('x');
const sRank: number = byLength.rank('bb');
const sHas: boolean = byLength.has('a');
const sDel: boolean = byLength.delete('a');
const sRemoved: number = byLength.deleteBetween('a', 'bb', { bounds: '()' });
const pairs: [string, string][] = [...byLength.entries()];
const sKeys: string[] = [...byLength.keys()];
const sVals: string[] = [...byLength.values()];
const sRange: string[] = [...byLength.valuesBetween('a', 'ccc', { order: 'ascending', bounds: '[]' })];
byLength.forEach((value, key, set) => {
  const a: string = value;
  const b: string = key;
  const c: SortedSet<string> = set;
});
const sTag: 'SortedSet' = byLength[Symbol.toStringTag];
byLength.clear();
const nums = new SortedSet<bigint>();
nums.add(1n);

// @ts-expect-error: keys are numbers
prices.set('1', 'a');
// @ts-expect-error: not a valid bounds value
prices.keysBetween(1, 2, { bounds: '[[' });
// @ts-expect-error: not a valid order
prices.keysBetween(1, 2, { order: 'up' });
// @ts-expect-error: deleteBetween() takes no order
prices.deleteBetween(1, 2, { order: 'descending' });
// @ts-expect-error: SortedSet has no keysBetween()
byLength.keysBetween('a', 'b');
// @ts-expect-error: size is read-only
prices.size = 3;
