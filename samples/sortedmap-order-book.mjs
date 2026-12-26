// An order book: two SortedMaps with opposite orders.
//
// Bids are kept from the highest price down, with a comparator, and asks from
// the lowest price up, with the default order. The best price on each side is
// then first(), and matching walks each side from its best price.

import assert from 'node:assert/strict';
import { SortedMap } from '@nodejs/collections/sortedmap';

const bids = new SortedMap(undefined, { compare: (a, b) => b - a });
const asks = new SortedMap();

function add(book, price, quantity) {
  book.set(price, (book.get(price) ?? 0) + quantity);
}

add(bids, 99.5, 10);
add(bids, 100, 5);
add(bids, 98, 20);
add(asks, 101, 7);
add(asks, 100.5, 3);
add(asks, 103, 10);

console.log('best bid:', bids.first(), 'best ask:', asks.first());
assert.deepStrictEqual(bids.first(), [100, 5]);
assert.deepStrictEqual(asks.first(), [100.5, 3]);

// A market buy of 8 takes the cheapest asks first.
function buy(quantity) {
  const fills = [];
  for (const [price, available] of asks) {
    if (quantity === 0) break;
    const take = Math.min(quantity, available);
    fills.push([price, take]);
    quantity -= take;
    // Changing the map during iteration is allowed: the iterator continues
    // after the last key it returned.
    if (take === available) asks.delete(price);
    else asks.set(price, available - take);
  }
  return fills;
}
const fills = buy(8);
console.log('fills:', fills);
assert.deepStrictEqual(fills, [[100.5, 3], [101, 5]]);
assert.deepStrictEqual(asks.first(), [101, 2]);

// Total bid quantity at 99 or better (99 and above, in the bids' order).
let depth = 0;
for (const quantity of bids.valuesBetween(undefined, 99, { bounds: '[]' })) {
  depth += quantity;
}
assert.strictEqual(depth, 15);
