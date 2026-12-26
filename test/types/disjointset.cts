import disjointset = require('@nodejs/collections/disjointset');

const ds = new disjointset.DisjointSet(3);
ds.union(0, 2);
const g: number[][] = [...ds.groups()];

const kds = new disjointset.KeyedDisjointSet<symbol>();
const a = Symbol('a');
const b = Symbol('b');
kds.union(a, b);
const r: symbol | undefined = kds.find(a);
void g; void r;
