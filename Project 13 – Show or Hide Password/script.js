const passwordInput = document.querySelector('#passwordInput');
const toggleBtn = document.querySelector('#toggleBtn');
const toggleCheckbox = document.querySelector('#toggleCheckbox');

function setPasswordVisibility(visible) {
  passwordInput.type = visible ? 'text' : 'password';
  toggleBtn.textContent = visible ? '🙈' : '👁️';

  // বাটন আর checkbox যেন সবসময় একই অবস্থায় sync থাকে
  toggleCheckbox.checked = visible;
}

// বাটনে ক্লিক করলে current অবস্থার উল্টোটা হবে
toggleBtn.addEventListener('click', () => {
  const isCurrentlyVisible = passwordInput.type === 'text';
  setPasswordVisibility(!isCurrentlyVisible);
});

// checkbox-এ ক্লিক করলেও একই কাজ হবে
toggleCheckbox.addEventListener('change', () => {
  setPasswordVisibility(toggleCheckbox.checked);
});