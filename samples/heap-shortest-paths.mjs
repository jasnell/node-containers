// Dijkstra's shortest paths with an IndexedPriorityQueue.
//
// Each node is a key whose priority is its best known distance. When a
// shorter path is found, set() lowers its priority in place, so the queue
// never holds stale duplicates, as it would with a plain priority queue
// where the node is pushed again.

import assert from 'node:assert/strict';
import { IndexedPriorityQueue } from '@nodejs/collections/heap';

const roads = {
  home: { cafe: 4, park: 1 },
  park: { cafe: 2, library: 7 },
  cafe: { library: 3, office: 8 },
  library: { office: 2 },
  office: {},
};

function shortestPaths(graph, start) {
  const distance = new Map([[start, 0]]);
  const previous = new Map();
  const queue = new IndexedPriorityQueue();
  queue.set(start, 0);
  while (queue.size > 0) {
    const node = queue.pop();
    const base = distance.get(node);
    for (const [next, length] of Object.entries(graph[node])) {
      const candidate = base + length;
      if (candidate < (distance.get(next) ?? Infinity)) {
        distance.set(next, candidate);
        previous.set(next, node);
        queue.set(next, candidate); // Adds the key, or lowers its priority.
      }
    }
  }
  return { distance, previous };
}

const { distance, previous } = shortestPaths(roads, 'home');
const path = ['office'];
while (previous.has(path[0])) path.unshift(previous.get(path[0]));
console.log(`home to office: ${distance.get('office')} km via`,
            path.join(' -> '));
assert.strictEqual(distance.get('office'), 8);
assert.deepStrictEqual(path, ['home', 'park', 'cafe', 'library', 'office']);
