const mobile = {
    brand: 'samsung',
    price:25000,
    color: 'black',
    screen: "6Inch",
}

// for (const key in mobile) {

//         console.log(key, ":", mobile[key] );

// }



// forof loop 

const prop = Object.keys(mobile); //for of a out put dekhate gele...var k array te convert korte hoi

console.log(prop);

for (const abcd of prop) {

    console.log(abcd, ":" , mobile[abcd]);
}






// for of a output show korte hole var k object a banai nite hobe 

// for of check 

let person ={
    name : "Atik Hassan",
    age : 21,
    profession: "Student",
    married: false,
    salary : 25000,
    "full name": " MD Atik Hassan"
}


console.log(person['married'])


let abcde = Object.keys(person);
    

for (let mathakharap of abcde) {

    console.log(mathakharap, ":", person[mathakharap])
}












