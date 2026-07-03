const textInput = document.querySelector('#textInput');
const previewText = document.querySelector('#previewText');

textInput.addEventListener('input', () => {
  const value = textInput.value;

  if (value.trim() === '') {
    previewText.textContent = 'Type Something...';
    previewText.classList.add('placeholder');
  } else {
    previewText.textContent = value;
    previewText.classList.remove('placeholder');
  }
});