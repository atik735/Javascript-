// Task 1
// Write a JavaScript code to reverse the array colors without using the reverse method.

// Input: const colors = ['red', 'blue', 'green', 'yellow', 'orange']

// Output:

// ['orange', 'yellow', 'green', 'blue', 'red']

const colors = ['red', 'blue', 'green', 'yellow', 'orange']

let unshiftColor = [];

for (const color of colors) {
    
    // unshiftColor.unshift(color)
}
// console.log(unshiftColor)

// abr amn o kora jai

// for (let i = 0; i < colors.length; i++) {
//     const element = colors[i];

//     unshiftColor.unshift(element)
    
// }
// console.log(unshiftColor)

// abr amn o kora jai 

for (let i = colors.length - 1; i >= 0; i--) {
    const element = colors[i];

    unshiftColor.push(element)
}
console.log(unshiftColor);



/**
Write a JavaScript code to get the even numbers from an array using any looping technique.

Input: const numbers = [12, 98, 5, 41, 23, 78, 46];

Output:

[12, 98, 76, 46] */

const numbers = [12, 98, 5, 41, 23, 78, 46];

let number = []

for (let i = 0; i < numbers.length; i++) {

    const element = numbers[i];

    if (element % 2 === 0) {

    number.push(element)   
 }
}
console.log(number)


/**
Task 3
Use a for...of loop to concatenate all the elements of an array into a single string.

Input: var numbers = ['Tom', 'Tim', 'Tin', 'Tik']

Output:

'TomTimTinTik'
 */

var numberss = ['Tom', 'Tim', 'Tin', 'Tik']

    let allNumber = " ";

for (const number of numberss) {

     allNumber += number;

}
console.log(allNumber)







/** 

Task 4 (Hard)
Reverse the words of a sentence. Only the position of the word will be reversed. check out the output

Input: const statement = 'I am a hard working person'

Output:

'person working hard a am I'
*/

const statement = 'I am a hard working person';

let statementWord = statement.split(" ");

let reverseState = "";

for (let i = statementWord.length -1; i >= 0; i--) {
    const element = statementWord[i];


    reverseState += element;

    if(i > 0){
        reverseState += " "
    }

}
console.log(reverseState)





// Task 4 (Hard)
// Reverse the words of a sentence. Only the position of the word will be reversed. check out the output

// Input: const statement = 'I am a hard working person'

// Output:

// 'person working hard a am I'

const sentence = 'I am a hard working person'

let words = sentence.split(" ");

   let allwords = words.reverse();
console.log(allwords.join(" "))

