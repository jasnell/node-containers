# Samples

Short programs that show how each structure is best used, on a realistic task,
and why it fits that task better than the usual alternative. Each one prints
what it does and checks its claims with `node:assert`, so they stay correct:
`test/samples.test.js` runs them all.

Run one from the root of the repository, where the package can import itself:

```sh
node samples/cache-memoize.mjs
```

| Sample                                                                 | Structures                                           | Shows                                                           |
| ---------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------- |
| [`ringbuffer-work-queue.mjs`](./ringbuffer-work-queue.mjs)             | `RingBuffer`                                         | A bounded FIFO queue that rejects work when full, with retries  |
| [`ringbuffer-recent-history.mjs`](./ringbuffer-recent-history.mjs)     | `SlidingWindow`, `Float64RingBuffer`                 | The last _n_ log lines, and a moving average and percentile     |
| [`cache-memoize.mjs`](./cache-memoize.mjs)                             | `LRUCache`                                           | Caching promises: shared requests, a TTL, no cached failures    |
| [`cache-sieve.mjs`](./cache-sieve.mjs)                                 | `SieveCache`, `LRUCache`                             | Why SIEVE keeps popular entries through a scan                  |
| [`range-leaderboard.mjs`](./range-leaderboard.mjs)                     | `FenwickTree`                                        | Ranks and percentiles of scores that keep changing              |
| [`range-segment.mjs`](./range-segment.mjs)                             | `Float64SegmentTree`, `SegmentTree`                  | Range minimums, and a custom combine function                   |
| [`range-set.mjs`](./range-set.mjs)                                     | `RangeSet`, `BigIntRangeSet`                         | Missing parts of a download, and blocked IPv6 networks          |
| [`range-bookings.mjs`](./range-bookings.mjs)                           | `IntervalTree`                                       | Conflicting bookings, and what is on at a time                  |
| [`heap-shortest-paths.mjs`](./heap-shortest-paths.mjs)                 | `IndexedPriorityQueue`                               | Dijkstra's algorithm with priorities lowered in place           |
| [`heap-top-k.mjs`](./heap-top-k.mjs)                                   | `Float64PriorityQueue`, `PriorityQueue`              | The _k_ largest of a stream, and jobs by deadline               |
| [`disjointset-groups.mjs`](./disjointset-groups.mjs)                   | `KeyedDisjointSet`, `DisjointSet`                    | Merging accounts that share emails, and counting islands        |
| [`persistent-undo.mjs`](./persistent-undo.mjs)                         | `PersistentMap`                                      | Undo and redo with versions that share their entries            |
| [`persistent-list-undo.mjs`](./persistent-list-undo.mjs)               | `PersistentList`                                     | Undo for the lines of a text, and moving parts of it            |
| [`sortedmap-time-series.mjs`](./sortedmap-time-series.mjs)             | `SortedMap`                                          | Time ranges, the latest at a time, and expiring old entries     |
| [`sortedmap-order-book.mjs`](./sortedmap-order-book.mjs)               | `SortedMap`                                          | A comparator for descending order, and changing while iterating |
| [`linkedlist-idle-connections.mjs`](./linkedlist-idle-connections.mjs) | `LinkedList`                                         | Handles that move and remove items in constant time             |
| [`pool-scratch-buffers.mjs`](./pool-scratch-buffers.mjs)               | `ObjectPool`                                         | Reusing large buffers, with `using` and with `finally`          |
| [`multimap-index.mjs`](./multimap-index.mjs)                           | `MultiMap`, `SetMultiMap`                            | Repeated header fields, and a tag index                         |
| [`multimap-bimap-counter.mjs`](./multimap-bimap-counter.mjs)           | `BiMap`, `Counter`                                   | Sessions looked up by user, and the most common words           |
| [`multimap-keyindex.mjs`](./multimap-keyindex.mjs)                     | `KeyIndex`, `BitSet`                                 | Group-by with typed arrays, and walking a graph                 |
| [`bitset-ids.mjs`](./bitset-ids.mjs)                                   | `BitSet`                                             | Allocating the lowest free id, and combining audiences          |
| [`bitset-search-index.mjs`](./bitset-search-index.mjs)                 | `CompressedBitSet`                                   | Finding documents by words and filters, and storing the index   |
| [`filter-skip-lookups.mjs`](./filter-skip-lookups.mjs)                 | `BloomFilter`, `BinaryFuseFilter`                    | Avoiding slow lookups of absent keys, and sharing a filter      |
| [`sketch-analytics.mjs`](./sketch-analytics.mjs)                       | `HyperLogLog`, `ProgressiveSketch`, `CountMinSketch` | Weekly distinct visitors from daily sketches, and page views    |
| [`sketch-hot-clients.mjs`](./sketch-hot-clients.mjs)                   | `TopK`                                               | The busiest clients by requests and bytes, in fixed memory      |
| [`trie-autocomplete.mjs`](./trie-autocomplete.mjs)                     | `Trie`, `FrozenTrie`                                 | Suggestions by prefix, and the longest matching prefix          |
| [`trie-router.mjs`](./trie-router.mjs)                                 | `PatternTrie`                                        | URL routing with parameters, by HTTP method                     |
| [`trie-topics.mjs`](./trie-topics.mjs)                                 | `PatternTrie`                                        | MQTT topic filters and delivering to subscribers                |
| [`weak-documents.mjs`](./weak-documents.mjs)                           | `WeakValueMap`, `IterableWeakSet`                    | One object per open document, and which views are still used    |
