// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import containers from './disjointset.js';

export default containers;

export const {
  DisjointSet,
  KeyedDisjointSet,
} = containers;
