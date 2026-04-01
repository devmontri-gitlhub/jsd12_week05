// Exercise 6
// ----------
// GOAL: Set buttonLabel to "Out of Stock" when stock is 0,
//       and "Add to Cart" when stock is greater than 0.
// The ternary is syntactically correct but the logic is wrong.
// Find and fix the bug.

const stock = 0;

const buttonLabel = stock > 0 ? "Out of Stock" : "Add to Cart";
console.log(buttonLabel);

/* Fix: ประกาศตัวแปล stock เก็บค่า 0
          ประกาศตัวแปล buttonLabel เก็บค่าจาก เงื่อนไข stock > 0 ? "Out of Stock" : "Add to Cart"
          โดยเงื่อนไขแรก ถ้า stock มากกว่า 0 ให้ buttonLabel มีค่าเป็น "Out of Stock"
          แต่ถ้าไม่ตรงกับเงื่อนไขแรก ให้ buttonLabel มีค่าเป็น "Add to Cart"
         เนื่องจาก stock มีค่าเป็น 0 ซึ่งไม่มากกว่า 0 ดังนั้นเงื่อนไขแรกจะไม่ถูกต้อง
        ดังนั้น buttonLabel จะมีค่าเป็น "Add to Cart"
*/
