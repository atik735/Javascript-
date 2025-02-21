

// slice 

let city ="jashore,bagherpara,dhaka,khulna";
console.log(city.slice(8, 15)); //ekta way

let part = city.slice(19, 25);
console.log(part);


// split 

const sentence = "Hi this is atik hassan, your man is";


console.log(sentence.split('' ));//ekta niom..etta te sob index k quote er vitor rakhe..faka space porjonto
console.log(sentence.split( ' '))//r ekta niom..eta te proti word er majkhane faka thakbe

console.log(sentence.split("is"));


const friendsStr = 'atik,patik,matik,chatik,gatik,pungapatik';

const friends = friendsStr.split(','); //eta string array er element a convert kore;

console.log(friends);








// join 

const place = ["bangladesh","Rangamati","Kuakata","coxs baziar", "sajek"];

console.log(place.join()); //join array k jora dei..kono alada element hisabe rakhe na..


const realFriends = [ 'atik', 'patik', 'matik', 'chatik', 'gatik', 'pungapatik' ]

console.log(realFriends.join(" | ")); //join er vitor ja deoa hobe..seta proti ta elemenet er majhkhane majhkahne jog hoye jabe;

console.log(realFriends.join(" - ")); 




            // concat 

const first = 'Atik';

const last = 'Hasan';

// const fullName = first + " " + last;

const fullName2 = first.concat( " ",last);


console.log(fullName2);







// includes



const names = [ 'atik', 'patik', 'matik', 'chatik','gatik', 'pungapatik' ];
console.log(names.includes("chatik")); //includes hosse..array/str er vitor eita ache ki na










/** sub str */ 


const aString = "Mozilla";

console.log(aString.substr(0, 1)); // 'M'
console.log(aString.substr(1, 0)); // ''
console.log(aString.substr(-1, 1)); // 'a'
console.log(aString.substr(1, -1)); // ''
console.log(aString.substr(-3)); // 'lla'
console.log(aString.substr(1)); // 'ozilla'
console.log(aString.substr(-20, 2)); // 'Mo'
console.log(aString.substr(20, 2)); // ''


const str = 'Mozilla';

console.log(str.substr(1, 2));
// Expected output: "oz"

console.log(str.substr(2));
// Expected output: "zilla"







/** sub string */ 

const text = "Mozilla";

// Takes 4 last characters of string
console.log(text.substring(text.length - 4)); // prints "illa"

// Takes 5 last characters of string
console.log(text.substring(text.length - 5)); // prints "zilla"

console.log(text.substring(text.length - 5));   

console.log(text.substring(-5, 2)); // "Mo"
console.log(text.substring(-5, -2)); // ""




