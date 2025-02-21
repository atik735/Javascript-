//problem:
//given an array of product names,remove duplicates white preserving the original order.use a loop to achieve this without a function.

//example input:
//["Laptop","Phone","Laptop","Tablet","Phone"];
//example output:
//["Laptop","Phone","Tablet"];

let products =["Laptop","Phone","Laptop","Tablet","Phone"];


let productsDUp =["Laptop","Phone","Laptop","Tablet"];

for (let i = 0; i < products.length; i++) {

    let element = products[i];

    if (productsDUp.includes(element)) {
        productsDUp.push(element)
    }

}
console.log(productsDUp);










let names = ["Atik","Emon","Bokul","Atik","Emon"];

let singleName =[];    

for (let i = 0; i < names.length; i++) {
    const element = names[i];

    if (!singleName.includes(element)) {
        singleName.push(element);
    }    
    
}

console.log(singleName);











let flowers = ["Rose","Joba","gendha","Rose","Gladius","Joba"];

let flowersSingle = [];

for (let i = 0; i < flowers.length; i++) {
    const element = flowers[i];
    
    if (!flowersSingle.includes(element)) {
        flowersSingle.push(element);
    }
}
console.log(flowersSingle);















let country = ["Bangladesh","India","Pakistan","Nepal","Nepal","India"];

let countrysi = []

for (let i = 0; i < country.length; i++) {
    const element = country[i];

    if (!countrysi.includes(element)) {
        countrysi.push(element)
    }
    
}
console.log(countrysi);
