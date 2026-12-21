// ESM entry point. Re-exports the CommonJS implementation, so that `import`
// and `require()` share a single instance of the module.

import containers from './multimap.js';

export default containers;

export const {
  BiMap,
  Counter,
  MultiMap,
} = containers;
