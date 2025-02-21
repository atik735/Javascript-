// task 1
const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    "golden rod": '#daa520'
};

console.log(colors["golden rod"]);

// task 2

const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020,
    "passenger capacity" : 5,
};

console.log(car);

// task 3

const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};

console.log( student.physics.marks);


/**
Task-5 (Hard)


Loop through an object and print the key-value pairs with their types

Input:

let myObject = {

name: 'John Doe',
age: 25,
city: 'Example City',
isStudent: true
};

Output:


key: name | type:  string
key: age | type:  number
key: city | type:  string
key: isStudent | type:  boolean  */



// এক নাম্বার নিয়ম 

// for use kore 

console.log("1number niom")

let myObject = {

    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true
    };

    let prop = Object.keys(myObject);

    let value = Object.values(myObject);

    for (let i = 0; i <prop.length; i++) {


        let props = prop[i];
        let values =typeof value[i];

        // console.log( "key" , ":" , props , "|" , "type" , ":", values )

        console.log(`key : ${props} | type : ${values}`)
        
    }


    // ২নাম্বার নিয়ম

    // for in use kore 

    console.log("2 number niom");
    
    
    let myObjects = {

        name: 'John Doe',
        age: 25,
        city: 'Example City',
        isStudent: true
        };

        for (const key in myObjects) {

            console.log(`key: ${key} | type: ${typeof myObjects[key]}`)

        }




// 3নাম্বার নিয়ম

// for of use kore 

        console.log( '3number niom')
    let myObjectss = {

        name: 'John Doe',
        age: 25,
        city: 'Example City',
        isStudent: true
        };

let keys = Object.keys(myObjectss);  //for of এ লুপ চালানোর জন্য object কে আরে তে রুপান্তরিত করতে হবে

for (const key of keys) {
        console.log( "key:", key, "|" , "type:", typeof myObjectss[key]);
}
