import assert from 'assert';
import utils from '../../../lib/utils.js';

describe('utils::forEach', function () {
  it('should iterate over an array', function () {
    const arr = [1, 2, 3];
    const result = [];
    utils.forEach(arr, function (val, i, obj) {
      result.push({val, i, obj});
    });
    assert.deepStrictEqual(result, [
      {val: 1, i: 0, obj: arr},
      {val: 2, i: 1, obj: arr},
      {val: 3, i: 2, obj: arr}
    ]);
  });

  it('should iterate over an object', function () {
    const obj = {a: 1, b: 2};
    const result = [];
    utils.forEach(obj, function (val, key, o) {
      result.push({val, key, o});
    });
    assert.deepStrictEqual(result, [
      {val: 1, key: 'a', o: obj},
      {val: 2, key: 'b', o: obj}
    ]);
  });

  it('should iterate over an object with allOwnKeys=true', function () {
    const obj = {a: 1};
    Object.defineProperty(obj, 'b', {
      value: 2,
      enumerable: false
    });
    const result = [];
    utils.forEach(obj, function (val, key, o) {
      result.push({val, key});
    }, {allOwnKeys: true});

    // Order is not guaranteed but keys should be present
    const keys = result.map(r => r.key).sort();
    assert.deepStrictEqual(keys, ['a', 'b']);
    assert.deepStrictEqual(result.find(r => r.key === 'b').val, 2);
  });

  it('should not iterate over null or undefined', function () {
    let count = 0;
    utils.forEach(null, () => count++);
    utils.forEach(undefined, () => count++);
    assert.strictEqual(count, 0);
  });

  it('should treat non-object/non-array as a single element array', function () {
    const val = 123;
    const result = [];
    utils.forEach(val, function (v, i, obj) {
      result.push({v, i, obj});
    });
    assert.deepStrictEqual(result, [
      {v: 123, i: 0, obj: [123]}
    ]);
  });
});
