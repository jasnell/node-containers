// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import structures from './sortedmap.js';

export default structures;

export const {
  SortedMap,
  SortedSet,
} = structures;
