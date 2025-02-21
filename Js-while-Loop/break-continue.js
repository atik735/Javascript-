let i = 54;

while (i >= 30) {

    console.log(i);

    if (i <= 40) {
        break;
    }

    i--
}



let n =0;
while (n < 50) {
    n++;
    if (n % 5 !==0){
        continue;
    }
    console.log("continue with while loop", n);
}