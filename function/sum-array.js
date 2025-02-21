function sumOfNumber(number) {
    // console.log(number);
    let sum = 0;
    console.log(number);
    for (let i = 0; i < number.length; i++) {
        const element = number[i];
        sum += element;
    }
    return sum;
}

const num = [2,3,4,2,1,13,4];
console.log(sumOfNumber(num))





// for of 

function sumOfAllnumber(numb) {
    console.log("given number is",num)
    let sum = 0;
    for (const number of numb) {
        sum += number;
    }
    return sum;

}

let nums =[23,53,23,443,54,4532,6,52];

let sum =  sumOfAllnumber(nums);

console.log("total number is" , sum);