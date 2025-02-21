var orangePrice = 20;
var chocolate = 0.5;
var applePrice = '20';
var grapsprice = parseInt("20");

var khejurprice = parseInt('thirty');

var malta= parseFloat("2.5");



console.log(typeof orangePrice);
console.log(typeof chocolate);
console.log(orangePrice + chocolate);
console.log(chocolate + applePrice); //string er jonno ekhan nan dekhaice
console.log(grapsprice);

console.log(khejurprice); //string er praseint use korle seta number hoi..kintu seta number hote hobe..kono lekha hote parbena


console.log(chocolate + khejurprice); //khejurprice er sathe deoar karon a amn hyse.karon eta number na tai
console.log(malta);//eta float number bujhai

console.log(malta + chocolate);



//float number jog kora

var first = 0.1;
var second = 0.2;


var total = first + second;//total ta hosse jog korar jonno use kora hyse

//ekhan a output amn houar karon hosse value..float er kisu value ache.ja plus korle amn onk songkha ase

//float er plus ta kisuta kom beshi kora jai jevabe

//akhn eta k ekta fixed value deoa jai..jeta fixed porjonto jabe..er beshi jabe na

// seta hosse amn 

console.log(total.toFixed(5)); //ekhan 5deoar karon a dosomik er por 5ta songkha asce ..1-20 porjonto jkono  songkha bosaile..sei porjonto songkha asbe dosomik er por


const num = 50 / 0; //eta dile ekhan a output infinity dekhabe..r jdi -50 deoa hoi tahole..-infinity dekhabe
console.log(num);



// Arithmatic operator 

var price = 52 ;
// price = price + 52 ;
price += 52;
console.log(price);



var biscuit = 52 ;
// biscuit = biscuit - 20 ;
biscuit -= 20;
console.log(biscuit);


var vaja = 52 ;
// vaja = vaja * 8;
vaja *= 8;
console.log(vaja);



// isNaN value  

//isNaN a jdi value number hoi tahole false dekhabe..r jdi value number na hoi tahole true dekhabe

var digit = 25;
var numb = "atik";
var a =258;
console.log(isNaN(numb));


// number method 

var someDigit = Number("254545"); //string k number a convert kore

console.log(someDigit);

var TrueFalse = Number(true); //Number method boolean er true false k 1 o 0te convert kore

console.log(TrueFalse);

console.log( typeof(TrueFalse));





//string concatinate

var firstName = "Atik";
var lastName = " Hassan";

var fullName = firstName + lastName;

console.log(fullName);

console.log("My name is " + fullName);

console.log( "My name is " + firstName + " Hassan" );


var num1 = 20;
var num2 = 30 ;

console.log("num1 = " + num1 + " and num2 = " + num2);