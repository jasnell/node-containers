'use strict';

// The subset of Node.js core's test/common used by the tests, with the same
// behavior: the call counts are checked when the process exits, so that the
// test files can be shared with core.

const assert = require('node:assert');

const checks = [];

process.on('exit', (code) => {
  if (code !== 0) return;
  const failed = checks.filter((check) => (check.minimum === undefined ?
    check.actual !== check.exact : check.actual < check.minimum));
  if (failed.length === 0) return;
  for (const check of failed) {
    const expected = check.minimum === undefined ?
      `exactly ${check.exact}` : `at least ${check.minimum}`;
    console.error(`Mismatched ${check.name} function calls. Expected ` +
                  `${expected}, actual ${check.actual}.`);
    console.error(check.stack.split('\n').slice(2).join('\n'));
  }
  process.exitCode = 1;
});

function noop() {}

function wrap(fn, check) {
  checks.push(check);
  return function(...args) {
    check.actual++;
    return fn.apply(this, args);
  };
}

/**
 * Returns a function that calls `fn`, and that must be called exactly
 * `exact` times before the process exits.
 * @param {Function} [fn]
 * @param {number} [exact]
 * @returns {Function}
 */
function mustCall(fn = noop, exact = 1) {
  if (typeof fn === 'number') {
    exact = fn;
    fn = noop;
  }
  return wrap(fn, {
    name: fn.name || '<anonymous>',
    exact,
    minimum: undefined,
    actual: 0,
    stack: new Error().stack,
  });
}

/**
 * Like mustCall(), but the function must be called at least `minimum` times.
 * @param {Function} [fn]
 * @param {number} [minimum]
 * @returns {Function}
 */
function mustCallAtLeast(fn = noop, minimum = 1) {
  if (typeof fn === 'number') {
    minimum = fn;
    fn = noop;
  }
  return wrap(fn, {
    name: fn.name || '<anonymous>',
    exact: undefined,
    minimum,
    actual: 0,
    stack: new Error().stack,
  });
}

/**
 * Returns a function that fails the test if it is ever called.
 * @param {string} [message]
 * @returns {Function}
 */
function mustNotCall(message = 'function should not have been called') {
  return function mustNotCall(...args) {
    assert.fail(`${message}, called with ${args.length} argument(s)`);
  };
}

module.exports = {
  mustCall,
  mustCallAtLeast,
  mustNotCall,
};
