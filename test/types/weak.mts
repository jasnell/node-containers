import { IterableWeakSet, WeakValueMap } from '@nodejs/collections/weak';

class Channel { name = ''; }

const channels = new WeakValueMap<string, Channel>();
channels.set('a', new Channel()).set('b', new Channel());
const channel: Channel | undefined = channels.get('a');
const facts: [boolean, boolean, number] =
  [channels.has('a'), channels.delete('b'), channels.count()];
for (const [name, value] of channels) void [name.length, value.name];
const names: string[] = [...channels.keys()];
const values: Channel[] = [...channels.values()];
channels.forEach((value, name, map) => {
  const self: WeakValueMap<string, Channel> = map;
  void [value.name, name.length, self];
});
const copy: WeakValueMap<string, Channel> = WeakValueMap.from(channels);
copy.clear();
void [channel, facts, names, values];
// @ts-expect-error: a value can't be a number
new WeakValueMap<string, number>();
// @ts-expect-error: there is no size
void channels.size;

const listeners = IterableWeakSet.from([() => 1, () => 2]);
listeners.add(() => 3);
let sum = 0;
for (const listener of listeners) sum += listener();
listeners.forEach((listener, same, set) => {
  const self: IterableWeakSet<() => number> = set;
  void [listener() + same(), self];
});
const count: number = listeners.count();
void [sum, count, [...listeners.keys()], [...listeners.entries()]];
// @ts-expect-error: values are functions
listeners.add({});
