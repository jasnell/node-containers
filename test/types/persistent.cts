import persistent = require('@nodejs/collections/persistent');

const m = new persistent.PersistentMap<string, number>().set('a', 1);
const mb: persistent.PersistentMapBuilder<string, number> = m.asMutable();
const m2: persistent.PersistentMap<string, number> = mb.set('b', 2).freeze();

const s = persistent.PersistentSet.from(['a', 'b']);
const sb: persistent.PersistentSetBuilder<string> = s.asMutable();
const s2: persistent.PersistentSet<string> = sb.add('c').freeze();

const b2 = new persistent.PersistentMapBuilder<number, number>();
const sb2 = new persistent.PersistentSetBuilder<number>();
void m2; void s2; void b2; void sb2;
