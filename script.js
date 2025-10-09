let display = document.getElementById('display');
let historyDisplay = document.getElementById('history');
let currentInput = '';
let memory = 0;

function updateDisplay() {
  display.textContent = currentInput || '0';
}

// Numbers and operators
function appendNumber(num) {
  currentInput += num;
  updateDisplay();
}

function appendOperator(op) {
  if (currentInput === '') return;
  let lastChar = currentInput.slice(-1);
  if ('+-*/'.includes(lastChar)) currentInput = currentInput.slice(0, -1);
  currentInput += op;
  updateDisplay();
}

function clearDisplay() {
  currentInput = '';
  historyDisplay.textContent = '';
  updateDisplay();
}

function calculateResult() {
  try {
    let result = eval(currentInput);
    historyDisplay.textContent = currentInput + ' =';
    currentInput = result.toString();
    updateDisplay();
  } catch {
    display.textContent = 'Error';
    currentInput = '';
  }
}

// Memory functions
function memoryClear() { memory = 0; }
function memoryRecall() { appendNumber(memory.toString()); }
function memoryAdd() { memory += parseFloat(eval(currentInput) || 0); }
function memorySubtract() { memory -= parseFloat(eval(currentInput) || 0); }
