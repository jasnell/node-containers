'use strict';

// Generates lib/internal/intervals_bigint.js from lib/internal/intervals.js,
// which explains why there are two. Run this with `npm run generate` after
// changing intervals.js.

const { readFileSync, writeFileSync } = require('node:fs');
const path = require('node:path');

const dir = path.resolve(__dirname, '..', 'lib', 'internal');
const output = path.join(dir, 'intervals_bigint.js');

const header = `'use strict';

// Generated from intervals.js by scripts/generate-bigint-intervals.js. Do not
// edit this file: change intervals.js, and run \`npm run generate\`.

/* eslint-disable @stylistic/indent */

`;

function generate() {
  const source = readFileSync(path.join(dir, 'intervals.js'), 'utf8');
  return header + source
    // Replaces the comment at the start.
    .slice(source.indexOf('const {'))
    .replaceAll('./interval_numbers', './interval_bigints')
    // Also in RangeSetIterator and IntervalTreeIterator, but not in
    // `rangeSet` and the like.
    .replaceAll(/\b(?=IntervalTree|RangeSet)/g, 'BigInt')
    // Types of bounds in comments. `size` stays a number.
    .replaceAll(/(?<!@type )\{number\}/g, '{bigint}')
    .replaceAll('[number, number', '[bigint, bigint')
    .replaceAll('an BigInt', 'a BigInt')
    .replaceAll('intervals of numbers', 'intervals of bigints');
}

if (require.main === module) writeFileSync(output, generate());

module.exports = { generate, output };
