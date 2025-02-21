function multiply(num1, num2) {
  if (typeof num2 === "number" && typeof num1 === "number") {
    const mult = num1 * num2;
    return mult;
  } else {
    return "Invalid";
  }
}
const result = multiply("10");
console.log(result);

// object er type of

function getPrice(prodcts) {
  if (prodcts !== "object" && Array.isArray(prodcts) === false) {
    return Invalid;
  }
  const price = prodcts.price;
  return price;
}

const price = getPrice({ name: "light", price: 35, color: "black" });
console.log(price);
