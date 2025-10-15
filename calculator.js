// Arithmetic operation functions
function add(number1, number2) {
  return number1 + number2;
}

function subtract(number1, number2) {
  return number1 - number2;
}

function multiply(number1, number2) {
  return number1 * number2;
}

function divide(number1, number2) {
  // Optionally handle division by zero
  if (number2 === 0) {
    return "Error: Division by zero";
  }
  return number1 / number2;
}

// Helper to read inputs and return numeric values
function getInputValues() {
  const num1 = parseFloat(document.getElementById("number1").value) || 0;
  const num2 = parseFloat(document.getElementById("number2").value) || 0;
  return { num1, num2 };
}

// Helper to display result
function displayResult(result) {
  document.getElementById("calculation-result").textContent = result;
}

// Wait for DOM load, then attach listeners
document.addEventListener("DOMContentLoaded", function() {
  // Add button
  document.getElementById("add").addEventListener("click", function() {
    const { num1, num2 } = getInputValues();
    const result = add(num1, num2);
    displayResult(result);
  });

  // Subtract button
  document.getElementById("subtract").addEventListener("click", function() {
    const { num1, num2 } = getInputValues();
    const result = subtract(num1, num2);
    displayResult(result);
  });

  // Multiply button
  document.getElementById("multiply").addEventListener("click", function() {
    const { num1, num2 } = getInputValues();
    const result = multiply(num1, num2);
    displayResult(result);
  });

  // Divide button
  document.getElementById("divide").addEventListener("click", function() {
    const { num1, num2 } = getInputValues();
    const result = divide(num1, num2);
    displayResult(result);
  });
});
