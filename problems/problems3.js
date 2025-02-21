
//Problem:
//Given a product price as a string (e.g., "$249").extract the numeric digits and calculate their sum.

//imput:
//"$249"

//output
//15

let number = "$249"

let sum = 0;

for (let i = 0; i < number.length; i++) {
    
    let element = number[i]
    // console.log(element)

    if (!isNaN(element) && element !== " ") {

        sum += parseInt(element)
    }
}

console.log(sum)









/**
 * same thing uporer ta o ja nicher ta o tai..halka ektu change
 */


//Problem:
//Given a product price as a string (e.g., "$249").extract the numeric digits and calculate their sum.

//imput:
//"$249"

//output
//15


let numbers = "$249 2";

let sums = 0;

for (let i = 0; i < numbers.length; i++) {
    const elements = numbers[i];

    if (!isNaN(elements) && elements !== " ") {

        sum += +elements;

    }
    
}
console.log(sums);




