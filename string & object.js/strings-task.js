// Task-1:
// Count how many times a string has the letter a

const sentence = "Count how many times a string has the letter a";
let count = 0;  
for (const element of sentence) {
    
    if (element === "a") {
        count++;
    }

}

console.log(count);




/*
Task-2:
Count how many times a string has the letter a or A
*/


// eta just dekhar jonno..ekhane koto gula a ache r koto gula A ache 

const sentences = "Count how many times a string has the letter a or A";

let counta = 0;

let countA = 0;

for (const elements of sentences) {
    
    if (elements == "a") {
        
        counta++
    }

    else if(elements == "A"){
        countA++
    }

}

console.log(counta);

console.log(countA);


// task 2


const sentencea = 'A and A Title Agency is your trusted title partner providing reliable services in English'

let counts = 0;

for (const element of sentencea) {
    
    if (element == "a" || element == "A") {
        counts++;
    }

}
console.log("A and a have",counts);


/**
 * Task-3:
 * Check whether a string contains all the vowels a, e, i, o, u
 */


const words = "A and A Title Agency is your trusted title partner providing reliable services in English"

let countd = 0;

const vowels = ["a", "e", "i", "o", "u"];


for (const word of words.toLowerCase()) {
    
    if (vowels.includes(word)) {
    
        countd++ ;
    }
    
}
console.log(countd);


/**
Task-4:
If a given string has either x, replace x by y. if the given string has X, replace it by Y.

Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.

 */


// easiest way 

const sentenced = "The foX enjoys playing in the yard.";

    let result = sentenced.toLowerCase().replaceAll("x", "Y" ).replaceAll("y","X");
    console.log(result);

    

// medium way 

    const s1 = "The foxX enjoys playing in the yard.";
const s2 = s1.toLowerCase().split("x").join("Y").split("y").join("X");

console.log(s2);
