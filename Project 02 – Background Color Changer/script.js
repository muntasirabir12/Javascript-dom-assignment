const changeBtn = document.querySelector("#changeBtn");
const colorText = document.querySelector("#colorText");

// Random hex color generate function
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Button click background color change hobe
changeBtn.addEventListener("click", () => {
  const newColor = getRandomColor();
  document.body.style.backgroundColor = newColor;
  colorText.textContent = `Current Color: ${newColor}`;
});