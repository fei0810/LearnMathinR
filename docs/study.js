'use strict';
(() => {
const copy = document.querySelector('#copy');
const snippet = document.querySelector('#snippet');
const status = document.querySelector('#feedback');
copy.addEventListener('click', async () => {
  const text = snippet.innerText.trim();
  try {
    await navigator.clipboard.writeText(text);
    if (snippet.innerText.trim() === text) status.textContent = '已复制当前代码。';
  } catch {
    if (snippet.innerText.trim() !== text) return;
    const selection = getSelection();
    selection.removeAllRanges();
    const range = document.createRange();
    range.selectNodeContents(snippet);
    selection.addRange(range);
    status.textContent = '已选中代码，请手动复制。';
  }
});
copy.hidden = false;
const bits = Array.from(document.querySelectorAll('.bit button'));
const original = '110101';
function render(binary) {
  const weights = [];
  bits.forEach((b, i) => {
    const active = binary[i] === '1';
    b.textContent = binary[i];
    b.setAttribute('aria-pressed', String(active));
    if (active) weights.push(2 ** (5 - i));
  });
  document.querySelector('#math').textContent = weights.join(' + ') || '0';
  document.querySelector('#value').textContent = String(parseInt(binary, 2));
  snippet.textContent = 'strtoi("' + binary + '", base = 2)';
  status.textContent = '';
}
bits.forEach(b => b.addEventListener('click', () => {
  render(bits.map(x => x === b ? (x.textContent === '1' ? '0' : '1') : x.textContent).join(''));
}));
document.querySelector('#restore').addEventListener('click', () => render(original));
render(original);
document.querySelector('#interactive').hidden = false;
document.querySelector('#restore').hidden = false;
document.querySelector('#plain').hidden = true;
document.querySelector('#hint').hidden = false;

})();
