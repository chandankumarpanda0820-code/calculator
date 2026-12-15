const currentOperandElement = document.getElementById("current-operand");
const previousOperandElement = document.getElementById("previous-operand");
const keypad = document.getElementById("keypad");

let currentOperand = "0";
let previousOperand = "";
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
  currentOperandElement.textContent = currentOperand;
  previousOperandElement.textContent = operator
    ? `${previousOperand} ${operator}`
    : "";
}

function appendNumber(number) {
  if (currentOperand === "Error") clearAll();
  if (shouldResetScreen) {
    currentOperand = number;
    shouldResetScreen = false;
  } else {
    if (number === "0" && currentOperand === "0") return;
    currentOperand = currentOperand === "0" ? number : currentOperand + number;
  }
  updateDisplay();
}

function addDecimal() {
  if (currentOperand === "Error") clearAll();
  if (shouldResetScreen) {
    currentOperand = "0.";
    shouldResetScreen = false;
  } else if (!currentOperand.includes(".")) {
    currentOperand += ".";
  }
  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (currentOperand === "Error") return;
  if (operator && !shouldResetScreen) calculate();
  previousOperand = currentOperand;
  operator = nextOperator;
  shouldResetScreen = true;
  updateDisplay();
}

function calculate() {
  if (!operator || shouldResetScreen) return;
  const first = Number(previousOperand);
  const second = Number(currentOperand);
  let result;

  switch (operator) {
    case "+": result = first + second; break;
    case "−": result = first - second; break;
    case "×": result = first * second; break;
    case "÷":
      if (second === 0) {
        currentOperand = "Error";
        previousOperand = "";
        operator = null;
        shouldResetScreen = true;
        updateDisplay();
        return;
      }
      result = first / second;
      break;
    default: return;
  }

  currentOperand = String(Number(result.toPrecision(12)));
  previousOperand = "";
  operator = null;
  shouldResetScreen = true;
  updateDisplay();
}

function clearAll() {
  currentOperand = "0";
  previousOperand = "";
  operator = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteDigit() {
  if (shouldResetScreen || currentOperand === "Error") {
    currentOperand = "0";
    shouldResetScreen = false;
  } else {
    currentOperand = currentOperand.length > 1
      ? currentOperand.slice(0, -1)
      : "0";
  }
  updateDisplay();
}

function toggleSign() {
  if (currentOperand === "0" || currentOperand === "Error") return;
  currentOperand = String(Number(currentOperand) * -1);
  updateDisplay();
}

function percentage() {
  if (currentOperand === "Error") return;
  currentOperand = String(Number(currentOperand) / 100);
  updateDisplay();
}

function handleAction(action) {
  switch (action) {
    case "clear": clearAll(); break;
    case "delete": deleteDigit(); break;
    case "decimal": addDecimal(); break;
    case "equals": calculate(); break;
    case "sign": toggleSign(); break;
    case "percent": percentage(); break;
  }
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) {
    appendNumber(button.dataset.number);
  } else if (button.dataset.operator) {
    chooseOperator(button.dataset.operator);
  } else if (button.dataset.action) {
    handleAction(button.dataset.action);
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) {
    appendNumber(event.key);
  } else if (event.key === ".") {
    addDecimal();
  } else if (event.key === "+") {
    chooseOperator("+");
  } else if (event.key === "-") {
    chooseOperator("−");
  } else if (event.key === "*") {
    chooseOperator("×");
  } else if (event.key === "/") {
    event.preventDefault();
    chooseOperator("÷");
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
  } else if (event.key === "Backspace") {
    deleteDigit();
  } else if (event.key === "Escape") {
    clearAll();
  } else if (event.key === "%") {
    percentage();
  }
});

updateDisplay();
