/**
 * Prefix trees with string keys, and a trie of patterns with wildcards that
 * finds the pattern that matches a path.
 * @module @nodejs/collections/trie
 */

/** An iterator of a {@link Trie}, in key order. It is live. */
export interface TrieIterator<T>
  extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
  [Symbol.iterator](): TrieIterator<T>;
  readonly [Symbol.toStringTag]: 'Trie Iterator';
}

/** An iterator of a {@link FrozenTrie}, in key order. */
export interface FrozenTrieIterator<T>
  extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
  [Symbol.iterator](): FrozenTrieIterator<T>;
  readonly [Symbol.toStringTag]: 'FrozenTrie Iterator';
}

/** An iterator of a {@link PatternTrie}, in insertion order. It is live. */
export interface PatternTrieIterator<T>
  extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
  [Symbol.iterator](): PatternTrieIterator<T>;
  readonly [Symbol.toStringTag]: 'PatternTrie Iterator';
}

/**
 * A mutable radix trie that maps string keys to values. Keys are iterated in
 * ascending order of their UTF-16 code units.
 */
export class Trie<V = unknown> {
  /**
   * @param entries `[key, value]` pairs to add, as for `new Map()`. When a
   *   key appears more than once, the last value is kept.
   */
  constructor(entries?: Iterable<readonly [string, V]> | null);

  /** The number of keys. */
  readonly size: number;

  /** Removes all keys. */
  clear(): void;

  /** Removes `key`. Returns `true` if the trie had the key. */
  delete(key: string): boolean;

  /** Returns the `[key, value]` pairs, in key order. */
  entries(): TrieIterator<[string, V]>;

  /** Returns the `[key, value]` pairs for the keys that start with `prefix`. */
  entriesWithPrefix(prefix: string): TrieIterator<[string, V]>;

  /** Calls `callback` for each key, in key order. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: string, trie: Trie<V>) => void,
    thisArg?: This,
  ): void;

  /**
   * Returns a {@link FrozenTrie} with the same entries. Later changes to the
   * trie do not affect it.
   */
  freeze(): FrozenTrie<V>;

  /** Returns the value of `key`, or `undefined`. */
  get(key: string): V | undefined;

  has(key: string): boolean;

  /** Returns `true` if any key starts with `prefix`. */
  hasPrefix(prefix: string): boolean;

  /** Returns the keys, in key order. */
  keys(): TrieIterator<string>;

  /** Returns the keys that start with `prefix`, in key order, lazily. */
  keysWithPrefix(prefix: string): TrieIterator<string>;

  /**
   * Returns the longest key that is a prefix of `text` and its value, as a
   * `[key, value]` pair, or `undefined`.
   */
  longestPrefixEntry(text: string): [string, V] | undefined;

  /**
   * Returns the longest key that is a prefix of `text`, or `undefined`. A
   * key that is equal to `text` is a prefix of it.
   */
  longestPrefixOf(text: string): string | undefined;

  /** Sets the value for `key`, and returns the trie. */
  set(key: string, value: V): this;

  /** Returns the values, in key order. */
  values(): TrieIterator<V>;

  /** Returns the values of the keys that start with `prefix`, in key order. */
  valuesWithPrefix(prefix: string): TrieIterator<V>;

  /** The same function as `entries()`. */
  [Symbol.iterator](): TrieIterator<[string, V]>;

  readonly [Symbol.toStringTag]: 'Trie';
}

/**
 * An immutable trie, more compact and faster to search than a {@link Trie}.
 * It has the same read methods, and no `set()`, `delete()` or `clear()`.
 */
export class FrozenTrie<V = unknown> {
  /**
   * The same as {@link FrozenTrie.from}.
   * @param entries `[key, value]` pairs. When a key appears more than once,
   *   the last value is kept.
   */
  constructor(entries?: Iterable<readonly [string, V]> | null);

  /**
   * Creates a `FrozenTrie` from `[key, value]` pairs. When a key appears
   * more than once, the last value is kept.
   */
  static from<V>(entries: Iterable<readonly [string, V]>): FrozenTrie<V>;

  /** The number of keys. */
  readonly size: number;

