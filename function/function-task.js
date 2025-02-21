/**
Task-1
Take four parameters. Multiply the four numbers and then return the result 
*/

function multiply(num1,num2,num3,num4) {
    const mult = num1 * num2 * num3 * num4;

    return mult;

}

let num1 = 2;
let num2 = 2;
let num3 = 2;
let num4 = 2;
let mults = multiply(num1,num2,num3,num4);
console.log("Multiply the four numbers", mults);


/** 
Task-2
Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.
*/

function evenOdd(num) {
    if (num % 2 === 0) {
        let div = num / 2;
        return div;
    }
    else{
        let mult = num * 2 ;

        return mult;
    }
}

let result = evenOdd(15);
console.log("Div number or multi number is", result);



/** 
Task-3
Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.
*/


function make_avg(array) {
    
    let sum = 0;
    for (const number of array) {
        
        sum += number;

    }
    let size = array.length;

    let avgNum =sum / size;

    return avgNum;
}


let array = [ 2,7,6,4,2];

let avg = make_avg(array);

console.log("Average number of this numb is", avg);












/**
task-4
Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.
*/

function count_zero(binary) {

    let count = 0;

    for (let i = 0; i < binary.length; i++) {
        const element = binary[i];
        

        if (element === "0") {
            count ++;
        }
    }
    return count;
}


let binary = "10010101";

let zeroCount = count_zero(binary);

console.log("the number of 0 is " , zeroCount)






/**
Task-5
Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd  */

function odd_even(value) {
    
    if (value % 2 === 0) {
        return "even";
    }

    else {
        return "odd";
    }
}

let num = 14;

let results = odd_even(num);

console.log(results)