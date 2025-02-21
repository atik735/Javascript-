/**
 * first 100 --> 100
 * 101to 200---> 90
 * above 200 -->70
 */

function layerdDiscount(quantity) {
  const first100price = 100;
  const second100price = 90;
  const above200price = 70;

  if (quantity <= 100) {
    const total = quantity * first100price;
    return total;
  } else if (quantity <= 200) {
    const first100pricetotal = 100 * first100price;
    const remainQuantity = quantity - 100;
    const remainingTotal = remainQuantity * second100price;
    const total = first100price + remainingTotal;
    return total;
  } else {
    const first100price = 100 * first100price;
    const second100price = 100 * second100price;
    const remainQuantity = quantity - 200;
    const remainingTotal = remainQuantity * above200price;
    const total = first100price + second100price + remainingTotal;
    return total;
  }
}

let quantityg = 115;
let quantitys = layerdDiscount(quantityg);
console.log(quantitys);

// not completed
