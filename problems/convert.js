function inchToFeet(inch) {
    
    const feet = inch / 12;

    let justFeet = parseInt(feet);

    const inchs = inch % 12;

    const feetInch = `${justFeet} ft ${inchs} inch`

    return feetInch;

}

let inch = 75;

let feets = inchToFeet(inch);

console.log(feets)



function mileToKm(mile) {
    
    const km = parseInt(mile * 1.60934);

    const miles = parseFloat(mile % 1.60934);

    const kmMiles = km+ " km " + miles.toFixed(3) + " mile ";

    return kmMiles;
}


let mile = 10;

let Km = mileToKm(mile);

console.log(Km);

