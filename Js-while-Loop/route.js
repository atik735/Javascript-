/* 
Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)
*/

let e =1;

while (e <= 100) {


    if (Math.sqrt(e) % 1 === 0) {
        console.log(e);
    }

    if (e === 9) {
     break;   
    }
    e++;
}