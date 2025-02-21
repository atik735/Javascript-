/**
 * function takes an array as parameter
 * give me the average of the odd numbers in the array
 * 
 */

function oddAverage(numbers) {
    let sum = 0;
    let oddNUm = []

    for (const odd of numbers) {
        
    if (odd % 2 !==0) {

        oddNUm.push(odd);
        sum += odd ;

    }       
}

    let oddlen = oddNUm.length;

    if (oddlen === 0 ) {
        return 0;
    }

    let avg = sum / oddlen;
    
    return avg;
}

let num = [24,21,43,2,1,4,67,54,34,23,53];

let allNum = oddAverage(num);
console.log(allNum)