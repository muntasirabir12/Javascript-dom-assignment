const passwordOutput = document.querySelector('#passwordOutput');
const generateBtn = document.querySelector('#generateBtn');
const copyBtn = document.querySelector('#copyBtn');

const PASSWORD_LENGTH = 12; 

const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+[]{}<>?';

const allChars = lowercase + uppercase + numbers + symbols;

function getRandomChar(charSet) {
  const randomIndex = Math.floor(Math.random() * charSet.length);
  return charSet[randomIndex];
}

function generatePassword() {
  let password = '';

  // প্রতিটা টাইপ থেকে অন্তত একটা character নিশ্চিত করা হচ্ছে
  password += getRandomChar(lowercase);
  password += getRandomChar(uppercase);
  password += getRandomChar(numbers);
  password += getRandomChar(symbols);

  // বাকি length পূরণ করা হচ্ছে যেকোনো character দিয়ে
  for (let i = password.length; i < PASSWORD_LENGTH; i++) {
    password += getRandomChar(allChars);
  }

  // password এর character গুলো shuffle (মিশিয়ে দেওয়া) হচ্ছে
  password = password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');

  passwordOutput.value = password;
}

generateBtn.addEventListener('click', generatePassword);

copyBtn.addEventListener('click', () => {
  if (!passwordOutput.value) return;

  navigator.clipboard.writeText(passwordOutput.value).then(() => {
    copyBtn.textContent = '✅';
    setTimeout(() => {
      copyBtn.textContent = '📋';
    }, 1000);
  });
});

// পেজ লোড হওয়ার সাথে সাথে একটা password তৈরি হয়ে যাবে
generatePassword(); 