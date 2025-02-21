    // task 1 

let fruits = ["mango", "orange", "apple", "graps", "guava"];

console.log(fruits[2]);

fruits[1]="Jambura";

console.log(fruits);

// task 2

let tourist=["cox's bazar", "sajek", "kuakata"];

tourist.push("Bandarban");

tourist.push("khagrachori", "rangamati");

tourist.pop()

console.log(tourist);

console.log(tourist.length); //array er vitor koto gula value ache ta dekha jai length er maddhome;


// task 3 

let books = ["bangla", "english", "math", "physics", "chemistry", "javascript"];

console.log(books.includes("javascript"))

if(books.includes("javascript")){
    console.log("i have javascript book");
}

else{
    console.log("i haven't javscript book");
}


// task 4 

let pakhi =["ami pakhi","tumi pakhi","bulbuli","kobutor"];
let numb =[];
let num2 = 25;
let string3 = "hi i am atik";
let truefalse = [true, false, true, false]

console.log(Array.isArray(pakhi));

console.log(Array.isArray(numb));
console.log(Array.isArray(num2));
console.log(Array.isArray(string3));
console.log(Array.isArray(truefalse));


if(Array.isArray(string3)){
    console.log("this variable is array")
}
else{
    console.log("is not array")
}



// task 5

let names = ["atik", "emon", "shorifa", "tonni", "bokul"];

let country = ["bangladesh", "india", "pakistan", "felistine"];

let number = [1, 2 , 3 , 5, 6];

console.log(names);
console.log(country);
console.log(number);

console.log(names.concat(country).concat(number));

console.log(names.join().country)

