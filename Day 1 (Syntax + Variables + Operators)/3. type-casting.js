// 📘 JavaScript Type Casting Examples
// Type Casting = converting one data type into another

// ================================
// 🔹 1. Implicit Type Casting (Type Coercion)
// ================================

// ➤ JS automatically converts data types when needed
console.log("Implicit Type Casting Examples:");

let result1 = "5" + 2; // number + string → string
console.log('"5" + 2 =', result1); // "52"

let result2 = "10" - 5; // string - number → number
console.log('"10" - 5 =', result2); // 5

let result3 = "4" * 2; // string * number → number
console.log('"4" * 2 =', result3); // 8

let result4 = "20" / "5"; // string / string → number
console.log('"20" / "5" =', result4); // 4

let result5 = "Hello" + true; // string + boolean → string
console.log('"Hello" + true =', result5); // "Hellotrue"

// ================================
// 🔹 2. Explicit Type Casting (Manual Conversion)
// ================================

console.log("\nExplicit Type Casting Examples:");

// 🔸 String to Number
let str = "123";
let num1 = Number(str);
let num2 = parseInt(str);
let num3 = parseFloat("45.67");
console.log('Number("123") =', num1);
console.log('parseInt("123") =', num2);
console.log('parseFloat("45.67") =', num3);

// 🔸 Number to String
let n = 99;
let s1 = String(n);
let s2 = n.toString();
console.log('String(99) =', s1);
console.log('99.toString() =', s2);

// 🔸 Boolean to Number
console.log("Number(true) =", Number(true));   // 1
console.log("Number(false) =", Number(false)); // 0

// 🔸 Number to Boolean
console.log("Boolean(0) =", Boolean(0));       // false
console.log("Boolean(5) =", Boolean(5));       // true

// 🔸 String to Boolean
console.log('Boolean("") =', Boolean(""));     // false
console.log('Boolean("hello") =', Boolean("hello")); // true

// ================================
// 🔹 3. Mixed Examples
// ================================

console.log("\nMixed Conversion Examples:");

let val1 = Number("123abc"); // invalid number → NaN
console.log('Number("123abc") =', val1); // NaN

let val2 = parseInt("123abc"); // extracts valid number part
console.log('parseInt("123abc") =', val2); // 123

let val3 = + "45"; // using unary + to convert string to number
console.log('+"45" =', val3);

let val4 = "" + 123; // number to string (by concatenation)
console.log('"" + 123 =', val4, "(type:", typeof val4 + ")");

// ================================
// 🔹 4. typeof checks
// ================================

console.log("\nType Checking:");
console.log("typeof num1:", typeof num1);
console.log("typeof s1:", typeof s1);
console.log("typeof val1:", typeof val1);
