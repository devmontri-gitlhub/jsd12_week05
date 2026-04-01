// Exercise 3
// ----------
// GOAL: Log "Proceed to checkout" if the user is logged in.
//       Log "Please log in first." if the user is NOT logged in.
// When isLoggedIn is false, nothing is logged at all. Fix the code.

const isLoggedIn = false;

if (isLoggedIn) {
  console.log("Proceed to checkout");
}
else {
  console.log("Please log in first.");
}

/* Fix:  สร้างค่าตัวแปร const แล้วเก็บค่า false ไว้ในตัวแปร isLoggedIn จากนั้นเข้าสู่เงื่อนไข if..else
  เงื่อนไข if จะตรวจสอบว่า isLoggedIn เป็น true หรือไม่ ถ้า "ใช่" จะแสดงข้อความ "Proceed to checkout"
  หากไม่ตรงตามเงื่อนไข if จะเข้าสู่เงื่อนไข else และแสดงข้อความ "Please log in first." แทน
*/