  /** Returns the `[key, value]` pairs, in key order. */
  entries(): FrozenTrieIterator<[string, V]>;

  /** Returns the `[key, value]` pairs for the keys that start with `prefix`. */
  entriesWithPrefix(prefix: string): FrozenTrieIterator<[string, V]>;

  /** Calls `callback` for each key, in key order. */
  forEach<This = undefined>(
    callback: (this: This, value: V, key: string, frozenTrie: FrozenTrie<V>) => void,
    thisArg?: This,
  ): void;

  /** Returns the value of `key`, or `undefined`. */
  get(key: string): V | undefined;

  has(key: string): boolean;

  /** Returns `true` if any key starts with `prefix`. */
  hasPrefix(prefix: string): boolean;

  /** Returns the keys, in key order. */
  keys(): FrozenTrieIterator<string>;

  /** Returns the keys that start with `prefix`, in key order. */
  keysWithPrefix(prefix: string): FrozenTrieIterator<string>;

  /**
   * Returns the longest key that is a prefix of `text` and its value, as a
   * `[key, value]` pair, or `undefined`.
   */
  longestPrefixEntry(text: string): [string, V] | undefined;

  /** Returns the longest key that is a prefix of `text`, or `undefined`. */
  longestPrefixOf(text: string): string | undefined;

  /** Returns the values, in key order. */
  values(): FrozenTrieIterator<V>;

  /** Returns the values of the keys that start with `prefix`, in key order. */
  valuesWithPrefix(prefix: string): FrozenTrieIterator<V>;

  /** The same function as `entries()`. */
  [Symbol.iterator](): FrozenTrieIterator<[string, V]>;

  readonly [Symbol.toStringTag]: 'FrozenTrie';
}

/** Options of a parameter token, shared by both forms of {@link ParamToken}. */
interface ParamTokenBase {
  type: 'param';
  /**
   * If given, the text must match it, as by `RegExp.prototype.exec()`. It is
   * not anchored. The trie keeps a copy without the `g` and `y` flags.
   */
  pattern?: RegExp;
  /**
   * The minimum length of each capture.
   * @default 1
   */
  minLength?: number;
  /**
   * The maximum length of each capture, or `Infinity`.
   * @default Infinity
   */
  maxLength?: number;
  /**
   * A 32-bit integer. Parameters are tried from the highest priority down.
   * @default 0
   */
  priority?: number;
}

/** A parameter that captures its whole text under `name`. */
export interface NamedParamToken extends ParamTokenBase {
  /** The key of the capture, which is the whole text. */
  name: string;
  names?: undefined;
}

/**
 * A parameter whose captures are the capture groups of `pattern`, which
 * must have one group for each name.
 */
export interface MultiParamToken extends ParamTokenBase {
  /**
   * The keys of the captures. A group that does not take part in the match
   * captures `undefined`.
   */
  names: readonly string[];
  pattern: RegExp;
  name?: undefined;
}

/**
 * A parameter, which matches the text from its position to the next
 * separator, or to the end of the path. Give either `name` or `names`.
 */
export type ParamToken = NamedParamToken | MultiParamToken;

/**
 * A tail wildcard, which matches the rest of the path, including
 * separators. It must be the last token.
 */
export interface TailToken {
  type: 'tail';
  /** The key of the capture. */
  name: string;
  /**
   * `1`, or `0` to also match when the path ends just before the separator
   * in front of the tail.
   * @default 1
   */
  minSegments?: 0 | 1;
}

/**
 * A token of a parsed pattern: a string is literal text, which can include
 * separators.
 */
export type PatternToken = string | ParamToken | TailToken;

/**
 * A function that parses a pattern into tokens, given as the `syntax` option
 * of a {@link PatternTrie}. It is called with each pattern that is added.
 */
export type SyntaxFunction = (pattern: string) => readonly PatternToken[];

/** The wildcard syntax of a {@link PatternTrie}. */
export type PatternSyntax = 'path' | 'mqtt' | SyntaxFunction;

/** How the literal parts of patterns are compared. */
export type CaseFolding = 'none' | 'ascii';

