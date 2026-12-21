'use strict';

// The internal errors and validators must throw the same errors as their
// Node.js core counterparts, so the results are compared with core's, loaded
// in a child process with --expose-internals.

const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');
const { codes } = require('../lib/internal/errors');
const validators = require('../lib/internal/validators');

// [code, ...arguments]. The values are written as source text, so that the
// same ones can be built in the child process.
const errorCases = [
  ['ERR_ILLEGAL_CONSTRUCTOR'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'string'", '1'],
  ['ERR_INVALID_ARG_TYPE', "'a.b'", "'Function'", 'undefined'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'Array'", '{}'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'AbortSignal'", 'null'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "['string', 'number']", 'true'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'string'", "'x'.repeat(30)"],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'string'", 'function fn() {}'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'string'", '{ __proto__: null }'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'number'", '10n'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'number'", '-0'],
  ['ERR_INVALID_ARG_TYPE', "'a'", "'number'", "Symbol('s')"],
  ['ERR_INVALID_ARG_VALUE', "'options.order'", "'x'",
   `"must be one of: 'min', 'max'"`],
  ['ERR_INVALID_ARG_VALUE', "'a'", "'x'.repeat(200)"],
  ['ERR_INVALID_RETURN_PROPERTY_VALUE', "'a string'", "'syntax'",
   "'[0].name'", '1'],
  ['ERR_INVALID_RETURN_VALUE', "'an array'", "'syntax'", 'null'],
  ['ERR_INVALID_STATE', "'busy'"],
  ['ERR_OUT_OF_RANGE', "'v'", "'an integer'", '2 ** 40'],
  ['ERR_OUT_OF_RANGE', "'v'", "'>= 0'", '-1n'],
  ['ERR_OUT_OF_RANGE', "'v'", "'>= 0'", '-(2n ** 40n)'],
  ['ERR_OUT_OF_RANGE', "'v'", "'>= 0 && <= 1'", '1.5'],
];

// [validator, ...arguments], with the arguments as source text.
const validatorCases = [
  ['validateAbortSignal', 'undefined', "'signal'"],
  ['validateAbortSignal', '{ aborted: false }', "'signal'"],
  ['validateAbortSignal', 'null', "'signal'"],
  ['validateAbortSignal', '{}', "'signal'"],
  ['validateArray', '[]', "'a'"],
  ['validateArray', '{}', "'a'"],
  ['validateFunction', '() => {}', "'fn'"],
  ['validateFunction', "'x'", "'fn'"],
  ['validateInteger', '1', "'n'"],
  ['validateInteger', "'1'", "'n'"],
  ['validateInteger', '1.5', "'n'"],
  ['validateInteger', '-1', "'n'", '0'],
  ['validateInteger', '11', "'n'", '0', '10'],
  ['validateInteger', '2 ** 53', "'n'"],
  ['validateNumber', '1', "'x'"],
  ['validateNumber', '1n', "'x'"],
  ['validateNumber', 'NaN', "'x'"],
  ['validateNumber', 'NaN', "'x'", '0'],
  ['validateNumber', '-1', "'x'", '0'],
  ['validateNumber', '2', "'x'", 'undefined', '1'],
  ['validateNumber', '2', "'x'", '0', '1'],
  ['validateObject', '{}', "'options'"],
  ['validateObject', 'null', "'options'"],
  ['validateObject', '[]', "'options'"],
  ['validateObject', '() => {}', "'options'"],
  ['validateObject', '1', "'options'"],
  ['validateOneOf', "'min'", "'order'", "['min', 'max']"],
  ['validateOneOf', "'x'", "'order'", "['min', 'max']"],
  ['validateOneOf', '1', "'order'", "['min', 2]"],
  ['validateString', "'s'", "'name'"],
  ['validateString', '1', "'name'"],
];

// Returns a plain description of an error, or null if `fn` doesn't throw.
const describeSource = `(fn) => {
  try {
    fn();
    return null;
  } catch (error) {
    return {
      name: error.name,
      code: error.code,
      message: error.message,
      string: String(error),
      keys: Object.keys(error),
      constructor: Object.getPrototypeOf(error).constructor.name,
    };
  }
}`;

function buildSource(errors, validators) {
  const call = ([name, ...args]) => `${name}(${args.join(', ')})`;
  return `[
    ${errorCases.map((c) =>
      `describe(() => { throw new ${errors}.${call(c)}; })`).join(',\n')},
    ${validatorCases.map((c) =>
      `describe(() => ${validators}.${call(c)})`).join(',\n')},
  ]`;
}

test('errors and validators match Node.js core', () => {
  const source = `
    const { codes } = require('internal/errors');
    const validators = require('internal/validators');
    const describe = ${describeSource};
    process.stdout.write(JSON.stringify(${buildSource('codes', 'validators')}));
  `;
  const child = spawnSync(process.execPath,
                          ['--expose-internals', '-e', source],
                          { encoding: 'utf8' });
  assert.strictEqual(child.status, 0, child.stderr);
  const expected = JSON.parse(child.stdout);

  const actual = eval(`
    const describe = ${describeSource};
    ${buildSource('codes', 'validators')}
  `);
  assert.strictEqual(actual.length, expected.length);
  // Collect every mismatch, so that a failure shows all of them.
  const mismatches = [];
  for (let i = 0; i < expected.length; i++) {
    const label = i < errorCases.length ?
      errorCases[i].join(' ') :
      validatorCases[i - errorCases.length].join(' ');
    try {
      assert.deepStrictEqual(actual[i], expected[i]);
    } catch {
      mismatches.push({ case: label, actual: actual[i], expected: expected[i] });
    }
  }
  assert.deepStrictEqual(mismatches, []);
});

test('errors have a core-compatible stack', () => {
  const error = new codes.ERR_INVALID_ARG_TYPE('options', 'Object', null);
  assert.match(error.stack, /^TypeError \[ERR_INVALID_ARG_TYPE\]: The /);
  assert.doesNotMatch(error.stack, /NodeError/);
  assert.strictEqual(typeof validators.validateInteger, 'function');
});
