// 1️⃣ String - a sequence of characters
let username = "Suresh Thapa";
console.log("String:", username);

// 2️⃣ Number - numeric values (integer or decimal)
let age = 22;
let price = 99.99;
console.log("Number (age):", age);
console.log("Number (price):", price);

// 3️⃣ Boolean - true or false values
let isStudent = true;
let hasGraduated = false;
console.log("Boolean (isStudent):", isStudent);
console.log("Boolean (hasGraduated):", hasGraduated);

// 4️⃣ Undefined - variable declared but no value assigned
let country;
console.log("Undefined (country):", country);

// 5️⃣ Null - intentionally empty or unknown value
let car = null;
console.log("Null (car):", car);

// 6️⃣ Object - collection of key-value pairs
let person = {
  name: "Suresh",
  age: 22,
  country: "Nepal",
};
console.log("Object (person):", person);
console.log("Access object property:", person.name);

// 7️⃣ Array - ordered list of values (can be mixed types)
let fruits = ["apple", "banana", "mango"];
console.log("Array (fruits):", fruits);

// 8️⃣ Symbol - unique and immutable value (used as object key)
let id = Symbol("id");
console.log("Symbol:", id);

// 9️⃣ BigInt - for very large integers
let bigNumber = 1234567890123456789012345678901234567890n;
console.log("BigInt:", bigNumber);

// 🧮 Bonus: typeof operator - to check data type
console.log("Type of name:", typeof username);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);
console.log("Type of country:", typeof country);
console.log("Type of car:", typeof car); // special case: returns "object"
console.log("Type of fruits:", typeof fruits); // arrays are also "object"
console.log("Type of id:", typeof id);
console.log("Type of bigNumber:", typeof bigNumber);
