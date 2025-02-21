 
//  porperty 

const person ={
    name : "Atik Hassan",
    age : 21,
    profession: "Student",
    married: false,
    salary : 25000,
    "full name ": "Atik Hassan"
}

// console.log(person);  //eta hosse full object show kore



// bracket notation 

// dot notation

console.log(person.profession); // dot notation ..eta korte variable er nam..properties dite hobe


const income = person.salary;

console.log(income); //eta hosse ekta alada variable declare kre o object er man print kora jai


// bracket notation 

console.log(person["married"]); //third bracket diye dekhte hoi


// eta variable diye kivabe kora jai 
const ages = person["age"];

console.log(ages);



// value change  kora jai dot notation diye o abr bracket diye o

person.salary = 2800; 
person["age"] = 35;

person['full name '] = "Md Atik Hassan"

// abr bracket/dot notation er jonno alada variable declare kore o kora jjai

const amrBari = "profession"; //ekhan a keyname ta dite hobe..pore oita k abr declare kore var er nam diye notun value add korte hobe.


person[amrBari] = "Developer";


console.log(person);

