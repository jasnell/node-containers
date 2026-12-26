// Undo and redo with a PersistentMap.
//
// set() and delete() return a new map and leave the old one unchanged, so an
// undo history is a list of maps. The versions share all the entries that did
// not change, so each one costs O(log n) memory instead of a full copy. For a
// batch of changes, withMutations() changes a private copy in place and then
// freezes it, which is faster than one set() per change.

import assert from 'node:assert/strict';
import { PersistentMap } from '@nodejs/collections/persistent';

class Document {
  #history = [new PersistentMap()];
  #position = 0;

  get state() {
    return this.#history[this.#position];
  }

  #commit(state) {
    if (state === this.state) return; // Nothing changed.
    this.#history.length = this.#position + 1; // Drop the redo states.
    this.#history.push(state);
    this.#position++;
  }

  set(field, value) {
    this.#commit(this.state.set(field, value));
  }

  replaceAll(fields) {
    this.#commit(this.state.withMutations((draft) => {
      for (const [field, value] of Object.entries(fields)) {
        draft.set(field, value);
      }
    }));
  }

  undo() {
    if (this.#position > 0) this.#position--;
  }

  redo() {
    if (this.#position < this.#history.length - 1) this.#position++;
  }
}

const doc = new Document();
doc.set('title', 'Draft');
doc.set('body', 'Hello');
const saved = doc.state; // A snapshot that nothing can change.
doc.replaceAll({ title: 'Final', author: 'Ana' });
console.log('now:', Object.fromEntries(doc.state));

doc.undo();
console.log('after undo:', Object.fromEntries(doc.state));
assert.strictEqual(doc.state, saved);
doc.redo();
assert.strictEqual(doc.state.get('title'), 'Final');

// Setting a field to the value it has returns the same map: no new version.
const before = doc.state;
doc.set('author', 'Ana');
assert.strictEqual(doc.state, before);
assert.deepStrictEqual(Object.fromEntries(saved),
                       { title: 'Draft', body: 'Hello' });
