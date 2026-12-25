// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import structures from './persistent.js';

export default structures;

export const {
  PersistentList,
  PersistentListBuilder,
  PersistentMap,
  PersistentMapBuilder,
  PersistentSet,
  PersistentSetBuilder,
} = structures;
