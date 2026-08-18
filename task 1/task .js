const orders = [
  { id: 1, status: "valid", stockAvailable: true, amount: 100 },
  { id: 2, status: "cancelled", stockAvailable: true, amount: 200 },
  { id: 3, status: "valid", stockAvailable: false, amount: 150 },
  { id: 4, status: "valid", stockAvailable: true, amount: 300 },
  { id: 5, status: "invalid", stockAvailable: true, amount: 250 },
  { id: 6, status: "valid", stockAvailable: false, amount: 400 },
  { id: 7, status: "valid", stockAvailable: false, amount: 500 }
];

function processOrders(orders) {
  let totalRevenue = 0;
  let successfulOrders = 0;
  let processedOrders = 0;

  let skippedInRow = 0;
  let stockFailures = 0;

  let stopMessage = "";

  for (let i = 0; i < orders.length; i++) {

    processedOrders++;

    // Check if the order should be skipped
    if (
      orders[i].status === "cancelled" ||
      orders[i].status === "invalid" ||
      orders[i].stockAvailable === false
    ) {
      skippedInRow++;

      // Count stock failures
      if (orders[i].stockAvailable === false) {
        stockFailures++;
      }

    } else {
      // Process successful order
      totalRevenue += orders[i].amount;
      successfulOrders++;

      // Reset consecutive skipped orders
      skippedInRow = 0;
    }

    // Check stop conditions
    if (skippedInRow === 3 || stockFailures === 3) {
      stopMessage = "System stopped due to critical failure";
      break;
    }
  }

  return {
    totalRevenue: totalRevenue,
    successfulOrders: successfulOrders,
    processedOrders: processedOrders,
    stopMessage: stopMessage
  };
}

console.log(processOrders(orders));