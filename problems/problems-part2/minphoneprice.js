function getcCheapestPhone(phones) {
  let phone = phones[0];

  for (const cheapPhone of phones) {
    if (cheapPhone.price < phone.price) {
      phone = cheapPhone;
    }
  }
  return phone;
}

const mobiles = [
  { name: "Samsung", price: 25000, camera: "12mp", color: "black" },
  { name: "IPhone", price: 100000, camera: "12mp", color: "black" },
  { name: "Oppo", price: 30000, camera: "12mp", color: "black" },
  { name: "walton", price: 10000, camera: "12mp", color: "black" },
  { name: "Nokia", price: 20000, camera: "12mp", color: "black" },
];

console.log(getcCheapestPhone(mobiles));
