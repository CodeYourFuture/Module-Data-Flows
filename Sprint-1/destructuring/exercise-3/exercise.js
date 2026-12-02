let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

function printReceipt(order) {
  console.log(`${"QTY".padEnd(8)}${"ITEM".padEnd(21)}TOTAL`);
  let totalPence = 0;

  for (const { quantity, itemName, unitPricePence } of order) {
    const itemTotalPence = quantity * unitPricePence;
    totalPence += itemTotalPence;

    console.log(
      `${String(quantity).padEnd(8)}${itemName.padEnd(21)}${(itemTotalPence / 100).toFixed(2)}`
    );
  }
  console.log(`\nTotal: ${(totalPence / 100).toFixed(2)}`);
}
printReceipt(order);
