function totalPrice(shirtQuantity, pantQuantity, shoeQuantity) {
  const shirtPrice = 500;
  const pantPrice = 400;
  const shoePrice = 800;

  const totalShirtPrice = shirtQuantity * shirtPrice;
  const totalPantPrice = pantQuantity * pantPrice;
  const totalShoePrice = shoeQuantity * shoePrice;

  const totalCost = totalShirtPrice + totalPantPrice + totalShoePrice;

  return totalCost;
}
const total = totalPrice(2, 2, 1);
console.log(total);
