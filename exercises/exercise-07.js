// Exercise 7
// ----------
// GOAL: Log the matching message for each order status:
//   "processing" → "Your order is being processed."
//   "shipped"    → "Your order is on the way!"
//   "delivered"  → "Your order has been delivered."
//   anything else → "Status unknown. Please contact support."
// When orderStatus is "cancelled", nothing is logged. Fix the code.

const orderStatus = "cancelled";

if (orderStatus === "processing") {
  console.log("Your order is being processed.");
} else if (orderStatus === "shipped") {
  console.log("Your order is on the way!");
} else if (orderStatus === "delivered") {
  console.log("Your order has been delivered.");
}

/* Fix ประกาศตัวแปร orderStatus เก็บตัวอักษณ "canvelled"
    จากนั้นเข้าสู่เงื่อนไข if...if...else if...else เพื่อเช็คสถานะของ orderStatus
    ถ้า orderStatus เป็น "processing" ให้ log ข้อความ "Your order is being processed."
    ถ้า orderStatus เป็น "shipped" ให้ log ข้อความ "Your order is on the way!"
    ถ้า orderStatus เป็น "delivered" ให้ log ข้อความ "Your order has been delivered."
    ถ้า orderStatus ไม่ตรงกับเงื่อนไขใดๆ ให้ log ข้อความ "Status unknown. Please contact support."     
*/
