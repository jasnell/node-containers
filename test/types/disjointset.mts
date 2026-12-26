import { DisjointSet, KeyedDisjointSet } from '@nodejs/collections/disjointset';

const set = new DisjointSet(4);
const merged: boolean = set.union(0, 1);
set.union(2, 3);
const same: boolean = set.connected(0, 1);
const count: number = set.count;
const size: number = set.size;
const added: number = set.add();
const root: number = set.find(1);
const groupSize: number = set.sizeOf(0);
for (const group of set.groups()) {
  const g: number[] = group;
  void g;
}
const groups: number[][] = [...set.groups()];
const tag: 'DisjointSet' = set[Symbol.toStringTag];
const empty = new DisjointSet();
empty.add();
void merged; void same; void count; void size; void added; void root;
void groupSize; void groups; void tag;
// @ts-expect-error: elements are integers.
set.union('a', 'b');
// @ts-expect-error: DisjointSet is not iterable.
for (const x of set) void x;

const accounts = new KeyedDisjointSet<string>();
accounts.union('alice@example.com', 'alice@example.org');
accounts.add('bob@example.com').add('bob@example.net');
const rep: string | undefined = accounts.find('alice@example.com');
const has: boolean = accounts.has('bob@example.com');
const n: number = accounts.sizeOf('alice@example.org');
const c: boolean = accounts.connected('a', 'b');
const sets: string[][] = [...accounts.groups()];
for (const key of accounts) void key.toLowerCase();
for (const key of accounts.keys()) void key.length;
const kd = new KeyedDisjointSet([1, 2, 3]);
const one: number | undefined = kd.find(1);
const ks: number = kd.count + kd.size;
void rep; void has; void n; void c; void sets; void one; void ks;
// @ts-expect-error: keys are strings.
accounts.add(1);
