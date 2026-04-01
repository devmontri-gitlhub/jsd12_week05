// Exercise 2
// ----------
// GOAL: Log "Free shipping unlocked!" when cartTotal is 1000 or more.
//       Log "Add more items for free shipping." when it is under 1000.
// A customer with exactly 1000 in their cart should get free shipping,
// but currently they don't. Find and fix the bug.

const cartTotal = 1000;

if (cartTotal >= 1000) {
  console.log("Free shipping unlocked!");
} 
else {
  console.log("Add more items for free shipping.");
}

/* Fix:  สร้างค่าตัวแปล const  แล้วเก็บค่า 1000 ไว้ในตัวแปร จากนั้นเข้าสู่เงื้่อนไข if..else
  เงื่อนไข if จะตรวจสอบว่า cartTotal มีค่ามากกว่าหรือเท่ากับ 1000 หรือไม่ ถ้าใช่จะแสดงข้อความ "Free shipping unlocked!"
  หากไม่ตรงตามเงื่อนไข if จะเข้าสู่เงื่อนไข else และแสดงข้อความ "Add more items for free shipping." แทน
*/