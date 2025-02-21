const numbers =[1,2,3,4,5,6,7]

console.log(numbers.reverse())  //array reverse


// reverse with unshift 

const number =[1,2,3,4,5,6,7]

const revs =[];

for (const num of number) {

    revs.unshift(num);

}
console.log(revs);


// unshift loop kore reverse 
const numberss =[1,2,3,4,5,6,7];

let unshiftNumber = [];
for (let i = 0; i < numberss.length; i++) {
    const element = numberss[i];

    unshiftNumber.unshift(element)

}
console.log(unshiftNumber)



// push kore reverse 
const numbere =[1,2,3,4,5,6,7];

let pushNumber = [];

for (let i = numbere.length -1; i > 0; i--) {
    const element = numbere[i];

    pushNumber.push(element)
}

console.log(pushNumber)







// string k reverse korar way 

const numbersss = "My name is atik Hassan"

let words = numbersss.split(" ")

let reverse = "";

for (let i = words.length - 1; i >= 0; i--) {
    const element = words[i];
    reverse+= element;

    if (i > 0) {
        reverse += " ";
    }
}

console.log(reverse)