// divide by 3 

let sum = 0;

for(let i =1;i<=30;i++){

    if(i % 3 ===0){
        console.log("divide by 3 number is",i);
        sum += i;
    }
}

console.log("sum of divde by 3 number is ", sum);



// divide by 3 or 5


for(let i = 1;i <= 30; i++){

    if(i % 3 === 0 || i % 5 ===0){
        console.log("divide by 3 or 5 number is",i);
    }
}


// divide by 3 and 5


for(let e = 1;e <= 30; e++){

    if(e % 3 === 0 && e % 5 === 0){
        console.log("divide by 3 and 5 number is", e);
    }
}