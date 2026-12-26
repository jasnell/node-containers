// Finding the busiest clients of a server in fixed memory, with a TopK.
//
// A Counter would store every client that ever made a request, and someone who
// uses many addresses could make it grow without limit. A TopK stores a fixed
// number of clients, and never misses one with a large share of the requests.
// Each count comes with an error, which tells how far it can be too high, so a
// client is only blocked for requests that it has certainly made.

import assert from 'node:assert/strict';
import { TopK } from '@nodejs/collections/sketch';

const kLimit = 5000;

// Two servers, which get requests from 200,000 clients that send one each, and
// from two that send many.
const servers = [];
const bytes = new TopK({ capacity: 1000 });
for (let server = 0; server < 2; server++) {
  const requests = new TopK({ capacity: 1000 });
  for (let i = 0; i < 100_000; i++) {
    requests.add(`client-${server}-${i}`);
    bytes.add(`client-${server}-${i}`, 200);
    if (i % 25 === 0) requests.add('crawler');
    if (i % 100 === 0) requests.add('monitor');
    if (i % 1000 === 0) bytes.add('uploader', 1_000_000);
  }
  servers.push(requests);
}

// Neither server has seen more than the limit, but both together have.
const [all, other] = servers;
assert.ok(all.get('crawler').count < kLimit);
all.merge(other);

const blocked = [];
for (const { key, count, error } of all.top(5)) {
  console.log(`${key}: from ${count - error} to ${count} requests`);
  if (count - error > kLimit) blocked.push(key);
}
// The counts of the other clients are nearly all error, so they are safe.
console.log('blocked:', blocked);
assert.deepStrictEqual(blocked, ['crawler']);

// A client that is not stored has made at most this many requests.
console.log('not stored: at most', all.maxError, 'requests');
assert.ok(all.maxError <= all.total / all.capacity);

// Counts can be amounts too.
const [{ key, count, error }] = bytes.top(1);
console.log(`most data: ${key}, at least ${(count - error) / 1e6} MB`);
assert.strictEqual(key, 'uploader');
assert.ok(count - error <= 200e6 && count >= 200e6);
