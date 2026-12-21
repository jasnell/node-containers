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

const {
  getPrototypeOf: ReflectGetPrototypeOf,
} = Reflect;

// `uncurryThis` is equivalent to `func => Function.prototype.call.bind(func)`.
const { bind, call } = Function.prototype;
const uncurryThis = bind.bind(call);

const FunctionPrototypeCall = uncurryThis(call);

// %TypedArray%, the prototype of the typed array constructors.
const TypedArray = ReflectGetPrototypeOf(Uint8Array);

// %IteratorPrototype%, which is Iterator.prototype.
const IteratorPrototype =
  ReflectGetPrototypeOf(ReflectGetPrototypeOf([][Symbol.iterator]()));

const primordials = {
  __proto__: null,

  Array,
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
  Float64Array,
  FunctionPrototypeCall,
  IteratorPrototype,
  JSONStringify: JSON.stringify,
  MathAbs: Math.abs,
  MathClz32: Math.clz32,
  MathMin: Math.min,
  MathTrunc: Math.trunc,
  NumberIsInteger: Number.isInteger,
  NumberIsNaN: Number.isNaN,
  NumberMAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER,
  NumberMIN_SAFE_INTEGER: Number.MIN_SAFE_INTEGER,
  ObjectDefineProperty: Object.defineProperty,
  ObjectFreeze: Object.freeze,
  ObjectSetPrototypeOf: Object.setPrototypeOf,
  RangeError,
  RegExpPrototypeExec: uncurryThis(RegExp.prototype.exec),
  String,
  StringPrototypeEndsWith: uncurryThis(String.prototype.endsWith),
  StringPrototypeIncludes: uncurryThis(String.prototype.includes),
  StringPrototypeIndexOf: uncurryThis(String.prototype.indexOf),
  StringPrototypeSlice: uncurryThis(String.prototype.slice),
  StringPrototypeToLowerCase: uncurryThis(String.prototype.toLowerCase),
  SymbolFor: Symbol.for,
  SymbolIterator: Symbol.iterator,
  SymbolToStringTag: Symbol.toStringTag,
  TypeError,
  TypedArrayPrototypeSet: uncurryThis(TypedArray.prototype.set),
  TypedArrayPrototypeSubarray: uncurryThis(TypedArray.prototype.subarray),
};

module.exports = Object.freeze(primordials);
