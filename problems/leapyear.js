
function leapYear(year) {
    
    if (year % 100 === 0 && year % 400 === 0) {
        return true;
    }

    else if (year % 100 !== 0 && year %4 ===0){

        return true;

    }

    else{
        return false;
    }

}

let leap = leapYear(2400)
console.log(leap);