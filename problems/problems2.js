// problem
//given an array of products,each with a category,separate them into two arrays:one for electronics and on for clothing.store the result in an object.

//input:

// const products = [
//     {name: "Laptop", category:"Electronics"},
//     {name: "T-Shirt", category:"Clothing"},
//     {name: "HeadPhones", category:"Electronics"},
//     {name: "Jeans", category:"Clothing"}

// ]

//output:
//{
// electronics: {"Laptop", "Headphones"}
// clothing :{"T-Shirt", "Jeans"}
//}


const products = [
    {name: "Laptop", category:"Electronics"},
    {name: "T-Shirt", category:"Clothing"},
    {name: "HeadPhones", category:"Electronics"},
    {name: "Jeans", category:"Clothing"}

]

let productsCategory ={
    electronics: [],
    clothing :[]
}

for (let i = 0; i < products.length; i++) {
    let singleProduct = products[i];

    if (singleProduct.category === "Electronics") {
        
        productsCategory.electronics.push(singleProduct.name);

    }

    else if(singleProduct.category === "Clothing"){
        productsCategory.clothing.push(singleProduct.name)
    }

}
console.log(productsCategory);




const productss = [
    {name: "Laptop", category:"Electronics"},
    {name: "T-Shirt", category:"Clothing"},
    {name: "HeadPhones", category:"Electronics"},
    {name: "Jeans", category:"Clothing"}

]

let productsCategorys ={
    electronics: [],
    clothing :[]
}

for (let i = 0; i < productss.length; i++) {
    let singleProducts = productss[i];
    
    if (singleProducts.category === "Electronics") {
        
        productsCategorys.electronics.push(singleProducts.name)

    }

    else if(singleProducts.category === "Clothing"){
        productsCategorys.clothing.push(singleProducts.name)
    }
}

console.log(productsCategorys);