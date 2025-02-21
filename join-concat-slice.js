let country = ["India", "Bangladesh", "pakistan","brazil", "argentina","spain"]

console.log(country.join( " + "));

// let countrys = ["India", "Bangladesh", "pakistan","brazil", "argentina","spain"]

console.log(country.join());

// let manyCountry = ["India", "Bangladesh", "pakistan","brazil", "argentina","spain"]

console.log(country.join( " | "));



// concat 

let data1=["apple", "google", "open Ai"];

let data2 = ["mango","cricket", "football"];

alldata = data1.concat(data2); //concat hosse..2ta  variable k jog kore

console.log(alldata);


// slice 


console.log(country.slice(4, 5)); //slice hosse..array er item k cut kore 


console.log(country.slice(2, 5));


// splice 


let fruits =["Banana","Orange","Apple","Mango","liche","ceucumber","ceucumber","Apple"];

let newfruits =fruits.splice(2,3);  //eta nirdishto porjonto kete niye ashe
console.log(newfruits);



let football =["barcelona","realmadrid","man city","Man utd"];

football.splice(3,0, "ATM","Arsenal");//ekhan a 3 er jagai ei atm r arsenal bosbe..r 0mane hosse joto input ache sob gula bosbe

console.log(football);

