// ============================
// ARRAYS IN JAVASCRIPT -> use to hold multiple data
// ============================

// ✅ Array creation
let fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log("Fruits:", fruits);

// ✅ Accessing items using index (index starts from 0)
console.log("First fruit:", fruits[0]);  // Apple
console.log("Last fruit:", fruits[fruits.length - 1]); // Orange

// ✅ Updating an item
fruits[1] = "Strawberry";
console.log("After update:", fruits);

// ✅ .length → finds total number of items
console.log("Total fruits:", fruits.length);

// ✅ .push() → add item to END of array
fruits.push("Pineapple");
console.log("After push:", fruits);

// ✅ .pop() → remove item from END of array
fruits.pop();
console.log("After pop:", fruits);

// ✅ .unshift() → add item at the BEGINNING
fruits.unshift("Kiwi");
console.log("After unshift:", fruits);

// ✅ .shift() → remove FIRST item
fruits.shift();
console.log("After shift:", fruits);

// ✅ Loop through array using for loop
for (let i = 0; i < fruits.length; i++) {
  console.log("Fruit:", fruits[i]);
}

// ✅ .includes() → checks if item exists in array
console.log("Has Mango?", fruits.includes("Mango"));
console.log("Has Apple?", fruits.includes("Apple"));

// ✅ .indexOf() → returns index of item (or -1 if not found)
console.log("Index of Mango:", fruits.indexOf("Mango"));

// ✅ .slice() → copy part of array without changing original
let someFruits = fruits.slice(1, 3); // start at index 1, end before index 3
console.log("Some fruits (slice):", someFruits);
console.log("Original array after slice:", fruits); // unchanged

// ✅ .splice() → remove or replace items (changes the original array)
fruits.splice(1, 1, "Peach"); // remove 1 item at index 1 and insert "Peach"
console.log("After splice:", fruits);

// ✅ .join() → convert array into a single string
let fruitString = fruits.join(", ");
console.log("Fruits as string:", fruitString);

// ✅ .reverse() → reverse the array order
let reversedFruits = [...fruits].reverse(); // use spread to keep original safe
console.log("Reversed fruits:", reversedFruits);

// ✅ Combine arrays using .concat()
let veggies = ["Carrot", "Potato"];
let groceries = fruits.concat(veggies);
console.log("Groceries (combined arrays):", groceries);
