// Evaluate a sequence of numbers and operators with normal precedence.
function evaluate(tokens) {
  const values = [Number(tokens[0])];
  const additions = [];
  for (let i = 1; i < tokens.length; i += 2) {
    const operator = tokens[i];
    const value = Number(tokens[i + 1]);
    if (!Number.isFinite(value)) throw new Error('Invalid number');
    if (operator === '*' || operator === '/') {
      if (operator === '/' && value === 0) throw new Error('Cannot divide by zero');
      const left = values.pop();
      values.push(operator === '*' ? left * value : left / value);
    } else {
      additions.push(operator);
      values.push(value);
    }
  }
  let result = values[0];
  additions.forEach((operator, i) => {
    result = operator === '+' ? result + values[i + 1] : result - values[i + 1];
  });
  if (!Number.isFinite(result)) throw new Error('Result is too large');
  return Number(result.toPrecision(12)).toString();
}

if (typeof module !== 'undefined' && module.exports) module.exports = { evaluate };

if (typeof document !== 'undefined') {
  let tokens = [];
  let current = '0';
  let finished = false;
  let failed = false;
  const display = document.querySelector('#display');
  const history = document.querySelector('#history');
  const symbols = { '*': '×', '/': '÷', '-': '−', '+': '+' };
  const readable = items => items.map(item => symbols[item] || item).join(' ');
  function render() {
    display.textContent = current;
    if (!finished && !failed) history.textContent = tokens.length ? readable(tokens) : 'Ready';
  }
  function reset() {
    tokens = []; current = '0'; finished = false; failed = false;
    history.textContent = 'Ready';
  }
  function handle(value, action) {
    if (action === 'clear') { reset(); render(); return; }
    if (failed) reset();
    if (action === 'back') {
      if (finished) reset();
      current = current.length > 1 ? current.slice(0, -1) : '0';
      if (current === '-') current = '0';
    } else if (action === 'equals') {
      if (!tokens.length || finished) return;
      const expression = [...tokens, current];
      try {
        current = evaluate(expression);
        history.textContent = readable(expression) + ' =';
        tokens = []; finished = true;
      } catch (error) {
        current = 'Error'; history.textContent = error.message; failed = true; tokens = [];
      }
    } else if (Object.hasOwn(symbols, value)) {
      if (finished) { finished = false; tokens = []; }
      if (tokens.length && tokens.length % 2 === 0 && current === '') {
        tokens[tokens.length - 1] = value;
      } else {
        tokens.push(current || '0', value);
      }
      current = '';
    } else if (value && /^[0-9.]$/.test(value)) {
      if (finished) reset();
      if (value === '.') {
        if (!current.includes('.')) current = (current || '0') + '.';
      } else if (current.length < 14) {
        current = current === '0' ? value : current + value;
      }
    }
    render();
  }
  document.querySelectorAll('#keys button').forEach(button => {
    button.addEventListener('click', () => handle(button.dataset.value, button.dataset.action));
  });
  document.addEventListener('keydown', event => {
    const actions = { Enter: 'equals', '=': 'equals', Escape: 'clear', Backspace: 'back', Delete: 'back' };
    if (actions[event.key]) { event.preventDefault(); handle(null, actions[event.key]); }
    else if (/^[0-9.+*/-]$/.test(event.key)) { event.preventDefault(); handle(event.key); }
  });
}
