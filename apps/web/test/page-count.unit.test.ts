import assert from 'node:assert/strict';
import test from 'node:test';
import { pageCount } from '../src/lib/page-count';

test('board and notification pagination only accepts whole page counts', () => {
  for (const value of [undefined, '1.5', 'Infinity', '-2', 'bad']) {
    assert.equal(pageCount(value), 1);
  }
  assert.equal(pageCount('3'), 3);
  assert.equal(pageCount('11'), 10);
});
