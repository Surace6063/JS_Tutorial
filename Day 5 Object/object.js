// An object is a collection of properties.
// Each property is a key-value pair.
// Keys are strings (or symbols), and values can be any data type (number, string, boolean, array, function, or even another object).

// ✅ 1. Object Creation (using object literal)
let student = {
  name: "Zoro",
  age: 22,
  course: "BCA",
  isGraduated: false,
};

console.log("Student object:", student);

// ✅ 2. Accessing Object Properties
console.log("Name:", student.name);       // Dot notation
console.log("Age:", student["age"]);      // Bracket notation

// ✅ 3. Adding New Properties
student.country = "Nepal";  // Add new property
student["grade"] = "A";
console.log("After adding properties:", student);

// ✅ 4. Updating Existing Properties
student.age = 23;
console.log("After updating age:", student);

// ✅ 5. Removing Properties
delete student.isGraduated;
console.log("After removing isGraduated:", student);

// ✅ 6. Checking if a key exists
console.log("Has grade?", "grade" in student);  // true
console.log("Has address?", student.hasOwnProperty("address")); // false

// ✅ 7. Getting all keys and values
console.log("Keys:", Object.keys(student));   // ['name', 'age', 'course', 'country', 'grade']
console.log("Values:", Object.values(student)); // ['Suresh', 23, 'BCA', 'Nepal', 'A']
console.log("Entries:", Object.entries(student)); // [['name','Suresh'], ['age',23],...]

// ✅ 8. Looping through an Object
for (let key in student) {
  console.log(`${key}: ${student[key]}`);
}

// ✅ 9. Object inside Array (very common in real life)
let students = [
  { name: "Suresh", age: 22, grade: "A" },
  { name: "Ramesh", age: 24, grade: "B" },
  { name: "Prakash", age: 23, grade: "A" },
];

console.log("Student list:", students);

// ✅ 10. Accessing object values inside array
console.log("First student name:", students[0].name);
console.log("Second student grade:", students[1].grade);

// ✅ 11. Loop through array of objects
students.forEach((stu) => {
  console.log(`${stu.name} is ${stu.age} years old with grade ${stu.grade}`);
});



// ✅ 12. Nested Object Example
let college = {
  name: "ABC College",
  location: {
    city: "Kathmandu",
    country: "Nepal",
  },
  courses: ["BCA", "BBA", "BIT"],
};

console.log("College name:", college.name);
console.log("College city:", college.location.city);
console.log("First course:", college.courses[0]);


// ✅ 13. Freezing Object (prevents modification)
Object.freeze(student);
student.age = 99; // ❌ won’t change
console.log("After freeze attempt:", student);

// ✅ 14. Sealing Object (can modify existing, but not add new)
let car = { brand: "Toyota", model: "Corolla" };
Object.seal(car);
car.model = "Camry";   // ✅ allowed
car.year = 2024;       // ❌ not added
console.log("After seal:", car);