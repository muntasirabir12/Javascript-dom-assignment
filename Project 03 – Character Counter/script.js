const textInput = document.querySelector("#textInput");
const charCount = document.querySelector("#charCount");
const wordCount = document.querySelector("#wordCount");

// Text থেকে word count বের করার function
function getWordCount(text) {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\s+/).length;
}

// User টাইপ করলে count update হবে
textInput.addEventListener("input", () => {
  const text = textInput.value;
  charCount.textContent = text.length;
  wordCount.textContent = getWordCount(text);
});