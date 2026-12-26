// Sharing objects while they are in use, without deciding when they are not.
//
// An editor must have one object for each open document, or two views of the same
// file would not see the changes of each other. A Map from path to document
// would keep every document that was ever opened. A WeakValueMap finds the
// document while any view uses it, and forgets it after that.
//
// The views that show a document are in an IterableWeakSet, so that a document
// can notify them, but does not keep a view alive that was not closed.

import assert from 'node:assert/strict';
import { setImmediate } from 'node:timers/promises';
import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import { IterableWeakSet, WeakValueMap } from '@nodejs/collections/weak';

const documents = new WeakValueMap();
let reads = 0;

class Document {
  text = '';
  views = new IterableWeakSet();

  static open(path) {
    let document = documents.get(path);
    if (document === undefined) {
      reads++;
      document = new Document();
      documents.set(path, document);
    }
    return document;
  }

  append(text) {
    this.text += text;
    for (const view of this.views) view.render();
  }
}

class View {
  shown = '';

  constructor(path) {
    this.document = Document.open(path);
    this.document.views.add(this);
  }

  render() {
    this.shown = this.document.text;
  }
}

const tabs = new Map([
  ['left', new View('/notes.txt')],
  ['right', new View('/notes.txt')],
  ['other', new View('/todo.txt')],
]);
tabs.get('left').document.append('hello');
console.log('the other view shows:', tabs.get('right').shown);
assert.strictEqual(tabs.get('right').shown, 'hello');
assert.strictEqual(reads, 2);
assert.deepStrictEqual([...documents.keys()], ['/notes.txt', '/todo.txt']);

// Only this sample needs to call the garbage collector itself, to show what
// happens. A value that was read stays alive until the current job ends, so wait
// for the next one first.
setFlagsFromString('--expose-gc');
const gc = runInNewContext('gc');
async function collectGarbage() {
  await setImmediate();
  gc();
}

tabs.delete('left');
tabs.delete('other');
await collectGarbage();
console.log('views of the notes:', tabs.get('right').document.views.count());
console.log('open documents:', [...documents.keys()]);
assert.strictEqual(tabs.get('right').document.views.count(), 1);
assert.deepStrictEqual([...documents.keys()], ['/notes.txt']);

// The document is still shared, because one view uses it.
assert.strictEqual(Document.open('/notes.txt'), tabs.get('right').document);
assert.strictEqual(reads, 2);

tabs.delete('right');
await collectGarbage();
assert.strictEqual(documents.has('/notes.txt'), false);
assert.strictEqual(Document.open('/notes.txt').text, '');
console.log('files read:', reads);
assert.strictEqual(reads, 3);
