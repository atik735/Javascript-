function sumOfEven(number) {
    console.log("given number is",number);
    let evenNumber = [];
    for (const even of number) {
        
        if (even % 2 === 0) {
            evenNumber.push(even);
        }
    }
    return evenNumber;
}

let num = [23,32,34,56,75,12,2,4,6];

let even = sumOfEven(num);
console.log("All even number is" ,even)




function evensNumber(numb) {
    
    console.log("your given number is", numb);
    
    let sum = 0;
    let evensNumber = [];
    for (let i = 0; i < numb.length; i++) {
        const evensElement = numb[i];
        
        if (evensElement % 2 === 0) {
            sum += evensElement;
            evensNumber.push(evensElement);
        }
        
    }
    console.log("all even number is",evensNumber)

    return sum ;
}

let nums = [8,23,33,2,4,5,67,44,12];

let evens = evensNumber(nums);
console.log("even number sum is", evens)