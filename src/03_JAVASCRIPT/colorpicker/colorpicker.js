const button = document.querySelector("button");



const swatches = document.querySelectorAll(".swatch");

function getRandomHexColor() {
  const hexCharacters = "0123456789ABCDEF";
  color_str = "#";
  for (i = 0; i < 6; i++) {
    const rand = Math.floor(Math.random() * 16);
    color_str += hexCharacters[rand];
  }
  return color_str;
}

function generatePalette() {
  swatches.forEach((swatch) => {
    const color = getRandomHexColor();
    swatch.style.backgroundColor = color;
    swatch.textContent = color;
  });
}

// Generate initial colors on page load, then update on click
generatePalette();
button.addEventListener("click", () => {
  console.log("button clicked");
  generatePalette();
});