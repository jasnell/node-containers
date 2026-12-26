// Ranks and percentiles over scores that keep changing, with a FenwickTree.
//
// Index s of the tree holds the number of players with score s. A player's
// rank is the sum of the counts above their score, and the score at a
// percentile is where the running count reaches it. Both take O(log n) time,
// where sorting the scores again after each change would take O(n log n).

import assert from 'node:assert/strict';
import { FenwickTree } from '@nodejs/collections/range';

const kMaxScore = 1000;
const counts = new FenwickTree(kMaxScore + 1);
const scores = new Map();

function setScore(player, score) {
  const old = scores.get(player);
  if (old !== undefined) counts.add(old, -1);
  counts.add(score, 1);
  scores.set(player, score);
}

// 1 + the number of players with a higher score.
function rank(player) {
  const score = scores.get(player);
  return 1 + counts.sum(score + 1, kMaxScore + 1);
}

// The lowest score that at least `fraction` of the players have reached.
function percentile(fraction) {
  return counts.lowerBound(Math.ceil(fraction * scores.size));
}

for (let i = 0; i < 10_000; i++) setScore(`player-${i}`, (i * 7919) % 1001);
setScore('alice', 990);
setScore('bob', 500);
console.log('alice is', rank('alice'), 'of', scores.size);
console.log('median score:', percentile(0.5));

// Bob improves: one update, and the ranks are current.
const before = rank('bob');
setScore('bob', 995);
console.log(`bob: rank ${before} -> ${rank('bob')}`);
assert.ok(rank('bob') < rank('alice'));
assert.strictEqual(counts.sum(0, kMaxScore + 1), scores.size);
