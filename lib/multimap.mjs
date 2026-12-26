// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import collections from './multimap.js';

export default collections;

export const {
  BiMap,
  Counter,
  KeyIndex,
  MultiMap,
  SetMultiMap,
} = collections;
