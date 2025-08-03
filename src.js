let display = document.getElementById('display');

function appendNumber(number) {
  display.value += number;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // Prevent octal interpretation by removing leading zeros
    const fixedExpression = display.value.replace(/\b0+(\d+)/g, '$1');
    display.value = eval(fixedExpression);
  } catch (error) {
    display.value = 'Error';
  }
}
