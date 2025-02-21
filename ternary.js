// const money = 200;

// if (money>300){
//     console.log("ami motamoti borolok"  )
// }
// else {
//     console.log("ami khub e gorib")
// }

const money = 555;


// condition ? condition true hole : codition false hole 

money > 200  ? console.log("ami borolok"):  console.log("ami gorib")


let price = 400;
const isLeader = false;

// if(isLeader === true){
//     price = 0;
// }

// else{
//     price = price + 300;
// }

// console.log(price);


// ternary 

price = isLeader === false? console.log(price): console.log(price + 300);



let prices = 7000;
const Atik = true;

// if((prices > 1200 && Atik === true) || price >=500){
//     console.log("i am ripon video")
// }

// else{
//         console.log("atik is my boy");
// }

// ternary

(prices > 800 && Atik === false) || price >=500  ? console.log("i am ripon video"):console.log("atik is my boy")



// amr resturant ache,,sei resturant a leader er jonno 1000tk er niche sob free.r 1000 er upor gele half tk dite hobe,,r sadharon manus er jonno r o 100 tk beshi


// nested ternary 

let priced = 500;
let isLeaderd = true;

if(isLeaderd === true){
    if(priced > 1000){
        priced = priced/2;
    }

    else{
        priced
    }
}

else{
    priced= priced + 900 + "tk"
}
console.log(priced);


// nested if else tarnary

// priced > 1000? console.log(priced=priced/2) : console.log(priced)  eta nested ongsher ternary alada vabe kore neoa..pore ei if er jagai ei nested ta bosai dichi


priced = isLeaderd === true ? priced > 1000? console.log(priced=priced/2) : console.log(priced)
:console.log(priced= priced +900 +"tk")








// ---------------------------------------------- 

// programming hero ternary task 





let num1 =90;
let num2 =70;
let result 

// if (num1>num2){
//     console.log( "Double Result is " + (result=num1 * num1));
// }

// else{

//     console.log( "sum of the value is" + (result = num1 + num2));
// }

// -------------------
// ternary 
num1>num2 ? console.log( "Double Result is " + (result=num1 * num1)) : console.log( "sum of the value is " + (result = num1 + num2));






// -----------------------------------



let age = 18;
// if (age >= 18){
//     console.log("He/she is Adult")
// }

// else(
//     console.log(
//         "Minor"
//     )
// )

// age >=18 ?console.log("He/she is Adult"): console.log("Minor");


// another way to ternary

let results = age >=18 ? "adult" : "minor";
console.log(results);



let score =70;
// let resultd
// if(score>=50){
//     if(score>=80){
//         console.log("You passed with very good number");
//     }
//     else{
//         console.log("just passed");
//     }
// }

// else{
//     console.log("you Failed")
// }



let resultd = score>=50? score>=80?"You passed with very good number":"just passed":"you Failed"

console.log(resultd);