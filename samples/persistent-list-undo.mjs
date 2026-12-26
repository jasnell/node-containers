// Undo and redo for an ordered document, with a PersistentList.
//
// The lines of a text are inserted, removed and moved all the time. A history of
// arrays would copy all lines for each of these changes. A PersistentList only
// copies the few nodes that change, wherever in the text that is.

import assert from 'node:assert/strict';
import { PersistentList } from '@nodejs/collections/persistent';

class Editor {
  #history;
  #position = 0;

  constructor(text) {
    this.#history = [PersistentList.from(text.split('\n'))];
  }

  get lines() {
    return this.#history[this.#position];
  }

  #commit(lines) {
    if (lines === this.lines) return; // Nothing changed.
    this.#history.length = this.#position + 1; // Drop the redo states.
    this.#history.push(lines);
    this.#position++;
  }

  // Replaces `count` lines from `line`.
  replace(line, count, ...lines) {
    this.#commit(this.lines.splice(line, count, ...lines));
  }

  // Moves the lines from `start` to `end` to the end of the text. The result
  // shares the lines of all three parts, so they are not copied.
  moveToEnd(start, end) {
    const { lines } = this;
    this.#commit(lines.slice(0, start)
      .concat(lines.slice(end))
      .concat(lines.slice(start, end)));
  }

  undo() {
    if (this.#position > 0) this.#position--;
  }

  redo() {
    if (this.#position < this.#history.length - 1) this.#position++;
  }
}

const text = Array.from({ length: 10_000 }, (_, i) => `line ${i}`).join('\n');
const editor = new Editor(text);
const saved = editor.lines; // A snapshot that nothing can change.

editor.replace(5000, 1, 'a new line', 'and another one');
editor.moveToEnd(0, 3000);
console.log('lines:', editor.lines.size);
console.log('first:', editor.lines.at(0), '- last:', editor.lines.at(-1));
assert.strictEqual(editor.lines.size, 10_001);
assert.strictEqual(editor.lines.at(2000), 'a new line');
assert.strictEqual(editor.lines.at(-1), 'line 2999');

editor.undo();
editor.undo();
assert.strictEqual(editor.lines, saved);
assert.strictEqual(editor.lines.toArray().join('\n'), text);
editor.redo();
assert.strictEqual(editor.lines.at(5001), 'and another one');

// A thousand edits all over the text, each of which can be undone.
const start = editor.lines;
for (let i = 0; i < 1000; i++) {
  editor.replace((i * 7919) % 10_000, 0, `inserted ${i}`);
}
console.log('after 1000 insertions:', editor.lines.size);
assert.strictEqual(editor.lines.size, 11_001);
for (let i = 0; i < 1000; i++) editor.undo();
assert.strictEqual(editor.lines, start);
