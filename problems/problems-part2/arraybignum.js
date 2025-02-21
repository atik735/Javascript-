//longest word ber korar function program

function longestword(sentence) {
  let words = sentence.split(" ");
  let word = words[0];

  for (const element of words) {
    if (word.length < element.length) {
      word = element;
    }
  }
  return word;
}

let string = "I am learning Programming to become a programmer";

console.log(longestword(string));

// big number ber korar niom array er vitor theke

function bigNumber(height) {
  let number = height[0];

  for (const element of height) {
    if (number < element) {
      number = element;
    }
  }
  return number;
}

const heights = [80, 66, 68, 72, 78, 88, 60, 61, 79];

console.log(bigNumber(heights));
