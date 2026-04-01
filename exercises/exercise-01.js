// Exercise 1
// ----------
// GOAL: Log "In stock" if stockStatus is "available", otherwise log "Out of stock".
// There is one bug on the if condition line. Find and fix it.

const stockStatus = "available";

if (stockStatus === "available") 
{
  console.log("In stock");
} 
else {
  console.log("Out of stock");
}

/* Fix:  ประกาศตัวแปร stockStatus เป็น "available" แล้วนำไปใช้ใน ในเงื้่อนไขตรวจสอบ 
โดย IF ถ้า stockStatus เท่ากับ "available" จะ log "In stock" ออกมา 
แต่ถ้าไม่ใช่จะ log "Out of stock" ออกมาแทน
*/