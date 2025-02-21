function sum(number) {
  const sum = number + number;

  return sum;
}

// let num1 = ;

console.log(sum(23));

// boleean paramitar

function doubleOrTriple(num,doDouble) {

    if (doDouble === true){
        let double = num * 2;

        return double;
    }

    else{
        let triple = num * 3;

        return triple
    }

}

let num2 = 45;

let hahaaha = true;

console.log(doubleOrTriple(num2,hahaaha))

console.log(doubleOrTriple(50,false));

// string 

function str(country) {
    
        const desh = country.length;

        console.log(country,desh)
}

let countrys = str("Bangladesh");




// array length check;


function arraylen(num) {
    const len = num.length;

    return len ;
}

let number = arraylen([32,32,4,5,42,2,33,534,2321,12,2,1,5,3,4,4]);

console.log("length of the number is",number)


