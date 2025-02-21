// // Task-1:
// // Count how many times a string has the letter a


// // easiest way 

// const sentence = "Count how many times a string has the letter a";
// let count = 0;  //jkhn e kisu count korte hoi tkhn ekta var create korte hoi 0  theke

// for (const element of sentence) {
    
//     if (element === "a") {
//         count++;
//     }

// }

// console.log(count);


// // Task-1:
// // Count how many times a string has the letter a
// //medium hard way

// const sentences = "Count how many times a string has the letter a";
// let counts = 0;  //jkhn e kisu count korte hoi tkhn ekta var create korte hoi 0  theke


// for (let i = 0; i < sentences.length; i++) {
//   let letter = sentences[i];
//   if (letter === "a") {
//     counts++;
//   }
// }
// console.log(counts);



// /*
// Task-2:
// Count how many times a string has the letter a or A
// */

// const sentence1 = "Count how many times a string has the letter a or A";
// let count1 = 0;

// for (let i = 0; i < sentence1.length; i++) {
//   let letter = sentence1[i];
//   if (letter === "a" || letter === "A") {
//     count1++;
//   }
// }
// console.log(count1);




// Capitalize Every first Letter of each word in a String

let words = "capitalize every first Letter of each word in a String";

let wrodspl = words.split(" ");

let newword = "";

for (let i = 0; i < wrodspl.length; i++) {
  let word = wrodspl[i];
  let uppercaseFirstLetter = word[0].toUpperCase();

  let restletter = word.slice(1,word.length);

  let theword = uppercaseFirstLetter + restletter;




  newword = newword+" "+theword;
  
}

console.log(newword);
