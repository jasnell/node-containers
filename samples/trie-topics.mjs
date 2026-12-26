// Delivering messages to subscribers by topic filter, with a PatternTrie.
//
// With syntax: 'mqtt', '+' matches one level of a topic and '#' matches any
// number of levels at the end, as in MQTT. matchAll() returns every filter
// that matches a topic, most specific first, by walking the trie once, rather
// than testing each subscription.

import assert from 'node:assert/strict';
import { PatternTrie } from '@nodejs/collections/trie';

const subscriptions = new PatternTrie(undefined, { syntax: 'mqtt' });
const subscribe = (filter, client) => {
  const clients = subscriptions.get(filter) ?? new Set();
  clients.add(client);
  subscriptions.set(filter, clients);
};
subscribe('home/kitchen/temperature', 'display');
subscribe('home/+/temperature', 'thermostat');
subscribe('home/#', 'logger');
subscribe('office/#', 'security');

function publish(topic) {
  const clients = new Set();
  for (const [, subscribers] of subscriptions.matchAll(topic)) {
    for (const client of subscribers) clients.add(client);
  }
  return [...clients];
}

console.log('home/kitchen/temperature ->', publish('home/kitchen/temperature'));
console.log('home/garage/door ->', publish('home/garage/door'));
assert.deepStrictEqual(publish('home/kitchen/temperature'),
                       ['display', 'thermostat', 'logger']);
assert.deepStrictEqual(publish('garden/rain'), []);

// lookup() names the parts that the wildcards matched.
const { params } = subscriptions.lookup('home/bedroom/temperature');
console.log('room:', params[0]);
assert.strictEqual(params[0], 'bedroom');
