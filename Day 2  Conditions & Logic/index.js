// ================================
// 🔹 Example 1: Basic if-else
// ================================

let age = 20; // Assigning a value to variable

// Check if the person is an adult
if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are not an adult.");
}

// Explanation:
// If age is greater than or equal to 18, it prints “You are an adult.”
// Otherwise, it prints “You are not an adult.”

// ================================
// 🔹 Example 2: if - else if - else
// ================================

let marks = 82; // Student’s marks

// Determine grade based on marks
if (marks >= 90) {
  console.log("Grade: A+");
} else if (marks >= 75) {
  console.log("Grade: A");
} else if (marks >= 60) {
  console.log("Grade: B");
} else if (marks >= 45) {
  console.log("Grade: C");
} else {
  console.log("Grade: Fail");
}

// Explanation:
// The program checks each condition from top to bottom.
// As soon as one is true (marks >= 75), it executes that block and skips the rest.


// ================================
// 🔹 Example 3: Nested if-else
// ================================
// Nested if-else means one if statement inside another.

let studentMarks = 85;
let familyIncome = 18000;

// Check eligibility for scholarship
if (studentMarks >= 80) {
  // If marks are above 80, check income next
  if (familyIncome < 20000) {
    console.log("Eligible for scholarship 🎓");
  } else {
    console.log("Not eligible: income too high.");
  }
} else {
  // If marks are below 80
  console.log("Not eligible: marks below requirement.");
}

// Explanation:
// The outer if checks marks. Only if that’s true, the inner if checks income.
// This is a nested decision structure.



// ================================
// 🔹 Example 4: Ternary Operator
// ================================
// A shorthand version of if-else
// Syntax: condition ? value_if_true : value_if_false

let number = 10;

// Check if a number is even or odd
let result = number % 2 === 0 ? "Even number" : "Odd number";
console.log(result);

// Another ternary example
let age2 = 17;
let message = age2 >= 18 ? "You can vote." : "You cannot vote yet.";
console.log(message);

// Explanation:
// If the condition before '?' is true → executes first value
// Otherwise → executes second value after ':'.



// ================================
// 🔹 Example 5: Multiple Conditions with Logical Operators
// ================================

let temperature = 25;

// Check temperature range
if (temperature > 30) {
  console.log("It's hot outside ☀️");
} else if (temperature >= 20 && temperature <= 30) {
  console.log("The weather is pleasant 🌤️");
} else {
  console.log("It's cold outside ❄️");
}

// Explanation:
// Uses && (AND) to check if temperature is between 20 and 30.
// Different conditions print different weather messages.