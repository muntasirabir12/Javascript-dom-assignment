const display = document.querySelector('#display');
const startBtn = document.querySelector('#startBtn');
const stopBtn = document.querySelector('#stopBtn');
const resetBtn = document.querySelector('#resetBtn');

let seconds = 0;
let timerId = null; 

function startStopwatch() {
  // আগে থেকে চলতে থাকলে আবার নতুন interval শুরু করা যাবে না
  if (timerId !== null) return;

  timerId = setInterval(() => {
    seconds++;
    display.textContent = seconds;
  }, 1000);
}

function stopStopwatch() {
  clearInterval(timerId);
  timerId = null;
}

function resetStopwatch() {
  clearInterval(timerId);
  timerId = null;
  seconds = 0;
  display.textContent = seconds;
}

startBtn.addEventListener('click', startStopwatch);
stopBtn.addEventListener('click', stopStopwatch);
resetBtn.addEventListener('click', resetStopwatch);