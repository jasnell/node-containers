// Routing requests with a PatternTrie.
//
// A PatternTrie finds the most specific pattern that matches a path, in time
// that depends on the length of the path rather than the number of routes:
// literal segments win over parameters, which win over a '*' tail. match()
// fills a reusable array with the captured text and allocates nothing else;
// lookup() returns the parameters by name. A select function chooses among
// the handlers of a route, here by HTTP method, and falls back to a less
// specific route when none applies.

import assert from 'node:assert/strict';
import { PatternTrie } from '@nodejs/collections/trie';

const routes = new PatternTrie();
const route = (method, pattern, handler) => {
  const handlers = routes.get(pattern) ?? {};
  handlers[method] = handler;
  routes.set(pattern, handlers);
};
route('GET', '/users', 'listUsers');
route('POST', '/users', 'createUser');
route('GET', '/users/:id', 'showUser');
route('GET', '/users/me', 'showMe');
route('GET', '/users/:id/posts/:post', 'showPost');
route('GET', '/static/*', 'serveFile');
route('DELETE', '/*', 'deleteAnything');

function dispatch(method, path) {
  const result = routes.lookup(path, (handlers) => handlers[method]);
  if (result === undefined) return '404';
  return `${result.value} ${JSON.stringify({ ...result.params })}`;
}

console.log(dispatch('GET', '/users/me'));
console.log(dispatch('GET', '/users/42/posts/7'));
console.log(dispatch('GET', '/static/css/site.css'));
console.log(dispatch('DELETE', '/users/42'));
assert.strictEqual(dispatch('GET', '/users/me'), 'showMe {}');
assert.strictEqual(dispatch('DELETE', '/users/42'),
                   'deleteAnything {"*":"users/42"}');
assert.strictEqual(dispatch('PUT', '/users'), '404');

// The fast path: match() with a captures array that is reused.
const captures = [];
const handlers = routes.match('/users/42/posts/7', captures);
assert.strictEqual(handlers.GET, 'showPost');
assert.deepStrictEqual(captures, ['42', '7']);
