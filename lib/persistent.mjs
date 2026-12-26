// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import collections from './persistent.js';

export default collections;

export const {
  PersistentList,
  PersistentListBuilder,
  PersistentMap,
  PersistentMapBuilder,
  PersistentSet,
  PersistentSetBuilder,
} = collections;
