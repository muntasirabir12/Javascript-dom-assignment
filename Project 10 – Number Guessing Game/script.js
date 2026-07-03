const guessInput = document.querySelector('#guessInput');
const guessBtn = document.querySelector('#guessBtn');
const resultText = document.querySelector('#result');
const attemptsText = document.querySelector('#attempts');
const resetBtn = document.querySelector('#resetBtn');

let randomNumber = generateRandomNumber();
let attempts = 0;
let gameOver = false;

function generateRandomNumber() {
  return Math.floor(Math.random() * 100) + 1; // 1 থেকে 100 পর্যন্ত
}

function checkGuess() {
  if (gameOver) return;

  const userGuess = Number(guessInput.value);

  // Input valid কিনা যাচাই করা হচ্ছে
  if (!userGuess || userGuess < 1 || userGuess > 100) {
    resultText.textContent = 'Enter a number between 1 and 100';
    resultText.className = 'result too-low';
    return;
  }

  attempts++;

  if (userGuess > randomNumber) {
    resultText.textContent = 'Too High';
    resultText.className = 'result too-high';
  } else if (userGuess < randomNumber) {
    resultText.textContent = 'Too Low';
    resultText.className = 'result too-low';
  } else {
    resultText.textContent = 'Correct Answer! 🎉';
    resultText.className = 'result correct';
    gameOver = true;
  }

  attemptsText.textContent = `Attempts: ${attempts}`;
}

function resetGame() {
  randomNumber = generateRandomNumber();
  attempts = 0;
  gameOver = false;
  guessInput.value = '';
  resultText.textContent = '';
  attemptsText.textContent = '';
}

guessBtn.addEventListener('click', checkGuess);

// Enter চাপলেও guess চেক হবে
guessInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkGuess();
});

resetBtn.addEventListener('click', resetGame);