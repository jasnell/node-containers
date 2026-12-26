import {
  PersistentMap,
  PersistentMapBuilder,
  PersistentSet,
  PersistentSetBuilder,
} from '@nodejs/collections/persistent';

const v1 = new PersistentMap([['a', 1]]);
const v2: PersistentMap<string, number> = v1.set('b', 2);
const hasB: boolean = v1.has('b');
const b: number | undefined = v2.get('b');
const v3: PersistentMap<string, number> = v2.delete('a');
const size: number = v3.size;
for (const [k, v] of v2) void [k.length, v.toFixed()];
for (const [k, v] of v2.entries()) void [k.length, v.toFixed()];
for (const k of v2.keys()) void k.length;
for (const v of v2.values()) void v.toFixed();
v2.forEach(function(value, key, map) {
  const vv: number = value;
  const kk: string = key;
  const mm: PersistentMap<string, number> = map;
  const self: number[] = this;
  void vv; void kk; void mm; void self;
}, [1]);
const asObject: Record<string, number> = Object.fromEntries(v2);
const native = new Map(v2);
void hasB; void b; void size; void asObject; void native;

const empty = new PersistentMap<string, { id: number }>();
const builder = empty.asMutable();
for (let i = 0; i < 10; i++) builder.set(`key${i}`, { id: i });
builder.set('x', { id: 0 }).set('y', { id: 1 });
const deleted: boolean = builder.delete('x');
const got: { id: number } | undefined = builder.get('y');
const bh: boolean = builder.has('y');
const map: PersistentMap<string, { id: number }> = builder.freeze();
const bs: number = builder.size;
const updated = map.withMutations((m) => {
  m.delete('key0');
  m.set('key1', { id: 100 });
});
const u: PersistentMap<string, { id: number }> = updated;
const fromMap = PersistentMap.from(new Map([[1, 'one']]));
const one: string | undefined = fromMap.get(1);
const standalone = new PersistentMapBuilder<number, boolean>();
standalone.set(1, true);
const sm: PersistentMap<number, boolean> = standalone.freeze();
const tag: 'PersistentMap' = map[Symbol.toStringTag];
void deleted; void got; void bh; void bs; void u; void one; void sm; void tag;
// @ts-expect-error: values are numbers.
v2.set('c', 'three');
// @ts-expect-error: builders can't be iterated.
for (const e of builder) void e;
// @ts-expect-error: entries are pairs.
new PersistentMap<string, number>(['a']);

const s1 = new PersistentSet([1, 2, 3]);
const s2: PersistentSet<number> = s1.add(4);
const s3: PersistentSet<number> = s2.delete(1);
const sh: boolean = s3.has(2);
for (const v of s3) void v.toFixed();
for (const v of s3.keys()) void v.toFixed();
for (const v of s3.values()) void v.toFixed();
for (const [a, c] of s3.entries()) void (a + c);
s3.forEach((value, key, set) => {
  const ps: PersistentSet<number> = set;
  void (value + key); void ps;
});
const sb = s3.asMutable();
sb.add(10).add(11);
const sd: boolean = sb.delete(10);
const sbh: boolean = sb.has(11);
const s4: PersistentSet<number> = sb.freeze();
const s5 = s4.withMutations((m) => { m.add(12); });
const fromSet = PersistentSet.from(new Set(['x']));
const sx: boolean = fromSet.has('x');
const ssb = new PersistentSetBuilder<string>();
const fs: PersistentSet<string> = ssb.add('a').freeze();
const sizes: number = s5.size + sb.size;
void sh; void sd; void sbh; void sx; void fs; void sizes;
// @ts-expect-error: a PersistentSet has no get().
s1.get(1);
// @ts-expect-error: values are numbers.
s1.add('x');
