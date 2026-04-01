// Exercise 8 — Refactor
// ---------------------
// GOAL: The if...else below works correctly. Rewrite it as a single ternary
//       expression that assigns the value to shippingLabel.
// Hint: you only need one line to replace the entire if...else block.

const cartTotal = 1200;
let shippingLabel;

shippingLabel = cartTotal >= 1000 ? "FREE" : "$9.99";

console.log("Shipping: " + shippingLabel);

/* Refactor: ประกาศตัวแปร cartTotal เก็บค่า 1200
                  ประกาศตัวแปร shippingLabel เอาไว้เก็บค่าป้ายส่งสินค้า
                  เข้าสู่เงื่อนไข If...else โดยใช้เครื่องหมาย ? แทนการเขียน if...else แบบปกติ
                  เงื่่อนไขแรก : ถ้า cartTotal มีค่ามากกว่าหรือเท่ากับ 1000 ให้ shippingLabel มีค่าเป็น "FREE"
                  เงื่่อนไขที่สอง : ถ้า cartTotal มีค่าน้อยกว่า 1000 ให้ shippingLabel มีค่าเป็น "$9.99"
                  ในกรณีนี้ cartTotal มีค่าเป็น 1200 ซึ่งมากกว่า 1000 ดังนั้น shippingLabel จะถูกกำหนดค่าเป็น "FREE"
                  สุดท้ายแสดงผลลัพธ์ของ shippingLabel ออกมาในรูปแบบ "Shipping: FREE"                 
*/
