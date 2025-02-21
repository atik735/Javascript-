
let number = 1;

while (number <= 100) {

    let numbers= number.toString()

    if (number == 1) {
        console.log(number);
    }
    number ++;
}

let count =0;

for (let i = 0; i <= 100; i++) {

    let oneFoundCount = i.toString();
    for (const number of oneFoundCount) {
        
        if (number === '1') {
            count++;
    }
   }
}
console.log(count)
