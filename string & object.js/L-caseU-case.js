// const school = "Jamdia high school";

// const subject = "English"

// if (school === subject ) {
//     console.log("School name is",  school.toUpperCase());
    
// }
// else(
//     console.log("subject nam is ", subject.toLowerCase())
// )


// const drink = "water" ; 

// const pani = "WATER"; //Case sensitive houai water 2ta same na


// if(drink.toUpperCase() === pani.toUpperCase()){//ekhan case sensitive water 2ta kei lower case a convert kora hyse,,jate era 2jon e equal equal hoi

// console.log("pani dekhi sob jagai")}

// else{
//     console.log("pani koi..pani daw")
// }




// const cricket = "India Cricket";

// const game =" India Cricket"; //ekhane India er age faka thakai cricket = game true na..eder true korte trim use kora hoi..trim use korle samner pichoner faka jaiga bad diye dei

// if (cricket.trim() === game.trim()) {
//     console.log("cricket is a fantastic game")
// } else {
//     console.log("cricket is not very interesting");
    
// }








let myObject = {
    name: 'John Doe',
    age: 25,
    city:'Example CIty',
    isStudent:true
};

for(let key in myObject){
    // console.log(`key: ${key} | typer: ${typeof myObject[key]}`);


    console.log("key: " + key + " | " + "typer: " + typeof myObject[key]);
} 