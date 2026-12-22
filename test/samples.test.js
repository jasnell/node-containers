'use strict';

// Checks that every sample runs: each one asserts its own results.

const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const { readdirSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const dir = path.resolve(__dirname, '..', 'samples');

for (const name of readdirSync(dir)) {
  if (!name.endsWith('.mjs')) continue;
  test(`samples/${name}`, () => {
    const result = spawnSync(process.execPath, [path.join(dir, name)], {
      encoding: 'utf8',
    });
    assert.strictEqual(result.stderr, '');
    assert.strictEqual(result.status, 0, result.stdout);
  });
}
