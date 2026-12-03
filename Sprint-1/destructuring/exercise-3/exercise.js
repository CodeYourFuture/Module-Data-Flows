let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

function orderTotal(order) {
  let total = 0;
  console.log(`${"QTY".padEnd(10)}${"ITEM".padEnd(20)}${"TOTAL".padStart(10)}`);

  for (const theOrder of order) {
    const { itemName, quantity, unitPricePence } = theOrder;
    const itemTotal = quantity * unitPricePence;
    const itemTotalPounds = (itemTotal / 100).toFixed(2);
    total = total + itemTotal;
    console.log(
      `${quantity.toString().padEnd(10)}${itemName.padEnd(20)}${itemTotalPounds.padStart(10)}`
    );
  }
  const fullTotal = (total / 100).toFixed(2);
  console.log(`\n Total: ${fullTotal}`);
}
orderTotal(order);
