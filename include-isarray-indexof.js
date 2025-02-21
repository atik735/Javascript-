let numbers = [25, 54, 24, 24, 64, 454, 42, 54];

console.log(numbers.includes(64));

console.log(numbers.includes(255)) //includes hosse..ei value ache ki nei..jdi thake tahole true dekhabe..na thakle false dekhabe

if(numbers.includes(245)){
    console.log("I love numbers");
}

else{
    console.log("i dont like numbers");
}


let fruits=["pineaple","apple","orange","graps"];

console.log(fruits.indexOf("graps")); //index of hosse ei value er index number koto

console.log(fruits.indexOf("mango"));





// isArray ki na 


let nums =[];

let country = ["bangladesh","india","pakistan","nepal"];

let food = 'bis cu i t'


console.log(Array.isArray(nums))
console.log(Array.isArray(country))
console.log(Array.isArray(food))