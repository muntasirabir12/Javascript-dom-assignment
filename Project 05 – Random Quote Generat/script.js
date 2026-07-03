const quoteText = document.querySelector("#quoteText");
const quoteBtn = document.querySelector("#quoteBtn");

//  quote  array
const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don't watch the clock; do what it does. Keep going.",
  "It always seems impossible until it's done.",
  "Success is not final, failure is not fatal.",
  "The only way to do great work is to love what you do.",
  "Believe you can and you're halfway there.",
];

// Array থেকে random index বেছে quote দেখানোর function
function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}

quoteBtn.addEventListener("click", showRandomQuote);