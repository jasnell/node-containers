import { Channel, type ChannelReceiveResult } from '@nodejs/containers/channel';

const jobs = new Channel<number>({ capacity: 16 });
const unbuffered = new Channel<string>();
const unbounded = new Channel<Uint8Array>({ capacity: Infinity });

async function worker(name: string): Promise<void> {
  for await (const job of jobs) {
    const j: number = job;
    console.log(name, j);
  }
}

const workers = [worker('a'), worker('b')];
for (let i = 0; i < 10; i++) await jobs.send(i);
jobs.close();
await Promise.all(workers);

const capacity: number = jobs.capacity;
const size: number = jobs.size;
const closed: boolean = jobs.closed;
const tag: 'Channel' = jobs[Symbol.toStringTag];
void capacity; void size; void closed; void tag;

const controller = new AbortController();
const sent: Promise<void> = unbuffered.send('hello', {
  signal: controller.signal,
});
const result = await unbuffered.receive({ signal: controller.signal });
if (!result.done) {
  const s: string = result.value;
  void s;
} else {
  const u: undefined = result.value;
  void u;
}
await sent;

if (!unbounded.trySend(new Uint8Array(1))) await unbounded.send(new Uint8Array(1));
const tried: ChannelReceiveResult<Uint8Array> | null = unbounded.tryReceive();
const next = unbounded.tryReceive() ?? await unbounded.receive();
if (!next.done) void next.value.byteLength;
void tried;

const it = unbounded[Symbol.asyncIterator]();
const step = await it.next();
if (!step.done) void step.value.byteLength;
await it.return?.();

unbounded.destroy();
unbuffered.destroy(new Error('boom'));

// @ts-expect-error: the channel carries numbers.
await jobs.send('x');
// @ts-expect-error: capacity is a number.
new Channel({ capacity: '1' });
// @ts-expect-error: a Channel is not synchronously iterable.
for (const x of jobs) void x;
