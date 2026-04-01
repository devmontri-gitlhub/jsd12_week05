// Exercise 4
// ----------
// GOAL: Apply a discount if the user is a member OR their cart total is over 500.
//       Otherwise log "No discount available."
// A non-member with a cart of 600 should get the discount, but currently they don't.
// Find and fix the bug.

const isMember = false;
const cartTotal = 600;

if (isMember && cartTotal > 500) {
  console.log("Discount applied!");
} 
else {
  console.log("No discount available.");
}

 /* Fix:  ประกาศตัวแปร isMember เป็น false และ ประกาศตัวแปร cartTotal เป็น 600 
 จากนั้นใช้เงื่อนไข if-else เพื่อตรวจสอบว่า  ในขันตอน IF จะเป็นการตรวจสอบ isMember และ cartTotal มากกว่า 500 
 ถ้าเงื่อนไขใดเงื่อนไขเป็นจริง จะพิมพ์ "Discount applied!" 
 แต่ถ้าไม่เป็นจริงจะพิมพ์ "No discount available." ในกรณีนี้ เนื่องจาก isMember เป็น false และ cartTotal เป็น 600 
 ซึ่งไม่ตรงกับเงื่อนไข if ดังนั้นจะเข้าสู่ else และพิมพ์ "No discount available."
*/