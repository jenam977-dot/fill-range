'use strict';

const assert = require('assert');
const fill = require('..');

describe('invalid ranges', () => {
  it('should return an empty array when options.strict is not true', () => {
    assert.deepEqual(fill('1', '0f'), []);
    assert.deepEqual(fill('1', '10', 'ff'), []);
    assert.deepEqual(fill('1', '10.f'), []);
    assert.deepEqual(fill('1', '10f'), []);
    assert.deepEqual(fill('1', '20', '2f'), []);
    assert.deepEqual(fill('1', '20', 'f2'), []);
    assert.deepEqual(fill('1', '2f'), []);
    assert.deepEqual(fill('1', '2f', '2'), []);
    assert.deepEqual(fill('1', 'f2'), []);
    assert.deepEqual(fill('1', 'ff'), []);
    assert.deepEqual(fill('1', 'ff', '2'), []);
    assert.deepEqual(fill('1.1', '2.1'), []);
    assert.deepEqual(fill('1.2', '2'), []);
    assert.deepEqual(fill('1.20', '2'), []);
  });

  it('should return an empty array for non-integer numeric endpoints', () => {
    assert.deepEqual(fill(1.5, 3), []);
    assert.deepEqual(fill(1, 2.5), []);
    assert.deepEqual(fill(NaN, 5), []);
    assert.deepEqual(fill(1, NaN), []);
    assert.deepEqual(fill(Infinity, 5), []);
    assert.deepEqual(fill(1, -Infinity), []);
  });

  it('should throw for non-integer numeric endpoints when `strictRanges` is true', () => {
    assert.throws(() => fill(1.5, 3, { strictRanges: true }), /Invalid range arguments/);
    assert.throws(() => fill(NaN, 5, { strictRanges: true }), /Invalid range arguments/);
  });
});
