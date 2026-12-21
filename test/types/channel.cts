import channel = require('@nodejs/structures/channel');

async function main(): Promise<number> {
  const ch = new channel.Channel<number>({ capacity: 1 });
  const producer = (async () => {
    for (let i = 0; i < 3; i++) await ch.send(i);
    ch.close();
  })();
  let sum = 0;
  for await (const value of ch) sum += value;
  await producer;
  const r: channel.ChannelReceiveResult<number> = await ch.receive();
  void r;
  return sum;
}
void main();
