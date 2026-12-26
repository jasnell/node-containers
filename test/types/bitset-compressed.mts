import { CompressedBitSet } from '@nodejs/collections/bitset';

const online = new CompressedBitSet();
online.add(3).add(17).add(42);
const admins = CompressedBitSet.from([17, 99]);
const sized = new CompressedBitSet();
const has: boolean = online.has(17);
const common: number[] = [...online.intersection(admins)];
const next: number = online.nextSetBit(4);
const prev: number = online.previousSetBit(100);
const clear: number = online.nextClearBit(3);
const deleted: boolean = online.delete(42);
const toggled: boolean = online.toggle(5);
online.addRange(100, 200).deleteRange(150, 200);
const size: number = online.size;

const u: CompressedBitSet = online.union(admins);
const d: CompressedBitSet = online.difference(admins);
const x: CompressedBitSet = online.symmetricDifference(admins);
sized.unionWith(online).intersectionWith(admins).differenceWith(u)
  .symmetricDifferenceWith(x);
const sub: boolean = online.isSubsetOf(u);
const sup: boolean = u.isSupersetOf(online);
const dis: boolean = online.isDisjointFrom(d);

for (let i = online.nextSetBit(0); i !== -1; i = online.nextSetBit(i + 1)) {
  const n: number = i;
}
for (const member of online) {
  const n: number = member;
}
const keys: number[] = [...online.keys()];
const values: number[] = [...online.values()];
const entries: [number, number][] = [...online.entries()];
online.forEach(function(value, key, set) {
  const a: number = value;
  const b: number = key;
  const c: CompressedBitSet = set;
  this.sum += value;
}, { sum: 0 });
const tag: 'CompressedBitSet' = online[Symbol.toStringTag];
online.clear();

// @ts-expect-error: members are numbers
online.add('1');
// @ts-expect-error: set operations only take a CompressedBitSet
online.union(new Set([1]));
// @ts-expect-error: size is read-only
online.size = 0;
const both: number = online.intersectionSize(admins);
const bytes: Uint8Array = online.optimize().toUint8Array();
const read: CompressedBitSet = CompressedBitSet.fromUint8Array(bytes);
// @ts-expect-error: there is no capacity
new CompressedBitSet(1024);
