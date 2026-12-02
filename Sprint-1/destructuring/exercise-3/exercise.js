let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

function formatPrice(pence) {
  return (pence / 100).toFixed(2);
}
const quantityWidth = 8,
  itemWidth = 20;

console.log(`${"QTY".padEnd(quantityWidth)}${"ITEM".padEnd(itemWidth)}TOTAL`);

let total = 0;
for (const item of order) {
  const { itemName, quantity, unitPricePence } = item;
  const totalItemPrice = unitPricePence * quantity;
  console.log(
    `${String(quantity).padEnd(quantityWidth)}${itemName.padEnd(20)}${formatPrice(totalItemPrice)}`
  );
  total += totalItemPrice;
}
console.log(`\nTotal: ${formatPrice(total)}`);
