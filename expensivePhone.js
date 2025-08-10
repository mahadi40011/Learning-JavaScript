const phones = [
  { brand: "vivo", price: 24000, camera: "48mp", color: "blue" },
  { brand: "samsung", price: 80000, camera: "200mp", color: "black" },
  { brand: "xoami", price: 18000, camera: "12mp", color: "lightgreen" },
  { brand: "redmi", price: 25000, camera: "24mp", color: "gray" },
  { brand: "iphone", price: 180000, camera: "50mp", color: "black" },
  { brand: "walton", price: 15000, camera: "8mp", color: "skyblue" },
];

function expensivePhone(phones) {
  let exPhone = phones[0];
  for (const phone of phones) {
    if (phone.price > exPhone.price) {
      exPhone = phone;
    }
  }
  return exPhone;
}
const maxPricePhone = expensivePhone(phones);
console.log(maxPricePhone);
