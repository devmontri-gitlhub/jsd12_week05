// Exercise 5
// ----------
// GOAL: Assign salePrice to displayPrice when isOnSale is true,
//       otherwise assign originalPrice.
// The code has a syntax error. Find and fix it.

const isOnSale = true;
const salePrice = 29.99;
const originalPrice = 49.99;

const displayPrice = isOnSale ? salePrice : originalPrice;
console.log("Price: $" + displayPrice);

/* Fix: ประกาศตตัวแปล isOnSale เก็บค่า true
         ประกาศตัวแปล salePrice เก็บค่า 29.99
        ประกาศตัวแปล originalPrice เก็บค่า 49.99
        ประกาศตัวแปล displayPrice เก็บค่า isOnSale 
        ถ้าค่า isOnSale เป็นจริง ให้เก็บค่า salePrice 
        แต่ถ้าไม่ให้เก็บค่า originalPrice
        ในกรณ๊นี้ isOnSale เป็น true ดังนั้น displayPrice จะเก็บค่า salePrice คือ 29.99
        แสดงผลลัพธ์ "Price: $29.99"
*/
