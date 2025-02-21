function add(num1, num2) {
  let sum = num1 + num2;

  return sum;
}

function subt(num1, num2) {
  let sub = num1 + num2;
  return sub;
}

function multiply(num1, num2) {
  let mult = num1 * num2;

  return mult;
}

function divide(num1, num2) {
  let div = num1 / num2;

  return div;
}

function calculator(a, b, operation) {
  if (operation === "add") {
    return add(a, b);
  } else if (operation === "subt") {
    return subt(a, b);
  }
}

const result = calculator(5, 7, "subt");
console.log(result);

// not completed
