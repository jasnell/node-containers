// A producer and a pool of workers connected by a Channel.
//
// The producer awaits send(), which waits while the buffer is full, so it
// never runs further ahead of the workers than the capacity allows. Each
// worker consumes the channel with for await, which ends when the channel is
// closed and drained. An AbortSignal cancels a wait without closing the
// channel for anyone else.

import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';
import { Channel } from '@nodejs/structures/channel';

const jobs = new Channel({ capacity: 2 });
let mostBuffered = 0;

async function produce(count) {
  for (let i = 1; i <= count; i++) {
    await jobs.send(i); // Waits while 2 jobs are already buffered.
    mostBuffered = Math.max(mostBuffered, jobs.size);
  }
  jobs.close(); // Workers finish the buffered jobs, then their loops end.
}

async function work(name, results) {
  for await (const job of jobs) {
    await sleep(1); // Simulated work.
    results.push(`${name}:${job}`);
  }
}

const results = [];
await Promise.all([
  produce(10),
  work('a', results),
  work('b', results),
  work('c', results),
]);
console.log(`${results.length} jobs done, at most ${mostBuffered} buffered`);
assert.strictEqual(results.length, 10);
assert.ok(mostBuffered <= 2);

// Waiting with a timeout: abort a receive() that takes too long. The channel
// stays open for other receivers.
const replies = new Channel();
const controller = new AbortController();
const late = replies.receive({ signal: controller.signal });
controller.abort();
await assert.rejects(late, { name: 'AbortError' });
const next = replies.receive();
assert.strictEqual(replies.trySend('pong'), true);
console.log('after the abort:', await next);
assert.deepStrictEqual(await next, { value: 'pong', done: false });
