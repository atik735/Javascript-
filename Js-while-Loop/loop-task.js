// task 1
/***

"I will invest at least 6 hrs every single day for next 60 days!" this message 60 times. So display this.

 */


let commit = 1

while (commit <=60) {
    console.log(commit,"I will invest at least 6 hrs every single day for next 60 days!");

    commit++;
}




// sub task 1
/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */


let num =61;

while (num <= 100) {
    if(num % 2 !==0){
        console.log("odd numbes is" , num);
    }

    num++;
}


/***

Subtask-2:

Find all the even numbers from 78 to 98.

 */


let even = 78;

while (even <= 98){

    if(even % 2 ===0){
        console.log("Even number is :", even);
    }    

    even++;
}









/***

Subtask-3:

Display sum of all the odd numbers from 81 to 131.

 */

let odd = 80;
let sum =0;

while (odd <=131) {
    if(odd % 2 !==0){
        console.log("odd number is", odd);

        sum =sum + odd;

        console.log("sum is",sum);
    }
    
    odd++;
}


// sa




// /**
// Subtask-2:

// Display sum of all the even numbers from 206 to 311.

//  */


// let evens =206;

// let total =0;

// while (evens <=311) {
//     if(evens % 2 ==0){
//         console.log("even number is", evens);

//         total = total + evens;

//         console.log("total numbers is", total);
//     }

//     evens++;
// }



// let evenss = 81;
// let totals = 0;

// while (evenss <= 131) {
//     console.log("Even number is", evenss);
//     totals += evenss;
//     console.log("Total sum is", totals);
    
//     evenss += 2; // Increment by 2 to get the next even number directly
// }

// console.log("Final total sum of even numbers:", totals);


// /***

// Subtask-2:

// Display sum of all the even numbers from 206 to 311.

//  */

// let ceven = 206;
// let sums = 0;

// while (ceven <=311) {
//     console.log("ceven number is" , ceven);

//     sums =sums + ceven;
//     console.log("sums of", sums)

//     ceven +=2;
// }





// /***

// Subtask-1:

// Display sum of all the odd numbers from 81 to 131.

//  */


// let odds =81;
// let sumss = 0;

// while (odds<=131) {
//     console.log("odds numbe is" , odds);

//     sumss =sumss + odds;

//     console.log(sumss);

//     odds += 2;
// }



/***

Subtask-1:

Display sum of all the odd numbers from 81 to 131.

 */

let number = 81;

let sumi = 0;

while (number<=131) {
    if(number % 2 !==0){
        console.log("odd number is", odd);
        
        sumi+=number;
        console.log("sumof all odd number is", sumi);
    }

    number++;
}


/***

"I will invest at least 6 hrs every single day for next 60 days!" this message 60 times. So display this.

 */

let day = 1;

while (day <=60) {
    console.log(day,"I will invest at least 6 hrs every single day for next 60 days!");

    day++;
}



/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */

// 2 way to find odd number/even number 

let oddNumber =61;

while (oddNumber<=100) {
    console.log("odd number is",oddNumber);

    oddNumber += 2;
}


// this is the better way 

let oddNumbers = 61;

while ((oddNumbers <=100)) {

    console.log(oddNumbers);
    if (oddNumbers % 2 !==0) {
        console.log("oddNumber is", oddNumbers);
    }
    oddNumbers++;
}






// countdown task 


let count = 21;

while ( count >= 15) {

    console.log(`from 21 to 15 is ${count}`);

    count--;
}


/**

display odd number from 55 to 85 and skip the numbers divisible by 5.
 */

let oddN =55;

while (oddN <=85) {
    oddN++

    if (oddN % 5 == 0) {
        continue;
    }
    console.log("without divisibale by 5 number is", oddN);


}



/* 
Write a loop to print even numbers from 1 to 40. Use continue to skip odd numbers.
*/

let evenN = 1;

while (evenN <=40) {

    if (evenN % 2 !== 0) {
        evenN++;
        continue;
    }

    console.log("even number is", evenN);
    evenN++;
}




/* 

Write a loop 1 to 200. Use break to exit the loop once you find 100.

*/


let loop = 1;

while (loop <= 200) {
    
    console.log(loop);
    if (loop >= 100) {
        break ;
    }
    loop++;
}




/* 
Write a while loop that adds numbers starting from 1, but stops (using break) as soon as the sum reaches or exceeds 100
*/


let adds =1;
let sums =0 ;
while (true) {
    sums += adds;

    console.log(adds);

    if (sums >= 100) {
        break;
    }

    adds ++;
}
console.log(sums);




/* 
Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)
*/
// let i = 1;
// let suma = 0;

// // while (i <= 100) {
// //     suma = i**2;
// //     i++;
// //     if (suma >= 100) {
// //         break
// //     }
// //     console.log(suma);
// // }



/* 
Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)
*/

let e =1;

while (e >= 100) {

    console.log(e);

    if (Math.sqrt(e) && parseInt(e)) {
        break;
    }
    console.log(e);
    e++;
}