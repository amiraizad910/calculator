const display = document.getElementById("display");

function appendToDisplay(input) {
  // Fix multiplication symbol
  if (input === "x") input = "*";
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function deleteDisplay() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let result = eval(display.value);

    // Handle invalid results
    if (result === Infinity || result === -Infinity || isNaN(result)) {
      display.value = "Error";
    } else {
      display.value = result;
    }
  } catch (error) {
    display.value = "Error";
  }
}
