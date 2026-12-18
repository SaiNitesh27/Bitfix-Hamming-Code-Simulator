const byId = id => document.getElementById(id);
let message = '1011';
let error = 5;

function makeBit(container, label, position, handler) {
  const button = document.createElement('button');
  button.innerHTML = '<small>' + label + '</small><strong></strong>';
  button.onclick = handler;
  byId(container).append(button);
  return value => {
    button.querySelector('strong').textContent = value;
    button.setAttribute('aria-label', label + ', position ' + position + ', value ' + value);
  };
}

const inputs = Array.from({length: 4}, (_, i) =>
  makeBit('input', 'D' + (i + 1), i + 1, () => {
    const bits = message.split('');
    bits[i] = bits[i] === '1' ? '0' : '1';
    message = bits.join('');
    render();
  }));

const channel = Array.from({length: 7}, (_, i) => {
  const p = i + 1;
  const label = checks.includes(p) ? 'P' + p : 'D' + (dataPositions.indexOf(p) + 1);
  const update = makeBit('channel', p + ' · ' + label, p, () => {
    error = error === p ? 0 : p;
    render();
  });
  const button = byId('channel').lastElementChild;
  if (checks.includes(p)) button.classList.add('parity');
  return value => {
    update(value);
    button.setAttribute('aria-pressed', error === p);
  };
});

function render() {
  const received = encode(message);
  if (error) received[error - 1] ^= 1;
  inputs.forEach((update, i) => update(message[i]));
  channel.forEach((update, i) => update(received[i]));
  const { failed, syndrome, corrected, data } = decode(received);
  byId('results').innerHTML = checks.map(mask => {
    const positions = received.map((_, i) => i + 1).filter(p => p & mask);
    const bad = failed.includes(mask);
    return '<div class="line"><b>P' + mask + '</b><code>' + positions.join(' · ') +
      '</code><em class="' + (bad ? 'bad' : '') + '">' + (bad ? 'Fail' : 'Pass') + '</em></div>';
  }).join('');
  byId('status').textContent = syndrome ? 'Bit ' + syndrome + ' corrected' : 'No error detected';
  byId('math').textContent = 'Syndrome ' + syndrome.toString(2).padStart(3, '0') +
    '₂ = ' + (failed.slice().reverse().join(' + ') || '0') +
    (failed.length > 1 ? ' = ' + syndrome : '');
  byId('fixed').textContent = corrected.join('');
  byId('output').textContent = data;
  byId('clear').disabled = !error;
}
byId('clear').onclick = () => { error = 0; render(); };
byId('reset').onclick = () => { message = '1011'; error = 5; render(); };
render();
