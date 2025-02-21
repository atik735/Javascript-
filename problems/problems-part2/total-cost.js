function totalcost(productsPrice) {
  let total = 0;
  for (const element of productsPrice) {
    let thisproductscost = element.price * element.quantity;

    total += thisproductscost;
  }

  return total;
}

const products = [
  { name: "shampo", price: 300, quantity: 2 },
  { name: "chiruni", price: 100, quantity: 3 },
  { name: "shirt", price: 700, quantity: 5 },
  { name: "pant", price: 1200, quantity: 1 },
];
let prodct = totalcost(products);
console.log("Total cost of Money", prodct);
