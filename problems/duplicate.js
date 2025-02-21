/**
 * array has some duplicate elements
 */

function noDuplicate(array) {
  let unique = [];

  for (const item of array) {
    if (unique.includes(item) === false) {
        unique.push(item);
    }
  }
    return unique;
}

let unique = ["abul", "babul", "chabul", "kabul", "abul", "babul", "chabul"];

let uniqueArray = noDuplicate(unique);
console.log(uniqueArray);
