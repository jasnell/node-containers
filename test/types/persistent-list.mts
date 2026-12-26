import {
  PersistentList,
  PersistentListBuilder,
} from '@nodejs/collections/persistent';

const v1 = PersistentList.from(['a', 'b']);
const v2: PersistentList<string> = v1.push('c').set(0, 'd').concat(['e']);
const v3: PersistentList<string> =
  v2.splice(1).splice(0, 1).splice(0, 0, 'x', 'y').slice(1).slice(0, -1).slice();
const item: string | undefined = v3.at(-1);
const size: number = v3.size;
for (const s of v3) void s.length;
for (const s of v3.values()) void s.length;
for (const i of v3.keys()) void i.toFixed();
for (const [i, s] of v3.entries()) void [i.toFixed(), s.length];
v3.forEach(function(s, i, list) {
  const self: number[] = this;
  const same: PersistentList<string> = list;
  void [s.length, i.toFixed(), self, same];
}, [1]);
const array: string[] = v3.toArray();
const builder: PersistentListBuilder<string> = v3.asMutable();
const built: PersistentList<string> =
  builder.push('a').set(0, 'b').splice(0, 1, 'c').splice(1).freeze();
const first: string | undefined = builder.at(0);
const changed: PersistentList<string> = built.withMutations((b) => {
  b.push('z');
});
const numbers = new PersistentListBuilder<number>().push(builder.size).freeze();
const tag: 'PersistentList' = numbers[Symbol.toStringTag];
void [item, size, array, first, changed, tag, new PersistentList<Date>(null)];
// @ts-expect-error: items are strings.
v1.push(1);
// @ts-expect-error: concat() takes an iterable of items.
numbers.concat(1);
// @ts-expect-error: builders can't be iterated.
for (const s of builder) void s;
