function tenTimes(numbers) {
  const tenTimes = numbers * 10;

  return tenTimes;
}

let num = 10;

let result = tenTimes(num);

console.log("tentimes multiply and divide by 2", result / 2);

function doMath(num1, num2) {
  const sum = num1 + num2;
  const diff = num1 - num2;
  const mult = sum * diff;
  const result = mult / 2;

  return result;
}

const num23 = 534;
const num2 = 23;
const givenNumber = doMath(num23, num2);

console.log(givenNumber);

console.log("--------------");

function isOdd(number) {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

const number = 22;
const numbers = 43
console.log(isOdd(number));

console .log(isOdd(numbers));