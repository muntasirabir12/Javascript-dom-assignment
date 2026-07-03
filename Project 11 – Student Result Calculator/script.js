const banglaInput = document.querySelector('#bangla');
const englishInput = document.querySelector('#english');
const mathInput = document.querySelector('#math');
const calculateBtn = document.querySelector('#calculateBtn');

const totalText = document.querySelector('#totalText');
const averageText = document.querySelector('#averageText');
const gradeText = document.querySelector('#gradeText');

function getGrade(average) {
  if (average >= 80) return 'A+';
  if (average >= 70) return 'A';
  if (average >= 60) return 'A-';
  if (average >= 50) return 'B';
  if (average >= 40) return 'C';
  if (average >= 33) return 'D';
  return 'F';
}

function calculateResult() {
  const bangla = Number(banglaInput.value);
  const english = Number(englishInput.value);
  const math = Number(mathInput.value);

  // ইনপুট খালি বা ভুল হলে সতর্ক করা হচ্ছে
  if (banglaInput.value === '' || englishInput.value === '' || mathInput.value === '') {
    alert('Please enter marks for all three subjects');
    return;
  }

  const total = bangla + english + math;
  const average = total / 3;
  const grade = getGrade(average);

  totalText.textContent = `Total: ${total}`;
  averageText.textContent = `Average: ${average.toFixed(2)}`;
  gradeText.textContent = `Grade: ${grade}`;
}

calculateBtn.addEventListener('click', calculateResult);