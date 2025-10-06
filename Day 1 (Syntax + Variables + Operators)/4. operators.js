// 📘 JavaScript Operators Examples
// Operators are symbols that perform operations on values and variables

// ================================
// 🔹 1. Arithmetic Operators
// ================================
console.log("=== Arithmetic Operators ===");

let a = 10;
let b = 3;

console.log("a + b =", a + b); // Addition
console.log("a - b =", a - b); // Subtraction
console.log("a * b =", a * b); // Multiplication
console.log("a / b =", a / b); // Division
console.log("a % b =", a % b); // Modulus (Remainder)
console.log("a ** b =", a ** b); // Exponentiation (10^3 = 1000)

// Increment and Decrement
a++;
console.log("a++ =", a); // Increment
b--;
console.log("b-- =", b); // Decrement

// ================================
// 🔹 2. Assignment Operators
// ================================
console.log("\n=== Assignment Operators ===");

let x = 5;
x += 3; // x = x + 3
console.log("x += 3 →", x);

x -= 2; // x = x - 2
console.log("x -= 2 →", x);

x *= 4; // x = x * 4
console.log("x *= 4 →", x);

x /= 2; // x = x / 2
console.log("x /= 2 →", x);

x %= 3; // x = x % 3
console.log("x %= 3 →", x);

// ================================
// 🔹 3. Comparison Operators
// ================================
console.log("\n=== Comparison Operators ===");

let p = 10;
let q = "10";

console.log("p == q →", p == q);   // Equal (checks value only)
console.log("p === q →", p === q); // Strict equal (checks value + type)
console.log("p != q →", p != q);   // Not equal (value)
console.log("p !== q →", p !== q); // Strict not equal
console.log("p > 5 →", p > 5);     // Greater than
console.log("p < 5 →", p < 5);     // Less than
console.log("p >= 10 →", p >= 10); // Greater than or equal
console.log("p <= 10 →", p <= 10); // Less than or equal

// ================================
// 🔹 4. Logical Operators
// ================================
console.log("\n=== Logical Operators ===");

// and operator -> && 
// return true if all condition is true else return false

const isAdmin = true
const isLoggedIn = true
const isVerified = false

console.log("And opeartion 1:", isAdmin && isLoggedIn) // true
console.log("And opeartion 2:", isAdmin && isLoggedIn && isVerified) // false


// or operator -> ||
// return false if all condition is false or return true

console.log("OR opeartion 1:", isAdmin || isLoggedIn) // true
console.log("OR opeartion 2:", isAdmin || isLoggedIn || isVerified) //true

// not operator -> !
// change true to false and vice-versa
console.log("Not opeartion 1:", !isAdmin) // false
console.log("Not opeartion 2:", !isVerified) // true

