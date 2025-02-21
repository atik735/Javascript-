/**
 * upto 100: --> 100
 * more than 101 -200: -->90
 * more than 200: --> 70;
 */

function discount(quantity) {
  if (quantity <= 100) {
    let price = quantity * 100;
    return price;
  } else if (quantity <= 200) {
    let price = quantity * 90;
    return price;
  } else {
    let price = quantity * 70;
    return price;
  }
}

console.log(discount(201));
