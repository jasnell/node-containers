import assert from 'node:assert';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const { exports } = require('../package.json');

const modules = Object.keys(exports)
  .filter((key) => key !== './package.json')
  .map((key) => `@nodejs/collections/${key.slice(2)}`);

for (const name of modules) {
  test(`${name}: ESM and CommonJS share a single instance`, async () => {
    const namespace = await import(name);
    const cjs = require(name);
    assert.strictEqual(namespace.default, cjs);
    const names = Object.keys(namespace).filter((key) => key !== 'default');
    assert.deepStrictEqual(names.sort(), Object.keys(cjs).sort());
    for (const key of names) {
      assert.strictEqual(namespace[key], cjs[key], key);
    }
  });
}
