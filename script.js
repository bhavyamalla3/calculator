let display = document.getElementById('display');
let historyDisplay = document.getElementById('history');
let currentInput = '';
let memory = 0;

function appendNumber(number) {
  if (currentInput === '0' && number !== '.') {
    currentInput = number;
  } else {
    currentInput += number;
  }
  display.textContent = currentInput;
}

function appendOperator(operator) {
  if (currentInput === '') return;
  let lastChar = currentInput[currentInput.length - 1];
  if ("+-*/".includes(lastChar)) {
    currentInput = currentInput.slice(0, -1);
  }
  currentInput += operator;
  display.textContent = currentInput;
}

function clearDisplay() {
  currentInput = '';
  display.textContent = '0';
  historyDisplay.textContent = '';
}

function calculateResult() {
  try {
    let result = eval(currentInput).toString();
    historyDisplay.textContent = currentInput + " =";
    currentInput = result;
    display.textContent = currentInput;
  } catch {
    display.textContent = 'Error';
    historyDisplay.textContent = '';
    currentInput = '';
  }
}

// Memory functions
function memoryClear() { memory = 0; }
function memoryRecall() { appendNumber(memory.toString()); }
function memoryAdd() {
  try { memory += parseFloat(eval(currentInput) || 0); } 
  catch { display.textContent = 'Error'; }
}
function memorySubtract() {
  try { memory -= parseFloat(eval(currentInput) || 0); } 
  catch { display.textContent = 'Error'; }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || e.key === '.') appendNumber(e.key);
  else if ("+-*/".includes(e.key)) appendOperator(e.key);
  else if (e.key === 'Enter' || e.key === '=') calculateResult();
  else if (e.key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
    display.textContent = currentInput || '0';
  }
  else if (e.key.toLowerCase() === 'c') clearDisplay();
});
