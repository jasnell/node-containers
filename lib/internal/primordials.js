'use strict';

// A userland equivalent of the subset of Node.js core's `primordials` that
// this package uses.
//
// Node.js core captures references to built-in functions and prototypes at
// startup so that internal code is not affected by user code that later
// modifies globals (e.g. `Array.prototype.push = ...`). This module does the
// same at module load time, under the same names core uses, so that the code
// can be vendored into Node.js core unchanged.
//
// The implementation of uncurryThis() follows
// lib/internal/per_context/primordials.js in Node.js core.

// `uncurryThis` is equivalent to `func => Function.prototype.call.bind(func)`.
const { bind, call } = Function.prototype;
const uncurryThis = bind.bind(call);

const primordials = {
  __proto__: null,

  ArrayIsArray: Array.isArray,
  ArrayPrototypeIncludes: uncurryThis(Array.prototype.includes),
  ArrayPrototypeIndexOf: uncurryThis(Array.prototype.indexOf),
  ArrayPrototypeJoin: uncurryThis(Array.prototype.join),
  ArrayPrototypeMap: uncurryThis(Array.prototype.map),
  ArrayPrototypePush: uncurryThis(Array.prototype.push),
  ArrayPrototypeSlice: uncurryThis(Array.prototype.slice),
  ArrayPrototypeSplice: uncurryThis(Array.prototype.splice),
  Error,
  ErrorCaptureStackTrace: Error.captureStackTrace,
  JSONStringify: JSON.stringify,
  MathAbs: Math.abs,
  NumberIsInteger: Number.isInteger,
  NumberIsNaN: Number.isNaN,
  NumberMAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER,
  NumberMIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER,
  ObjectDefineProperty: Object.defineProperty,
  ObjectFreeze: Object.freeze,
  RangeError,
  RegExpPrototypeExec: uncurryThis(RegExp.prototype.exec),
  String,
  StringPrototypeEndsWith: uncurryThis(String.prototype.endsWith),
  StringPrototypeIncludes: uncurryThis(String.prototype.includes),
  StringPrototypeIndexOf: uncurryThis(String.prototype.indexOf),
  StringPrototypeSlice: uncurryThis(String.prototype.slice),
  StringPrototypeToLowerCase: uncurryThis(String.prototype.toLowerCase),
  SymbolFor: Symbol.for,
  TypeError,
};

module.exports = Object.freeze(primordials);
