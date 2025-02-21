// 1st ta optional

// Function to get the maximum of two numbers
function getMax(num1, num2) {
  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  }
}

// Calling the function and storing the result
// const max = getMax(96, 79);
const max1 = getMax(96, 79);
const max2 = getMax(56, 99);
const ultimateMax = getMax(max1, max2);
// Printing the result
console.log("Max of two is:", ultimateMax);

// if else condition

function maxNumber(jim, kim, tim) {
  if (jim > kim && jim > tim) {
    return jim;
  } else if (kim > jim && kim > tim) {
    return kim;
  } else {
    return tim;
  }
}
const jim = 56;
const kim = 96;
const tim = 65;
const allnum = maxNumber(jim, kim, tim);
console.log("the function big number", allnum);

// Math number er vitor joto iccha toto number deoa jabe ..ebong er vitor sob theke boro number ber korte parbe

const maxN = Math.max(
  12,
  54,
  43,
  3,
  2,
  24,
  65,
  575,
  3,
  42,
  1,
  2,
  546,
  76,
  58,
  42,
  8,
  9,
  0,
  23
);

console.log("sob thek boro Number", maxN);
