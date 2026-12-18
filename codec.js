// Hamming(7,4) with even parity. Positions in the UI start at 1.
const checks = [1, 2, 4];
const dataPositions = [3, 5, 6, 7];

function parity(word, mask) {
  return word.reduce((sum, bit, index) =>
    ((index + 1) & mask) ? sum ^ bit : sum, 0);
}

function encode(data) {
  if (!/^[01]{4}$/.test(data)) throw new Error('Enter four binary digits');
  const word = Array(7).fill(0);
  dataPositions.forEach((p, i) => word[p - 1] = Number(data[i]));
  for (const mask of checks) word[mask - 1] = parity(word, mask);
  return word;
}

function decode(received) {
  // Each failed check contributes one binary digit of the error position.
  const failed = checks.filter(mask => parity(received, mask));
  const syndrome = failed.reduce((sum, mask) => sum + mask, 0);
  const corrected = received.slice();
  if (syndrome) corrected[syndrome - 1] ^= 1;
  const data = dataPositions.map(p => corrected[p - 1]).join('');
  return { failed, syndrome, corrected, data };
}

if (typeof module !== 'undefined') module.exports = { encode, decode };
