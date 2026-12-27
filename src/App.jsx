import { useState } from 'react';
import './App.css';

const BUTTONS = ['7', '8', '9', '+', '4', '5', '6', '-', '1', '2', '3', '*', 'C', '0', '=', '/'];
const OPERATORS = ['+', '-', '*', '/'];

function tokenize(expression) {
  const tokens = [];
  let current = '';

  for (let i = 0; i < expression.length; i++) {
    const char = expression[i];
    if (/[0-9.]/.test(char)) {
      current += char;
    } else if (OPERATORS.includes(char)) {
      const prev = tokens[tokens.length - 1];
      const isUnaryMinus = char === '-' && current === '' && (tokens.length === 0 || OPERATORS.includes(prev));
      if (isUnaryMinus) {
        current = '-';
        continue;
      }
      if (current === '' || current === '-') throw new Error('Invalid expression');
      tokens.push(current, char);
      current = '';
    } else if (char !== ' ') {
      throw new Error('Invalid expression');
    }
  }

  if (current === '' || current === '-') throw new Error('Invalid expression');
  tokens.push(current);
  return tokens;
}

function evaluate(expression) {
  const tokens = tokenize(expression);
  const toNumber = (token) => {
    const value = Number(token);
    if (Number.isNaN(value)) throw new Error('Invalid number');
    return value;
  };

  const terms = [toNumber(tokens[0])];
  const addOps = [];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const value = toNumber(tokens[i + 1]);
    if (op === '*') terms[terms.length - 1] *= value;
    else if (op === '/') terms[terms.length - 1] /= value;
    else {
      addOps.push(op);
      terms.push(value);
    }
  }

  return terms.slice(1).reduce((total, value, i) => (addOps[i] === '+' ? total + value : total - value), terms[0]);
}

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (value) => {
    if (value === 'C') {
      setInput('');
      setResult('');
    } else if (value === '=') {
      try {
        setResult(String(evaluate(input)));
      } catch {
        setResult('Error');
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  return (
    <div className="calculator">
      <h1>React Calculator</h1>
      <input type="text" value={input} readOnly />
      {result !== '' && <div className="result">{result}</div>}
      <div className="buttons">
        {BUTTONS.map((value) => (
          <button key={value} onClick={() => handleClick(value)}>
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
