# Bitfix • Hamming (7,4) visualizer

How can a receiver locate a corrupted bit without seeing the original message? Bitfix lets you change the message, introduce a single error and follow the three parity checks that identify it.

## Run locally

Open `index.html` in a web browser. The app runs offline using plain HTML, CSS and JavaScript. No installation or build step is required.

## Try the demo

1. Click **Reset demo**. The input is `1011`.
2. Click **Clear error** to see the transmitted word `0110011`.
3. Click position 5. The received word becomes `0110111`.
4. Read the check results below.

| Check | Positions | Number of ones | Result |
| --- | --- | --- | --- |
| P1 | 1, 3, 5, 7 | 3 | Fail |
| P2 | 2, 3, 6, 7 | 4 | Pass |
| P4 | 4, 5, 6, 7 | 3 | Fail |

Even parity means each group should contain an even number of ones. Add the failed check numbers to get 4 + 1 = 5. Flipping bit 5 back restores the word. Reading positions 3, 5, 6 and 7 recovers `1011`.

**Experiment** — Flip position 4 instead. Only P4 fails because the flipped bit is itself a parity bit.

## How it works

- `codec.js` implements encoding and decoding. Each check selects positions using a bitwise AND and computes parity using XOR.
- `app.js` handles button presses and updates the results. The decoder receives only the seven received bits.
- `index.html` and `style.css` define the interface and responsive layout.

The model assumes at most one flipped bit. Two errors can produce the syndrome of a different single error and lead to an incorrect correction. An extension would be to add an overall parity bit for double-error detection.

## Tests

With Node.js installed, run `node test.js` in the project directory. Tests cover all 16 messages with eight channel states each (no error or one of seven bits flipped), a known encoding and invalid input.
