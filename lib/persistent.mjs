// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import containers from './persistent.js';

export default containers;

export const {
  PersistentMap,
  PersistentMapBuilder,
  PersistentSet,
  PersistentSetBuilder,
} = containers;
