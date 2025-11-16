const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (value) {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

document.getElementById("equals").addEventListener("click", () => {
  try {
    display.value = eval(currentInput);
    currentInput = display.value;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
});

document.getElementById("clear").addEventListener("click", () => {
  currentInput = "";
  display.value = "";
});
