document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display');
  const historyDisplay = document.getElementById('history');
  let currentInput = '';
  let memory = 0;

  function updateDisplay() {
    display.textContent = currentInput || '0';
  }

  function appendNumber(number) {
    if (currentInput === '0' && number !== '.') currentInput = number;
    else currentInput += number;
    updateDisplay();
  }

  function appendOperator(operator) {
    if (currentInput === '') return;
    let lastChar = currentInput[currentInput.length - 1];
    if ("+-*/".includes(lastChar)) currentInput = currentInput.slice(0, -1);
    currentInput += operator;
    updateDisplay();
  }

  function clearDisplay() {
    currentInput = '';
    updateDisplay();
    historyDisplay.textContent = '';
  }

  function calculateResult() {
    try {
      let result = eval(currentInput).toString();
      historyDisplay.textContent = currentInput + " =";
      currentInput = result;
      updateDisplay();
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
      updateDisplay();
    }
    else if (e.key.toLowerCase() === 'c') clearDisplay();
  });

  // Expose functions globally for buttons
  window.appendNumber = appendNumber;
  window.appendOperator = appendOperator;
  window.clearDisplay = clearDisplay;
  window.calculateResult = calculateResult;
  window.memoryClear = memoryClear;
  window.memoryRecall = memoryRecall;
  window.memoryAdd = memoryAdd;
  window.memorySubtract = memorySubtract;
});
