const assert = require('node:assert/strict');
const { encode, decode } = require('./codec');
assert.equal(encode('1011').join(''), '0110011');
assert.throws(() => encode('1020'));
for (let n = 0; n < 16; n++) {
  const message = n.toString(2).padStart(4, '0');
  const word = encode(message);
  for (let error = 0; error <= 7; error++) {
    const received = word.slice();
    if (error) received[error - 1] ^= 1;
    const result = decode(received);
    assert.equal(result.syndrome, error);
    assert.deepEqual(result.corrected, word);
    assert.equal(result.data, message);
  }
}
console.log('All 128 transmission cases passed.');