/** Options for `new PatternTrie()`. */
export interface PatternTrieOptions {
  /**
   * A single UTF-16 code unit that separates segments.
   * @default '/'
   */
  separator?: string;
  /**
   * `'path'`, `'mqtt'`, or a function that parses patterns.
   * @default 'path'
   */
  syntax?: PatternSyntax;
  /**
   * `'none'`, or `'ascii'` to match the ASCII letters in literals in either
   * case.
   * @default 'none'
   */
  caseFolding?: CaseFolding;
}

/**
 * Called for the patterns that match a path, from the most specific, until
 * it returns a value other than `undefined`, which becomes the result.
 */
export type SelectFunction<V, R> = (value: V, pattern: string) => R | undefined;

/** The result of `patternTrie.lookup()`. */
export interface PatternTrieLookupResult<T> {
  /** The pattern that matched. */
  pattern: string;
  /** Its value, or what `select` returned for it. */
  value: T;
  /**
   * Maps the key of each wildcard to the text that it matched, or to
   * `undefined` if it matched nothing. It inherits no properties: its prototype
   * is an empty, frozen object.
   */
  params: Record<string, string | undefined>;
}

/**
 * A map from patterns with wildcards to values, which finds the pattern that
 * matches a path, such as a URL route or an MQTT topic filter. Patterns are
 * kept in insertion order.
 */
export class PatternTrie<V = unknown> {
  /**
   * @param entries `[pattern, value]` pairs to add. When a pattern appears
   *   more than once, the last value is kept.
   */
  constructor(
    entries?: Iterable<readonly [string, V]> | null,
    options?: PatternTrieOptions,
  );

  /** How the literal parts of patterns are compared. */
  readonly caseFolding: CaseFolding;
  /** The separator of segments. */
  readonly separator: string;
  /** The number of patterns. */
  readonly size: number;
  /** `'path'`, `'mqtt'`, or the syntax function. */
  readonly syntax: PatternSyntax;

  /** Removes all patterns. */
  clear(): void;

  /** Removes `pattern`. Returns `true` if the trie had the pattern. */
  delete(pattern: string): boolean;

  /** Returns the `[pattern, value]` pairs, in insertion order. */
  entries(): PatternTrieIterator<[string, V]>;

  /** Calls `callback` for each pattern, in insertion order. */
  forEach<This = undefined>(
    callback: (this: This, value: V, pattern: string, patternTrie: PatternTrie<V>) => void,
    thisArg?: This,
  ): void;

  /**
   * Returns the value of `pattern`, looked up by its text, or `undefined`.
   * Use `match()` to find the pattern that matches a path.
   */
  get(pattern: string): V | undefined;

  has(pattern: string): boolean;

  /** Returns the patterns, in insertion order. */
  keys(): PatternTrieIterator<string>;

  /**
   * Finds the pattern that matches `path`, like `match()`, and returns it
   * with its value and captures, or `undefined` if none does.
   */
  lookup(path: string): PatternTrieLookupResult<V> | undefined;
  lookup<R>(path: string, select: SelectFunction<V, R>): PatternTrieLookupResult<R> | undefined;

  /**
   * Returns the value of the most specific pattern that matches `path`, or
   * `undefined`. If a pattern matches, `captures` is set to the text that
   * each of its wildcards matched, in order.
   */
  match(path: string, captures?: (string | undefined)[]): V | undefined;
  /**
   * Returns what `select` returned for the most specific pattern that it
   * accepts, or `undefined`.
   */
  match<R>(
    path: string,
    captures: (string | undefined)[] | undefined,
    select: SelectFunction<V, R>,
  ): R | undefined;

  /**
   * Returns `[pattern, value]` pairs for all the patterns that match `path`,
   * most specific first.
   */
  matchAll(path: string): [string, V][];

  /**
   * Adds `pattern`, or changes its value if the trie already has it, and
   * returns the trie. Throws `ERR_INVALID_ARG_VALUE` for an invalid pattern.
   */
  set(pattern: string, value: V): this;

  /** Returns the values, in insertion order. */
  values(): PatternTrieIterator<V>;

  /** The same function as `entries()`. */
  [Symbol.iterator](): PatternTrieIterator<[string, V]>;

  readonly [Symbol.toStringTag]: 'PatternTrie';
}

// Only the declarations marked `export` above are exports of the module.
export {};
