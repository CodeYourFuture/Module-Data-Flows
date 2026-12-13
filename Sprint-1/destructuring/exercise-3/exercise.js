let order = [
  { itemName: "Hot Cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

function formatPence(pence) {
  return (pence / 100).toFixed(2);
}

function formatReceiptLine(quantity, itemName, itemTotalPence) {
  const quantityColumn = String(quantity).padEnd(8);
  const itemColumn = itemName.padEnd(20);
  const totalColumn = formatPence(itemTotalPence);

  return `${quantityColumn}${itemColumn}${totalColumn}`;
}

function printReceipt(items) {
  let totalPence = 0;

  console.log("QTY     ITEM                TOTAL");

  items.forEach((item) => {
    const { itemName, quantity, unitPricePence } = item;
    const itemTotalPence = quantity * unitPricePence;

    totalPence += itemTotalPence;
    console.log(formatReceiptLine(quantity, itemName, itemTotalPence));
  });

  console.log("");
  console.log(`Total: ${formatPence(totalPence)}`);
}

printReceipt(order);
