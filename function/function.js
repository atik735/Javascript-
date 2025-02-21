
function number (x,y) {
    console.log("your input number is", x,y);
    const sum = x + y;
    console.log("sum of all number is ", sum );
}
number(10,343);

function manyNumber(a,b,c,d,e,f) {
    console.log(`your provided number is ${a},${b},${c},${d},${e},${f}`);
    const total = a * b * c * d * e * f

    console.log("sob number gun korle paoa jai ", total ,"tk");
    
}

manyNumber(32,42,343.2,2112.43,32,11)


// function declare korar niom 
/**
function name(paramitar){
    console condition sob er vitor
}

baire ese function k call kora jai jmn

function er nam
name(er vitor paramitar er input dite hobe)
 */



console.log(`---------------------------------`)

// double korar function 


function doubleIt(number) {
    const double = number * 2;

    console.log(`your number is ${number}`);

    console.log(`after double your number ${double}`);
    
    
}

doubleIt(4);
console.log(`great you are`)
console.log (`------------------`)

doubleIt(13);

console.log (`------------------`)

doubleIt(3232);


console.log (`------------------`)

// borgo ber korar niom 

function square(number) {
    console.log(`here is your input number  ${number}`)

    let square = number * number;

    console.log(`here is your square number ${square}`);
    
}

square(21)
console.log (`------------------`)

square(51)
console.log (`------------------`)

// abr variable declare kore o tarvitor call kora jai jmn 

let melaboro = 2223;
square(melaboro);

console.log (`------------------`)

let chotoNumber = 2323233;

square(chotoNumber)



console.log (`------------------`)


// function use kore defference ber korar niom 

function difference(fatherAge , myAge) {
    
    const diff = fatherAge - myAge;

    console.log(fatherAge , myAge , "Difference between the age is", diff)

}

let fatherAge = 53;

const myAge = 20;

difference(fatherAge,myAge);