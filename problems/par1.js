/**
 * Task-1:
Write a function to convert temperature from Celsius to Fahrenheit.
 */


function celciToFar(degree) {
    
    let far = degree * 9/5 + 32;

    return far;

}

let celci = celciToFar(33);
console.log(celci);





/**
Task-2:
You are given an array of numbers. Count how many times the a number is repeated in the array.

sample-input: numbers = [5,6,11,12,98, 5]

find: 5

output: 2


sample-input:

numbers = [5,6,11,12,98, 5]

find: 25

output: 0

 */

function arrayNum(numbers,find) {
    
    let count =0;

    for (const number of numbers) {
        
        if (number === find) {
            
            count++
            

        }
    }
    return count;

}


let numbers = [5,6,11,12,98, 5];
console.log("Number 5 have", arrayNum(numbers,5) , "times");
console.log("Number 5 have", arrayNum(numbers,25) , "times");



/**
Task-3:
Write a function to count the number of vowels in a string.

 */

function vowelsCount(sentence) {
    
    const vowel = ["a","e","i","o","u"];

    let count = 0;
    
    for (const words of sentence.toLowerCase()) {

        if (vowel.includes(words)) {
            
            count++;
        }
    }
    return count;
}

let sentencea = "Hi I am Atik,I am Twienty Years old";

let sentences = vowelsCount(sentencea)
// console.log("the number of vowels is" , sentences);






/**

Task-4:
Write a function to find the longest word in a given string.

sample-input: I am learning Programming to become a programmer

sample-output: Programming  */


function longestword(words) {
 
    let word = words.split(" ");

    let longword = word[0];


    for (let i = 0; i < word.length; i++) {
        const element = word[i];
                
        if (longword.length < element.length) {
            longword = element;
        }
    }


    return longword;
}

let string = "I am learning Programming to become a programmer";

console.log(longestword(string));

/** 

Task-5:
Generate a random number between 10 to 20.

*/

const rand = Math.round(Math.random()*10 + 10);

// console.log(rand)