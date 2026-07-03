const num1Input = document.querySelector('#num1');
const num2Input = document.querySelector('#num2');
const resultText = document.querySelector('#resultText');

const addBtn = document.querySelector('#addBtn');
const subtractBtn = document.querySelector('#subtractBtn');
const multiplyBtn = document.querySelector('#multiplyBtn');
const divideBtn = document.querySelector('#divideBtn');

function getNumbers() {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);
  return { num1, num2 };
}

function showResult(value) {
  resultText.textContent = `Result: ${value}`;
}

addBtn.addEventListener('click', () => {
  const { num1, num2 } = getNumbers();
  showResult(num1 + num2);
});

subtractBtn.addEventListener('click', () => {
  const { num1, num2 } = getNumbers();
  showResult(num1 - num2);
});

multiplyBtn.addEventListener('click', () => {
  const { num1, num2 } = getNumbers();
  showResult(num1 * num2);
});

divideBtn.addEventListener('click', () => {
  const { num1, num2 } = getNumbers();

  if (num2 === 0) {
    showResult('Cannot divide by zero');
    return;
  }

  showResult(num1 / num2);
});