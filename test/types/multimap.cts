import multimap = require('@nodejs/collections/multimap');

const mm = multimap.MultiMap.from<string, number>([['a', 1], ['a', 2]]);
const values: number[] = mm.get('a');

const smm = multimap.SetMultiMap.from<string, number>([['a', 1], ['a', 1]]);
const set: Set<number> = smm.get('a');

const bi = new multimap.BiMap<string, number>();
bi.set('x', 1);
const key: string | undefined = bi.inverse().get(1);

const counter = multimap.Counter.from(['a', 'b', 'a']);
const top: [string, number][] = counter.mostCommon(1);
// @ts-expect-error: keys are strings
counter.add(1);
