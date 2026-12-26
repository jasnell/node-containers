import sketch = require('@nodejs/collections/sketch');

const hll = new sketch.HyperLogLog({ precision: 10 });
hll.add('a').add(1);
const count: number = hll.count();

const cms = new sketch.CountMinSketch({ width: 100 });
const estimate: number = cms.add('a', 3);
const copy: sketch.CountMinSketch =
  sketch.CountMinSketch.fromUint8Array(cms.toUint8Array());

// @ts-expect-error: precision is a number.
new sketch.HyperLogLog({ precision: 'high' });

void [count, estimate, copy];
