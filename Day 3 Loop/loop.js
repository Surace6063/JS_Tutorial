// Loops are used to repeat a block of code multiple times.

// ================================
// 🔹 Example 1: for loop
// ================================

// Syntax: for (initialization; condition; increment/decrement) { code }

console.log("Example 1: for loop");

for (let i = 1; i <= 5; i++) {
  // i starts at 1
  // loop runs while i <= 5
  // after each iteration, i increases by 1
  console.log("Count:", i);
}

// Explanation:
// Output → 1 2 3 4 5
// The loop stops when i becomes 6 (condition false).

// ================================
// 🔹 Example 2: Decrement in for loop
// ================================

console.log("\nExample 2: for loop (decrement)");

for (let i = 5; i >= 1; i--) {
  // starts from 5 and decreases each time
  console.log("Countdown:", i);
}

// Explanation:
// Output → 5 4 3 2 1
// The loop stops when i becomes 0 (condition false).

// ================================
// 🔹 Example 3: while loop
// ================================

// Syntax:
// let i = 1;          // initialization
// while (condition) { // loop runs as long as condition is true
//   code;
//   i++;              // increment or decrement to avoid infinite loop
// }

console.log("\nExample 3: while loop");

let j = 1; // initialization
while (j <= 5) {
  console.log("Value of j:", j);
  j++; // increment
}

// Explanation:
// Output → 1 2 3 4 5
// When j becomes 6, condition fails and loop stops.

// ================================
// 🔹 Example 4: do...while loop
// ================================

// Syntax:
// do {
//   code;
// } while (condition);

console.log("\nExample 4: do...while loop");

let k = 1; // initialization

do {
  console.log("Value of k:", k);
  k++; // increment
} while (k <= 5);



// ================================
// 🔹 Example 5: Nested for loops
// ================================
// A loop inside another loop

console.log("\nExample 7: Nested for loops");

for (let row = 1; row <= 3; row++) {
  for (let col = 1; col <= 3; col++) {
    console.log(`Row ${row}, Column ${col}`);
  }
}

// Explanation:
// Outer loop runs 3 times (rows)
// Inner loop runs 3 times for each row → total 9 prints